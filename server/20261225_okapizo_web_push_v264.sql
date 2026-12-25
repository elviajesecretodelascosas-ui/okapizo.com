-- OKAPIZO Conecta Web Push v264: PERMISOS (de verdad esta vez).
-- Verificado en vivo 2026-12-25 10:44 CET tras el supuesto despliegue
-- v263: usuario autenticado real seguia recibiendo 403 42501
-- permission denied en push_subscriptions (SELECT/INSERT/DELETE) y
-- push_diag devolvia 500. Es decir, los GRANT nunca se aplicaron:
-- ningun movil (ni Darwin ni su esposa) tiene fila guardada y el
-- push de llamada sale a 0 destinatarios. Fuera de la app no suena.
-- Pegar ENTERO en Supabase Dashboard > SQL Editor > Run. Idempotente.
-- El resultado final DEBE listar authenticated y service_role con
-- SELECT/INSERT/UPDATE/DELETE. Si no salen, NO seguir: no se ejecuto.

grant select, insert, update, delete
  on public.push_subscriptions to authenticated;
revoke all on public.push_subscriptions from anon;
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

-- Quitar el cron ajeno okapizo-push-call-jobs si existe (llamaba a la
-- funcion cada 5 s con un tipo que no existia: solo generaba errores).
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job
     where jobname = 'okapizo-push-call-jobs';
  end if;
exception when others then null;
end $$;

-- COMPROBACION OBLIGATORIA: privilegios + filas ya registradas.
select grantee, privilege_type,
       (select count(*) from public.push_subscriptions) as filas_push
from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'push_subscriptions'
order by grantee, privilege_type;
