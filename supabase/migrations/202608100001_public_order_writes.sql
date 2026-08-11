-- Permet au tunnel de commande public de créer une commande, de façon
-- atomique et sans ouvrir les tables à l'écriture directe pour `anon`.
--
-- Approche : une seule fonction SECURITY DEFINER `create_order`, exécutée
-- comme une transaction Postgres unique. Si une étape échoue (item invalide,
-- contrainte violée...), TOUT est annulé automatiquement — aucune commande
-- partielle ne peut rester en base. `anon` ne reçoit qu'un droit d'exécution
-- sur cette fonction : aucune policy INSERT/UPDATE/DELETE publique sur
-- customers/orders/order_items/order_status_history. Le dashboard admin
-- (authenticated + is_admin()) garde l'exclusivité de l'accès direct via
-- `admin_all`, inchangée.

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
  p_subtotal numeric,
  p_delivery_fee numeric,
  p_total numeric,
  p_items jsonb
)
returns table (order_id uuid, order_number text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer_id uuid;
  v_order_id uuid;
  v_order_number text;
  v_item jsonb;
  v_attempt integer := 0;
begin
  if p_items is null or jsonb_array_length(p_items) = 0 then
    raise exception 'items_required';
  end if;
  if coalesce(trim(p_full_name), '') = '' or coalesce(trim(p_phone), '') = '' then
    raise exception 'customer_required';
  end if;

  insert into public.customers (full_name, phone, email, address, city)
  values (p_full_name, p_phone, nullif(p_email, ''), p_customer_address, p_customer_city)
  returning id into v_customer_id;

  -- Référence AP-YYYY-XXXX : quelques tentatives en cas de collision, la
  -- contrainte unique sur order_number protège dans tous les cas.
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
        p_subtotal, p_delivery_fee, p_total, p_shipping_address, p_order_city, p_notes
      )
      returning id into v_order_id;
      exit;
    exception when unique_violation then
      if v_attempt >= 5 then
        raise exception 'order_number_collision';
      end if;
    end;
  end loop;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    insert into public.order_items (order_id, product_id, product_name, quantity, unit_price, total)
    values (
      v_order_id,
      nullif(v_item->>'product_id', '')::uuid,
      v_item->>'product_name',
      (v_item->>'quantity')::integer,
      (v_item->>'unit_price')::numeric,
      (v_item->>'total')::numeric
    );
  end loop;

  insert into public.order_status_history (order_id, status, note)
  values (v_order_id, 'new', 'Commande reçue depuis le site.');

  return query select v_order_id, v_order_number;
end;
$$;

revoke all on function public.create_order(
  text, text, text, text, text, text, text, text, text, numeric, numeric, numeric, jsonb
) from public;

grant execute on function public.create_order(
  text, text, text, text, text, text, text, text, text, numeric, numeric, numeric, jsonb
) to anon;
