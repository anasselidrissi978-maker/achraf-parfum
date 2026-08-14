-- Durcit la creation publique de commandes sans ouvrir les tables a `anon`.
-- Les prix et les totaux sont exclusivement calcules depuis les tables
-- products/store_settings. Les controles et les insertions restent dans la
-- meme transaction Postgres : toute exception annule l'ensemble.

drop function if exists public.create_order(
  text, text, text, text, text, text, text, text, text,
  numeric, numeric, numeric, jsonb
);

create or replace function public.create_order(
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
  p_items jsonb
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
  v_customer_id uuid;
  v_order_id uuid;
  v_order_number text;
  v_item jsonb;
  v_item_key_count integer;
  v_slug text;
  v_quantity integer;
  v_product_id uuid;
  v_product_name text;
  v_product_price numeric(12,2);
  v_product_stock integer;
  v_subtotal numeric(12,2) := 0;
  v_delivery_fee numeric(12,2) := 0;
  v_free_delivery_from numeric(12,2);
  v_total numeric(12,2);
  v_resolved_items jsonb := '[]'::jsonb;
  v_seen_slugs text[] := array[]::text[];
  v_normalized_phone text;
  v_recent_count integer;
  v_attempt integer := 0;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'invalid_items';
  end if;
  if jsonb_array_length(p_items) = 0 then
    raise exception 'items_required';
  end if;
  if jsonb_array_length(p_items) > 20 then
    raise exception 'too_many_items';
  end if;

  if coalesce(length(trim(p_full_name)), 0) < 2 or length(trim(p_full_name)) > 120 then
    raise exception 'invalid_customer_name';
  end if;

  v_normalized_phone := regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g');
  if length(v_normalized_phone) < 8 or length(v_normalized_phone) > 15 then
    raise exception 'invalid_phone';
  end if;
  if p_email is not null and length(trim(p_email)) > 254 then
    raise exception 'invalid_email';
  end if;
  if coalesce(length(p_customer_address), 0) > 300
    or coalesce(length(p_shipping_address), 0) > 400
    or coalesce(length(p_customer_city), 0) > 120
    or coalesce(length(p_order_city), 0) > 120
    or coalesce(length(p_notes), 0) > 500 then
    raise exception 'customer_data_too_long';
  end if;
  if p_fulfillment_mode not in ('domicile', 'boutique') then
    raise exception 'invalid_fulfillment_mode';
  end if;
  if p_payment_method not in ('cash_on_delivery', 'cash') then
    raise exception 'invalid_payment_method';
  end if;
  if p_fulfillment_mode = 'domicile'
    and (coalesce(trim(p_shipping_address), '') = '' or coalesce(trim(p_order_city), '') = '') then
    raise exception 'shipping_required';
  end if;

  -- Un verrou global rend la limite globale exacte, meme sous forte concurrence.
  -- Le verrou par telephone empeche plusieurs appels simultanes de contourner
  -- les limites propres a une meme identite.
  perform pg_advisory_xact_lock(hashtextextended('create_order:global', 0));

  select count(*) into v_recent_count
  from public.orders o
  where o.created_at >= now() - interval '10 minutes';
  if v_recent_count >= 100 then
    raise exception 'order_rate_limit_global';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('create_order:phone:' || v_normalized_phone, 0));

  select count(*) into v_recent_count
  from public.orders o
  join public.customers c on c.id = o.customer_id
  where regexp_replace(c.phone, '[^0-9]', '', 'g') = v_normalized_phone
    and o.created_at >= now() - interval '15 minutes';
  if v_recent_count >= 3 then
    raise exception 'order_rate_limit_phone_short';
  end if;

  select count(*) into v_recent_count
  from public.orders o
  join public.customers c on c.id = o.customer_id
  where regexp_replace(c.phone, '[^0-9]', '', 'g') = v_normalized_phone
    and o.created_at >= now() - interval '24 hours';
  if v_recent_count >= 10 then
    raise exception 'order_rate_limit_phone_daily';
  end if;

  -- Resout et verrouille chaque produit. Les donnees enrichies ci-dessous
  -- proviennent uniquement de la base et servent ensuite aux order_items.
  for v_item in select value from jsonb_array_elements(p_items)
  loop
    if jsonb_typeof(v_item) <> 'object' then
      raise exception 'invalid_item';
    end if;
    select count(*) into v_item_key_count from jsonb_object_keys(v_item);
    if v_item_key_count <> 2 or not (v_item ? 'slug') or not (v_item ? 'quantity') then
      raise exception 'invalid_item_shape';
    end if;

    v_slug := trim(v_item->>'slug');
    if v_slug = '' or length(v_slug) > 200 then
      raise exception 'invalid_product_slug';
    end if;
    if v_slug = any(v_seen_slugs) then
      raise exception 'duplicate_product';
    end if;
    v_seen_slugs := array_append(v_seen_slugs, v_slug);

    if jsonb_typeof(v_item->'quantity') <> 'number'
      or (v_item->>'quantity') !~ '^[0-9]{1,2}$' then
      raise exception 'invalid_quantity';
    end if;
    v_quantity := (v_item->>'quantity')::integer;
    if v_quantity < 1 or v_quantity > 10 then
      raise exception 'invalid_quantity';
    end if;

    select p.id, p.name, p.price, p.stock
      into v_product_id, v_product_name, v_product_price, v_product_stock
    from public.products p
    where p.slug = v_slug
      and p.is_active = true
      and p.availability in ('available', 'low_stock')
    for key share;

    if not found then
      raise exception 'product_unavailable';
    end if;
    if v_product_stock < v_quantity then
      raise exception 'insufficient_stock';
    end if;

    v_subtotal := v_subtotal + (v_product_price * v_quantity);
    v_resolved_items := v_resolved_items || jsonb_build_array(jsonb_build_object(
      'product_id', v_product_id,
      'product_name', v_product_name,
      'quantity', v_quantity,
      'unit_price', v_product_price,
      'total', v_product_price * v_quantity
    ));
  end loop;

  select s.delivery_fee, s.free_delivery_from
    into v_delivery_fee, v_free_delivery_from
  from public.store_settings s
  where s.id = 1;
  v_delivery_fee := coalesce(v_delivery_fee, 0);
  if p_fulfillment_mode = 'boutique'
    or (v_free_delivery_from is not null and v_subtotal >= v_free_delivery_from) then
    v_delivery_fee := 0;
  end if;
  v_total := v_subtotal + v_delivery_fee;

  insert into public.customers (full_name, phone, email, address, city)
  values (
    trim(p_full_name), trim(p_phone), nullif(lower(trim(p_email)), ''),
    nullif(trim(p_customer_address), ''), nullif(trim(p_customer_city), '')
  )
  returning id into v_customer_id;

  loop
    v_attempt := v_attempt + 1;
    v_order_number := 'AP-' || extract(year from now())::text || '-'
      || lpad((floor(random() * 9000) + 1000)::text, 4, '0');
    begin
      insert into public.orders (
        order_number, customer_id, status, payment_status, payment_method,
        subtotal, delivery_fee, total, shipping_address, city, notes
      ) values (
        v_order_number, v_customer_id, 'new', 'unpaid', p_payment_method,
        v_subtotal, v_delivery_fee, v_total, nullif(trim(p_shipping_address), ''),
        nullif(trim(p_order_city), ''), nullif(trim(p_notes), '')
      )
      returning id into v_order_id;
      exit;
    exception when unique_violation then
      if v_attempt >= 5 then
        raise exception 'order_number_collision';
      end if;
    end;
  end loop;

  for v_item in select value from jsonb_array_elements(v_resolved_items)
  loop
    insert into public.order_items (
      order_id, product_id, product_name, quantity, unit_price, total
    ) values (
      v_order_id,
      (v_item->>'product_id')::uuid,
      v_item->>'product_name',
      (v_item->>'quantity')::integer,
      (v_item->>'unit_price')::numeric,
      (v_item->>'total')::numeric
    );
  end loop;

  insert into public.order_status_history (order_id, status, note)
  values (v_order_id, 'new', 'Commande recue depuis le site.');

  return query select v_order_id, v_order_number, v_subtotal, v_delivery_fee, v_total;
end;
$$;

revoke all on function public.create_order(
  text, text, text, text, text, text, text, text, text, text, jsonb
) from public;

grant execute on function public.create_order(
  text, text, text, text, text, text, text, text, text, text, jsonb
) to anon, authenticated;
