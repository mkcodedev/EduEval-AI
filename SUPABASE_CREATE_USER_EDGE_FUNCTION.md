# Create users from the Admin Panel (securely)

Client apps cannot safely create Supabase Auth users directly (requires Service Role key). To create Admin/Teacher/Student accounts from your Admin panel, deploy a Supabase Edge Function that runs with service role credentials, and call it from the client.

## 1) Edge Function: create-user

Create a new function with the Supabase CLI:

```
supabase functions new create-user
```

Replace `functions/create-user/index.ts` with:

```ts
// functions/create-user/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });

  const { email, password, role, organization, first_name, last_name } = await req.json();
  if (!email || !password || !role) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
  }

  // Auth Admin API via service role
  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

  // Create Auth user
  const createAuthRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      'apikey': SERVICE_ROLE_KEY,
    },
    body: JSON.stringify({
      email,
      password,
      user_metadata: { role, organization, first_name, last_name },
      email_confirm: true,
    }),
  });

  const authJson = await createAuthRes.json();
  if (!createAuthRes.ok) {
    return new Response(JSON.stringify({ error: authJson?.error ?? 'Failed to create user' }), { status: 400 });
  }

  const user = authJson.user ?? authJson;

  // Ensure profile row (if you have an insert trigger, this may be redundant)
  const upsertProfileRes = await fetch(`${SUPABASE_URL}/rest/v1/profiles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      'apikey': SERVICE_ROLE_KEY,
      'Prefer': 'resolution=merge-duplicates',
    },
    body: JSON.stringify({
      id: user.id,
      email,
      role,
      organization: organization ?? null,
      first_name: first_name ?? null,
      last_name: last_name ?? null,
    }),
  });

  if (!upsertProfileRes.ok) {
    const profileErr = await upsertProfileRes.text();
    // Best-effort return success with warning if auth succeeded
    return new Response(JSON.stringify({ user, warning: 'Auth created but profile upsert failed', detail: profileErr }), { status: 201 });
  }

  return new Response(JSON.stringify({ user }), { status: 201 });
});
```

Deploy:

```
supabase functions deploy create-user
```

Set the function’s URL in your `.env` (Vite):

```
VITE_CREATE_USER_URL=https://<project-ref>.functions.supabase.co/create-user
```

## 2) Client call example

```ts
// src/lib/adminUsers.js
export async function createUserViaEdge(input) {
  const url = import.meta.env.VITE_CREATE_USER_URL;
  if (!url) throw new Error('Missing VITE_CREATE_USER_URL');
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to create user');
  return json.user;
}
```

Then wire a simple form in your Admin panel to call `createUserViaEdge({ email, password, role, organization, first_name, last_name })`.

## 3) Real-time display

You already have real-time subscriptions in the Admin panel (organizations, profiles). New accounts created via the Edge Function will appear automatically without manual reload.

## 4) Security notes

- Protect the Edge Function with role-based checks if needed (e.g., require a JWT from an Admin user and verify claims).
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in client code.
- Consider email invite flows instead of setting raw passwords.
