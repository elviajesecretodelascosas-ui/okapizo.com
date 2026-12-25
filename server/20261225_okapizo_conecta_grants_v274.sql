-- v274 Conecta: la funcion okapizo-push (service_role) devolvia 500 en
-- llamada y webhook de mensaje: faltaban GRANT de tabla (RLS no salva
-- sin privilegio). Ejecutar una vez en Supabase SQL Editor y comprobar
-- que el SELECT final lista service_role en las 9 tablas.
grant select on public.profiles, public.conversations,
  public.conversation_members, public.messages to service_role;
grant select, insert, update, delete on public.push_subscriptions,
  public.push_call_events, public.push_message_events,
  public.push_server_config, public.conecta_call_log to service_role;
select table_name, privilege_type
from information_schema.role_table_grants
where table_schema='public' and grantee='service_role'
order by table_name, privilege_type;
