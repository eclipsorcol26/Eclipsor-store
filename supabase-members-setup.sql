-- ECLIPSOR MEMBERS — adaptar la seguridad a las tablas YA EXISTENTES.
-- No elimina tablas ni datos. Es compatible con:
-- profiles(id, full_name, phone, created_at)
-- carts(id, user_id, created_at)
-- cart_items(id, cart_id, product_id, product_name, price, image_url, quantity, created_at)
-- orders(id, user_id, guest_email, guest_name, total, status, created_at)
-- order_items(id, order_id, product_id, product_name, price, quantity)

create extension if not exists pgcrypto;

-- Cada usuario debe tener un único carrito.
create unique index if not exists carts_one_per_user_idx
  on public.carts(user_id);

-- Rol protegido: el cliente no puede asignarse a sí mismo el rol admin.
alter table public.profiles
  add column if not exists role text not null default 'customer';

-- Trigger de perfil al crear usuario (conserva perfiles existentes).
create or replace function public.eclipsor_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), 'customer')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists eclipsor_user_profile_created on auth.users;
create trigger eclipsor_user_profile_created
after insert on auth.users
for each row execute procedure public.eclipsor_handle_new_user();

create or replace function public.eclipsor_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Elimina políticas anteriores de estas tablas para evitar reglas permisivas superpuestas.
do $$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname='public'
      and tablename in ('profiles','carts','cart_items','orders','order_items')
  loop
    execute format('drop policy if exists %I on %I.%I',p.policyname,p.schemaname,p.tablename);
  end loop;
end $$;

alter table public.profiles enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Perfiles: cada cliente solo ve y modifica su perfil. El rol no se puede cambiar desde el cliente.
create policy eclipsor_profiles_select on public.profiles
for select to authenticated
using (id=auth.uid() or public.eclipsor_is_admin());

create policy eclipsor_profiles_insert on public.profiles
for insert to authenticated
with check (id=auth.uid() and role='customer');

create policy eclipsor_profiles_update on public.profiles
for update to authenticated
using (id=auth.uid())
with check (id=auth.uid() and role='customer');

-- Carritos: solo el propietario.
create policy eclipsor_carts_select on public.carts
for select to authenticated
using (user_id=auth.uid());

create policy eclipsor_carts_insert on public.carts
for insert to authenticated
with check (user_id=auth.uid());

create policy eclipsor_carts_update on public.carts
for update to authenticated
using (user_id=auth.uid())
with check (user_id=auth.uid());

create policy eclipsor_carts_delete on public.carts
for delete to authenticated
using (user_id=auth.uid());

-- Artículos del carrito: acceso solo si el carrito pertenece al usuario.
create policy eclipsor_cart_items_select on public.cart_items
for select to authenticated
using (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid()));

create policy eclipsor_cart_items_insert on public.cart_items
for insert to authenticated
with check (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid()));

create policy eclipsor_cart_items_update on public.cart_items
for update to authenticated
using (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid()))
with check (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid()));

create policy eclipsor_cart_items_delete on public.cart_items
for delete to authenticated
using (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid()));

-- Pedidos: clientes ven solo los propios; administrador ve todos.
create policy eclipsor_orders_select on public.orders
for select to authenticated
using (user_id=auth.uid() or public.eclipsor_is_admin());

create policy eclipsor_orders_admin_update on public.orders
for update to authenticated
using (public.eclipsor_is_admin())
with check (public.eclipsor_is_admin());

-- Detalle de pedido: hereda permisos del pedido.
create policy eclipsor_order_items_select on public.order_items
for select to authenticated
using (
  exists(select 1 from public.orders o
    where o.id=order_id and (o.user_id=auth.uid() or public.eclipsor_is_admin()))
);

-- La creación de pedidos se hace mediante RPC para soportar invitado y usuario.
-- El total se calcula en el servidor a partir de las líneas enviadas.
create or replace function public.create_eclipsor_order(
  p_items jsonb,
  p_guest_name text default null,
  p_guest_email text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_user_id uuid := auth.uid();
  v_total numeric(12,2) := 0;
  v_item jsonb;
  v_name text;
  v_email text;
  v_price numeric(12,2);
  v_quantity integer;
begin
  if jsonb_typeof(p_items) is distinct from 'array'
     or jsonb_array_length(p_items)=0 then
    raise exception 'El carrito está vacío o no es válido';
  end if;

  if v_user_id is null then
    v_name := nullif(trim(p_guest_name),'');
    v_email := nullif(lower(trim(p_guest_email)),'');
    if v_name is null or v_email is null then
      raise exception 'Para comprar como invitado debes indicar nombre y correo';
    end if;
  else
    select coalesce(nullif(trim(full_name),''), (select email from auth.users where id=v_user_id))
      into v_name from public.profiles where id=v_user_id;
    select email into v_email from auth.users where id=v_user_id;
  end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_price := coalesce((v_item->>'price')::numeric, -1);
    v_quantity := coalesce((v_item->>'quantity')::integer, 0);
    if v_price < 0 or v_quantity < 1 or v_quantity > 50
       or nullif(trim(v_item->>'product_name'),'') is null then
      raise exception 'Hay un artículo inválido en el pedido';
    end if;
    v_total := v_total + (v_price * v_quantity);
  end loop;

  insert into public.orders(user_id, guest_email, guest_name, total, status)
  values (v_user_id, case when v_user_id is null then v_email else null end,
          case when v_user_id is null then v_name else null end, v_total, 'solicitado')
  returning id into v_order_id;

  for v_item in select value from jsonb_array_elements(p_items) loop
    insert into public.order_items(order_id, product_id, product_name, price, quantity)
    values (
      v_order_id,
      coalesce(v_item->>'product_id',''),
      v_item->>'product_name',
      (v_item->>'price')::numeric,
      (v_item->>'quantity')::integer
    );
  end loop;

  return v_order_id;
end;
$$;

revoke all on function public.create_eclipsor_order(jsonb,text,text) from public;
grant execute on function public.create_eclipsor_order(jsonb,text,text) to anon, authenticated;

-- NOTA: después de crear tu cuenta desde la tienda, conviértela en admin
-- ejecutando manualmente (cambia el correo):
-- update public.profiles set role='admin'
-- where id=(select id from auth.users where lower(email)=lower('TU_CORREO'));
