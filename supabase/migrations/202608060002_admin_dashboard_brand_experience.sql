-- Achraf Parfum — compléments métier du back-office premium
-- Migration idempotente, compatible avec une base ayant déjà reçu la V1.

alter table public.brands add column if not exists display_order integer not null default 0;

alter table public.products add column if not exists description_ar text;
alter table public.products add column if not exists low_stock_threshold integer not null default 5;
alter table public.products add column if not exists is_featured boolean not null default false;
alter table public.products add column if not exists display_order integer not null default 0;
alter table public.products add column if not exists seo_title text;
alter table public.products add column if not exists seo_description text;

alter table public.orders add column if not exists payment_status text not null default 'unpaid';
alter table public.orders add column if not exists payment_method text;

do $$ begin
  alter table public.orders add constraint orders_payment_status_check
    check (payment_status in ('paid', 'unpaid', 'partial'));
exception when duplicate_object then null;
end $$;

create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null check (status in ('new', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled')),
  note text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.store_settings add column if not exists store_name text not null default 'Achraf Parfum';
alter table public.store_settings add column if not exists instagram text;
alter table public.store_settings add column if not exists facebook text;
alter table public.store_settings add column if not exists opening_hours text;
alter table public.store_settings add column if not exists logo_url text;
alter table public.store_settings add column if not exists banner_url text;

alter table public.order_status_history enable row level security;
drop policy if exists admin_all on public.order_status_history;
create policy admin_all on public.order_status_history for all to authenticated
using (public.is_admin()) with check (public.is_admin());

create index if not exists products_stock_idx on public.products(stock);
create index if not exists products_display_order_idx on public.products(display_order);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists orders_payment_status_idx on public.orders(payment_status);
create index if not exists order_status_history_order_id_idx on public.order_status_history(order_id, created_at desc);
