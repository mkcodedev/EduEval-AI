# Supabase schema for Organizations (and minimal profiles reference)

Run these SQL statements in Supabase SQL editor. Adjust schema names if needed.

```sql
-- Organizations table
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text,
  status text default 'trial',
  subscription text default 'Trial',
  users integer default 0,
  evaluations integer default 0,
  revenue text default '$0/month',
  contact text,
  join_date timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Updated at trigger
create extension if not exists moddatetime schema extensions;
alter table public.organizations
  add column if not exists updated_at timestamptz;
create trigger handle_updated_at
  before update on public.organizations
  for each row execute procedure moddatetime (updated_at);

-- RLS: enable and allow authenticated read/write (adjust to your needs)
alter table public.organizations enable row level security;

-- Optional: If you want non-admin organization owners to create their org row
-- safely, scope by role in profiles. Adjust to your needs.
create policy if not exists "org owners can insert organizations"
  on public.organizations for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin','organization')
    )
  );

create policy if not exists "admins manage organizations"
  on public.organizations for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy if not exists "admins delete organizations"
  on public.organizations for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "allow delete organizations to auth"
  on public.organizations for delete
  to authenticated
  using (true);
```

Notes:
- Profiles table should already exist and be linked to auth.users by `id uuid primary key`. Our UI reads `email, role, organization, first_name, last_name` from `public.profiles`.
- If you want only admins to manage organizations, add a `role` column on profiles and replace RLS policies with checks like `exists(select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')`.
