-- OKAPIZO Conecta — Web Push (app cerrada) v259
-- Pegar entero en Supabase Dashboard > SQL Editor > Run.
-- Es idempotente: se puede ejecutar otra vez sin romper nada.
-- NO contiene claves VAPID: la privada va solo en Edge Function Secrets.

-- 1) Suscripciones push de cada móvil/navegador (un usuario, varios móviles)
create table if not exists public.push_subscriptions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  endpoint    text not null unique,
  p256dh      text not null,
  auth        text not null,
  lang        text not null default 'es',
  user_agent  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx
  on public.push_subscriptions (user_id);

alter table public.push_subscriptions enable row level security;

-- Cada persona solo ve/gestiona SUS suscripciones. La Edge Function
-- usa service_role (salta RLS) para enviar a los demás miembros.
drop policy if exists push_subs_select_own on public.push_subscriptions;
create policy push_subs_select_own on public.push_subscriptions
  for select to authenticated using (user_id = auth.uid());

drop policy if exists push_subs_insert_own on public.push_subscriptions;
create policy push_subs_insert_own on public.push_subscriptions
  for insert to authenticated with check (user_id = auth.uid());

-- Upsert por endpoint: si el mismo móvil cambia de cuenta, la fila se
-- reasigna a la cuenta nueva (update permitido solo si la fila pasa a
-- ser del usuario que actualiza).
drop policy if exists push_subs_update_own on public.push_subscriptions;
create policy push_subs_update_own on public.push_subscriptions
  for update to authenticated
  using (true)
  with check (user_id = auth.uid());

drop policy if exists push_subs_delete_own on public.push_subscriptions;
create policy push_subs_delete_own on public.push_subscriptions
  for delete to authenticated using (user_id = auth.uid());

-- 2) Registro de avisos de llamada ya enviados (anti-duplicado y
--    anti-spam). Solo lo toca la Edge Function con service_role:
--    RLS activada y SIN políticas = nadie más puede leer ni escribir.
create table if not exists public.push_call_events (
  id              uuid primary key default gen_random_uuid(),
  sender_id       uuid not null references auth.users(id) on delete cascade,
  conversation_id uuid not null,
  call_id         text not null,
  kind            text not null check (kind in ('call','missed')),
  created_at      timestamptz not null default now(),
  unique (sender_id, call_id, kind)
);
create index if not exists push_call_events_sender_idx
  on public.push_call_events (sender_id, created_at desc);

alter table public.push_call_events enable row level security;
-- Sin políticas a propósito.

-- 3) Comprobación rápida (debe devolver las dos tablas)
select table_name from information_schema.tables
where table_schema = 'public'
  and table_name in ('push_subscriptions','push_call_events');
