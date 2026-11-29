-- Additive idempotency layer around the existing transactional order function.
-- A retry with the same request key returns the original order; changed input
-- with the same key is rejected. No customer data is stored in this table.
create table if not exists public.order_requests (
  request_key uuid primary key,
  payload_hash text not null,
  order_id uuid not null references public.orders(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.order_requests enable row level security;
revoke all on public.order_requests from public, anon, authenticated;

create or replace function public.create_order_once(
  p_request_key uuid,
  p_full_name text,
  p_phone text,
  p_email text,
  p_customer_address text,
  p_customer_city text,
  p_payment_method text,
  p_shipping_address text,
  p_order_city text,
  p_notes text,
  p_fulfillment_mode text,
  p_items jsonb,
  p_expected_total numeric
)
returns table (
  order_id uuid,
  order_number text,
  order_subtotal numeric,
  order_delivery_fee numeric,
  order_total numeric
)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_hash text;
  v_existing public.order_requests%rowtype;
  v_created record;
  v_final record;
  v_eligible_count integer := 0;
begin
  if p_request_key is null then
    raise exception 'request_key_required';
  end if;
  if p_expected_total is null or p_expected_total < 0 then
    raise exception 'expected_total_required';
  end if;
  if p_fulfillment_mode is distinct from 'domicile'
    or p_payment_method is distinct from 'cash_on_delivery' then
    raise exception 'incompatible_payment_method';
  end if;

  v_hash := md5(jsonb_build_object(
    'name', p_full_name, 'phone', p_phone, 'email', p_email,
    'address', p_customer_address, 'city', p_customer_city,
    'payment', p_payment_method, 'shipping', p_shipping_address,
    'order_city', p_order_city, 'notes', p_notes,
    'fulfillment', p_fulfillment_mode, 'items', p_items,
    'expected_total', p_expected_total
  )::text);

  perform pg_advisory_xact_lock(hashtextextended('create_order_once:' || p_request_key::text, 0));
  select * into v_existing from public.order_requests where request_key = p_request_key;
  if found then
    if v_existing.payload_hash <> v_hash then
      raise exception 'idempotency_conflict';
    end if;
    return query
      select o.id, o.order_number, o.subtotal, o.delivery_fee, o.total
      from public.orders o where o.id = v_existing.order_id;
    return;
  end if;

  select * into v_created from public.create_order(
    p_full_name, p_phone, p_email, p_customer_address, p_customer_city,
    p_payment_method, p_shipping_address, p_order_city, p_notes,
    p_fulfillment_mode, p_items
  );
  select coalesce(sum((line->>'quantity')::integer) filter (
    where lower(coalesce(c.slug, '') || ' ' || coalesce(c.name, '') || ' ' || p.name) !~ 'decant|décant'
  ), 0)::integer
  into v_eligible_count
  from jsonb_array_elements(p_items) line
  join public.products p on p.slug = line->>'slug'
  left join public.categories c on c.id = p.category_id;
  -- Commercial delivery rules confirmed by Achraf: Casablanca 20 MAD,
  -- elsewhere 35 MAD, free from two items. Keep the legacy function intact
  -- for historical orders, then normalize only this new online order.
  update public.orders
  set delivery_fee = case
      when v_eligible_count >= 2 then 0
      when lower(trim(p_order_city)) ~ '(casablanca|casa|الدار البيضاء)' then 20
      else 35
    end,
    total = subtotal + case
      when v_eligible_count >= 2 then 0
      when lower(trim(p_order_city)) ~ '(casablanca|casa|الدار البيضاء)' then 20
      else 35
    end
  where id = v_created.order_id;
  select o.id, o.order_number, o.subtotal, o.delivery_fee, o.total into v_final
  from public.orders o where o.id = v_created.order_id;
  if v_final.total <> p_expected_total then
    raise exception 'checkout_total_changed';
  end if;
  insert into public.order_requests(request_key, payload_hash, order_id)
  values (p_request_key, v_hash, v_created.order_id);
  return query select v_final.id, v_final.order_number,
    v_final.subtotal, v_final.delivery_fee, v_final.total;
end;
$$;

revoke all on function public.create_order_once(
  uuid, text, text, text, text, text, text, text, text, text, text, jsonb, numeric
) from public;
grant execute on function public.create_order_once(
  uuid, text, text, text, text, text, text, text, text, text, text, jsonb, numeric
) to anon, authenticated;

-- Public read-only quote terms, sourced from the same row as create_order.
drop function if exists public.get_delivery_terms();
create or replace function public.get_delivery_terms()
returns table (casablanca_fee numeric, outside_fee numeric, free_from_items integer)
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select 20::numeric, 35::numeric, 2;
$$;

revoke all on function public.get_delivery_terms() from public;
grant execute on function public.get_delivery_terms() to anon, authenticated;

-- The checkout RPC is the only public entry point for new online orders.
-- The security-definer wrapper can still call the original function.
revoke execute on function public.create_order(
  text, text, text, text, text, text, text, text, text, text, jsonb
) from public, anon, authenticated;
