-- Adesoba site: content storage for the admin panel.
-- Paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- It is safe to run more than once.

-- 1. One row per part of the site (publications, gallery, page text and so on).
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Email addresses allowed to edit the site.
create table if not exists public.admins (
  email text primary key
);

-- Admins sign in with a username. Each username is stored as <username>@example.com,
-- so "Adesoba" is adesoba@example.com. Add one line per person who may edit the site.
insert into public.admins (email) values
  ('adesoba@example.com'),
  ('olamide@example.com')
on conflict do nothing;

-- 3. True when the signed-in user's email is in the admins table.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 4. Row level security: anyone can read the site content, only admins can change it.
alter table public.site_content enable row level security;
alter table public.admins enable row level security;

drop policy if exists "Anyone can read site content" on public.site_content;
create policy "Anyone can read site content" on public.site_content
  for select using (true);

drop policy if exists "Admins can add site content" on public.site_content;
create policy "Admins can add site content" on public.site_content
  for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can change site content" on public.site_content;
create policy "Admins can change site content" on public.site_content
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete site content" on public.site_content;
create policy "Admins can delete site content" on public.site_content
  for delete to authenticated using (public.is_admin());

-- Admins can see their own row, which is how the panel checks access. Nobody can edit
-- this table from the site; add or remove admins here in the SQL editor.
drop policy if exists "Admins can see themselves" on public.admins;
create policy "Admins can see themselves" on public.admins
  for select to authenticated using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant select on public.admins to authenticated;
