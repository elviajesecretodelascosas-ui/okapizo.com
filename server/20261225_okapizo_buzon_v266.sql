-- v266 Buzón Conecta: llamadas y videollamadas perdidas persistentes.
-- Las crea SOLO la Edge Function okapizo-push (service_role) al enviar
-- el aviso 'missed': quedan aunque el móvil estuviera en otra app,
-- bloqueado o con OKAPIZO cerrado. Cada persona solo ve y marca
-- vistas las suyas (RLS por recipient_id). Idempotente.
create extension if not exists pgcrypto;

create table if not exists public.conecta_call_log (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  caller_id       uuid not null references auth.users(id) on delete cascade,
  recipient_id    uuid not null references auth.users(id) on delete cascade,
  call_id         text not null,
  video           boolean not null default false,
  status          text not null default 'missed' check (status in ('missed')),
  created_at      timestamptz not null default now(),
  seen_at         timestamptz,
  unique (recipient_id, call_id)
);
create index if not exists conecta_call_log_recipient_idx
  on public.conecta_call_log (recipient_id, seen_at, created_at desc);

alter table public.conecta_call_log enable row level security;
revoke all on public.conecta_call_log from anon, authenticated;
grant select, update on public.conecta_call_log to authenticated;
grant select, insert, update, delete on public.conecta_call_log to service_role;

drop policy if exists conecta_call_log_select_own on public.conecta_call_log;
create policy conecta_call_log_select_own on public.conecta_call_log
  for select to authenticated using (recipient_id = auth.uid());
drop policy if exists conecta_call_log_update_own on public.conecta_call_log;
create policy conecta_call_log_update_own on public.conecta_call_log
  for update to authenticated
  using (recipient_id = auth.uid())
  with check (recipient_id = auth.uid());

-- Realtime para que el buzón se actualice solo con la app abierta.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public' and tablename = 'conecta_call_log'
  ) then
    alter publication supabase_realtime add table public.conecta_call_log;
  end if;
exception when others then
  null; -- si la publicación no existe, el buzón carga al entrar igual
end $$;

-- Comprobación obligatoria al desplegar: privilegios + filas.
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'conecta_call_log'
order by grantee, privilege_type;
