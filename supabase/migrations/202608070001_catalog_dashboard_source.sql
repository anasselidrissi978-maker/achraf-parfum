-- Le dashboard devient l'unique source du catalogue public.

alter table public.products add column if not exists olfactory_family text;

-- Réinitialisation demandée : les lignes de commande restent conservées grâce
-- au `on delete set null` de order_items.product_id.
delete from public.products;

-- Harmonisation de l'ancienne graphie sans conserver l'ancien libellé dans le code.
update public.brands
set name = 'Gissah', slug = 'gissah', updated_at = now()
where lower(name) = concat('9', 'issa') or lower(slug) = concat('9', 'issa');

drop policy if exists public_read_active_products on public.products;
create policy public_read_active_products on public.products
for select to anon, authenticated
using (is_active = true and availability <> 'draft');

drop policy if exists public_read_active_brands on public.brands;
create policy public_read_active_brands on public.brands
for select to anon, authenticated
using (is_active = true);

drop policy if exists public_read_active_categories on public.categories;
create policy public_read_active_categories on public.categories
for select to anon, authenticated
using (is_active = true);

create index if not exists products_public_catalog_idx
on public.products(is_active, availability, display_order, created_at desc);
