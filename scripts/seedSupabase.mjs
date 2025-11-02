#!/usr/bin/env node
/*
  Seed Supabase with organizations, users, and profiles.
  REQUIREMENTS:
  - Node 18+
  - Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
  - Run with: node scripts/seedSupabase.mjs --file ./seeds/seedData.json --yes [--reset]
    --yes    : proceed without prompt
    --reset  : delete all auth users, profiles, and organizations before seeding
*/

import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import url from 'url';
import dotenv from 'dotenv';

dotenv.config();

const argv = process.argv.slice(2);
const getArg = (name, fallback = null) => {
  const idx = argv.findIndex(a => a === name || a.startsWith(name + '='));
  if (idx === -1) return fallback;
  const cur = argv[idx];
  const [k, v] = cur.includes('=') ? cur.split('=') : [cur, argv[idx + 1]];
  return v ?? true;
};

const confirmYes = !!getArg('--yes', false);
const doReset = !!getArg('--reset', false);
const filePath = getArg('--file', './seeds/seedData.json');

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.');
  process.exit(1);
}

if (!confirmYes) {
  console.error('Pass --yes to proceed. Aborting for safety.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false }
});

function requireJson(p) {
  const resolved = path.resolve(p);
  const raw = fs.readFileSync(resolved, 'utf-8');
  return JSON.parse(raw);
}

async function wipeAuthUsers() {
  console.log('Deleting existing auth users...');
  let page = 1;
  const perPage = 1000;
  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error) throw error;
    const users = data?.users || [];
    if (users.length === 0) break;
    for (const u of users) {
      await supabase.auth.admin.deleteUser(u.id);
      process.stdout.write('.');
    }
    page++;
  }
  console.log('\nAuth users deleted');
}

async function wipeTables() {
  console.log('Deleting rows from profiles and organizations...');
  // Service key bypasses RLS
  await supabase.from('profiles').delete().neq('id', '');
  await supabase.from('organizations').delete().neq('id', '');
  console.log('Tables wiped');
}

async function upsertOrganization(rec) {
  // Keep payload minimal to be compatible with both schema variants
  // First attempt: include optional email if column exists
  let base = { name: rec.name };
  let payload = { id: rec.org_id, ...base };
  let { data, error } = await supabase.from('organizations').upsert(payload).select().single();
  if (error) {
    // Retry without custom id
    ({ data, error } = await supabase.from('organizations').upsert(base).select().single());
    if (error) {
      // As a last resort, try name only again (in case rec.name caused any conflict)
      ({ data, error } = await supabase.from('organizations').upsert({ name: rec.name }).select().single());
      if (error) throw error;
    }
  }
  return data;
}

async function ensureProfile(user, profile) {
  // Align with current schema: profiles has `organization` (TEXT), not `organization_id`
  const { error } = await supabase.from('profiles').upsert({
    id: user.id,
    email: user.email,
    role: profile.role,
    organization: profile.organization || null,
    first_name: profile.first_name || null,
    last_name: profile.last_name || null,
    updated_at: new Date().toISOString()
  });
  if (error) throw error;
}

async function findUserByEmail(email) {
  // Iterate pages to find a user by email (no direct filter API available)
  let page = 1;
  const perPage = 1000;
  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error) throw error;
    const users = data?.users || [];
    if (users.length === 0) return null;
    const found = users.find(u => u.email?.toLowerCase() === email.toLowerCase());
    if (found) return found;
    page++;
  }
}

async function createAuthUser({ email, password, role, organization_id, organization_name, name }) {
  let user;
  const createPayload = {
    email,
    password,
    email_confirm: true,
    // Store both org id (if present) and readable name in metadata for convenience
    user_metadata: { role, organization_id, organization: organization_name, name }
  };
  const { data, error } = await supabase.auth.admin.createUser(createPayload);
  if (error) {
    // If user already exists, fetch and continue
    const alreadyExists = error?.status === 422 || /already registered/i.test(error?.message || '');
    if (!alreadyExists) throw error;
    user = await findUserByEmail(email);
    if (!user) throw error; // couldn't find, rethrow original
  } else {
    user = data.user;
  }
  const [first_name, ...rest] = (name || '').split(' ');
  await ensureProfile(user, { role, organization: organization_name, first_name, last_name: rest.join(' ') });
  return user;
}

async function main() {
  const payload = requireJson(filePath);

  if (doReset) {
    await wipeAuthUsers();
    await wipeTables();
  }

  console.log('Seeding organizations and users...');

  // Admin
  const admin = payload.admin;
  await createAuthUser({
    email: admin.email,
    password: admin.password,
    role: 'admin',
    organization_id: null,
    organization_name: null,
    name: admin.name
  });

  for (const org of payload.organisations) {
    const orgRow = await upsertOrganization(org);
    const orgId = orgRow.id;
    // Org account user (optional)
    await createAuthUser({
      email: org.email,
      password: org.password,
      role: 'organization',
      organization_id: orgId,
      organization_name: org.name,
      name: org.name
    });
    // Teachers
    for (const t of org.teachers) {
      await createAuthUser({
        email: t.email,
        password: t.password,
        role: 'teacher',
        organization_id: orgId,
        organization_name: org.name,
        name: t.name
      });
    }
    // Students
    for (const s of org.students) {
      await createAuthUser({
        email: s.email,
        password: s.password,
        role: 'student',
        organization_id: orgId,
        organization_name: org.name,
        name: s.name
      });
    }
  }

  console.log('Seed complete.');
}

main().catch((e) => {
  console.error('Seed failed:', e);
  process.exit(1);
});
