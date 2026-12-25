-- OKAPIZO Conecta — Web Push v263: PERMISOS que faltaban (causa raiz
-- verificada en vivo el 2026-12-25: con usuario autenticado real,
-- GET/POST a push_subscriptions devolvia 403 permission denied
-- 42501 "Grant ... TO authenticated". Las politicas RLS existian,
-- pero sin GRANT de tabla nadie podia guardar su suscripcion:
-- ningun movil quedaba registrado y la llamada no sonaba fuera.
-- Pegar entero en Supabase Dashboard > SQL Editor > Run. Idempotente.

-- 1) Cada movil guarda/borra SOLO su fila (RLS ya limita a lo propio;
--    update con using(true) permite reasignar el endpoint de este
--    navegador si entra otra cuenta, con check user_id=auth.uid()).
grant select, insert, update, delete
  on public.push_subscriptions to authenticated;
revoke all on public.push_subscriptions from anon;

-- 2) La Edge Function (service_role) lee suscripciones, borra las
--    caducadas y verifica membresia/mensajes contra la BD.
grant select, insert, update, delete
  on public.push_subscriptions to service_role;
grant select on public.profiles to service_role;
grant select on public.conversations to service_role;
grant select on public.conversation_members to service_role;
grant select on public.messages to service_role;
grant select, insert, update, delete
  on public.push_call_events to service_role;
grant select, insert, update, delete
  on public.push_message_events to service_role;
grant select, insert, update, delete
  on public.push_server_config to service_role;

-- 3) Politicas RLS de push_subscriptions (reafirmar, por si acaso)
alter table public.push_subscriptions enable row level security;
drop policy if exists push_subs_select_own on public.push_subscriptions;
create policy push_subs_select_own on public.push_subscriptions
  for select to authenticated using (user_id = auth.uid());
drop policy if exists push_subs_insert_own on public.push_subscriptions;
create policy push_subs_insert_own on public.push_subscriptions
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists push_subs_update_own on public.push_subscriptions;
create policy push_subs_update_own on public.push_subscriptions
  for update to authenticated using (true) with check (user_id = auth.uid());
drop policy if exists push_subs_delete_own on public.push_subscriptions;
create policy push_subs_delete_own on public.push_subscriptions
  for delete to authenticated using (user_id = auth.uid());

-- 4) Comprobacion: debe listar authenticated + service_role con
--    SELECT/INSERT/UPDATE/DELETE en push_subscriptions, y el numero
--    de moviles ya registrados (subira a 2+ cuando Darwin y su
--    esposa abran la app v263 con avisos aceptados).
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'push_subscriptions'
order by grantee, privilege_type;
