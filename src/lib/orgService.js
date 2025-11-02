import { supabase } from './supabase';

export async function getOrganizations() {
  try {
    const { data, error } = await supabase
      .from('organizations')
      .select('*')
      .order('name', { ascending: true });
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function getOrganizationById(id) {
  try {
    const { data, error } = await supabase
      .from('organizations')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function upsertOrganization(payload) {
  try {
    const { data, error } = await supabase
      .from('organizations')
      .upsert(payload)
      .select()
      .single();
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function deleteOrganization(id) {
  try {
    const { error } = await supabase
      .from('organizations')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error };
  }
}

/**
 * Ensure an organization row exists for a signed-in user.
 *
 * Contract:
 * - input: Supabase `user` object from session
 * - output: { data, error }
 * Behavior:
 * - If user is an admin or organization (from user_metadata or profile),
 *   try to find an existing organization by email or name.
 * - If not found, create a minimal organization record so Admin panel lists it.
 */
export async function ensureOrganizationForUser(user) {
  try {
    if (!user) return { data: null, error: null };

    const meta = user.user_metadata || {};
    const role = meta.role || 'organization';
    if (!['admin', 'organization'].includes(role)) {
      return { data: null, error: null };
    }

    const email = user.email || meta.email || null;
    const preferredName = (meta.organization && String(meta.organization).trim()) || null;

    // Try find by email first if column exists
    let existingByEmail = null;
    if (email) {
      const res = await supabase
        .from('organizations')
        .select('*')
        .ilike('email', email)
        .limit(1);
      if (!res.error && Array.isArray(res.data)) {
        existingByEmail = res.data[0] || null;
      }
    }

    if (existingByEmail) return { data: existingByEmail, error: null };

    // Try find by name if provided
    if (preferredName) {
      let { data: existingByName } = await supabase
        .from('organizations')
        .select('*')
        .ilike('name', preferredName)
        .limit(1);
      if (Array.isArray(existingByName) && existingByName[0]) {
        return { data: existingByName[0], error: null };
      }
    }

    // Create minimal payload
    const nameFromEmail = email ? String(email).split('@')[0] : 'New Organization';
    const payload = {
      name: preferredName || nameFromEmail,
      email: email || null,
      type: meta.organization_type || 'other',
      subscription_tier: 'free',
      is_active: true,
    };

    const { data, error } = await supabase
      .from('organizations')
      .upsert(payload, { onConflict: 'email' })
      .select()
      .single();
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    // Non-fatal for sign-in flows
    return { data: null, error };
  }
}
