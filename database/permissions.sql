-- A8: public read-only catalogue.
-- Table exposure + operation privileges (grants) + row policies are three separate layers.
revoke all on public.category from anon, authenticated;
revoke all on public.products from anon, authenticated;
grant select on public.category to anon, authenticated;
grant select on public.products to anon, authenticated;

alter table public.category enable row level security;
alter table public.products enable row level security;

-- Inspect first, to avoid duplicate policies:
--   select schemaname, tablename, policyname, cmd, roles from pg_policies where schemaname = 'public';
create policy "Public can read categories" on public.category for select to anon, authenticated using (true);
create policy "Public can read available products" on public.products for select to anon, authenticated using (is_available = true);

-- Verify privileges (expect only SELECT for anon and authenticated):
--   select grantee, table_name, privilege_type from information_schema.role_table_grants
--   where table_schema = 'public' and table_name in ('category','products') and grantee in ('anon','authenticated');
