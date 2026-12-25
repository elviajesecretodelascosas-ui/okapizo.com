-- OKAPIZO Conecta — Web Push v262 SIN secretos manuales
-- Pegar entero en Supabase Dashboard > SQL Editor > Run. Idempotente.
-- No contiene ninguna clave: la funcion okapizo-push genera su par
-- VAPID la primera vez y lo guarda SOLO en push_server_config
-- (tabla solo-servidor: RLS sin politicas + permisos revocados).
-- Nadie tiene que introducir VAPID ni secreto de webhook a mano.

-- 1) Suscripciones push de cada movil (ya existe en produccion)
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

-- 2) Avisos de llamada ya enviados (anti-duplicado / anti-spam)
create table if not exists public.push_call_events (
  id              uuid primary key default gen_random_uuid(),
  sender_id       uuid not null references auth.users(id) on delete cascade,
  conversation_id uuid not null,
  call_id         text not null,
  kind            text not null check (kind in ('call','missed')),
  created_at      timestamptz not null default now(),
  unique (sender_id, call_id, kind)
);
-- v262: created_at ya no se mueve en los re-avisos (anti-spam real);
-- last_sent_at marca el ultimo aviso y send_count cuantos van.
alter table public.push_call_events
  add column if not exists last_sent_at timestamptz;
alter table public.push_call_events
  add column if not exists send_count integer not null default 1;
update public.push_call_events
  set last_sent_at = created_at where last_sent_at is null;
create index if not exists push_call_events_sender_idx
  on public.push_call_events (sender_id, created_at desc);
alter table public.push_call_events enable row level security;
revoke all on public.push_call_events from anon, authenticated;
grant select, insert, update, delete on public.push_call_events to service_role;

-- 3) NUEVO v262: configuracion solo-servidor (VAPID generado por la
--    funcion). Una sola fila (id=1). Sin politicas RLS y con permisos
--    revocados: anon/authenticated no pueden leer la clave privada
--    ni por PostgREST ni por SQL como esos roles. Solo service_role
--    (la Edge Function) la toca.
create table if not exists public.push_server_config (
  id               integer primary key check (id = 1),
  vapid_public_key  text not null,
  vapid_private_key text not null,
  vapid_subject     text not null default 'mailto:okapizoss@gmail.com',
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
alter table public.push_server_config enable row level security;
revoke all on public.push_server_config from anon, authenticated;
grant select, insert, update, delete on public.push_server_config to service_role;

-- 4) NUEVO v262: avisos de mensaje ya reclamados (webhook sin secreto
--    compartido: la funcion verifica el mensaje contra public.messages
--    y reclama aqui su id una sola vez; replays y duplicados se
--    descartan, y sirve de contador anti-spam por remitente).
create table if not exists public.push_message_events (
  message_id      text primary key,
  sender_id       uuid not null,
  conversation_id uuid not null,
  created_at      timestamptz not null default now()
);
create index if not exists push_message_events_sender_idx
  on public.push_message_events (sender_id, created_at desc);
alter table public.push_message_events enable row level security;
revoke all on public.push_message_events from anon, authenticated;
grant select, insert, update, delete on public.push_message_events to service_role;

-- 5) Comprobacion (debe devolver las 4 tablas; push_server_config
--    puede estar vacia hasta la primera llamada a la funcion)
select table_name from information_schema.tables
where table_schema = 'public'
  and table_name in ('push_subscriptions','push_call_events',
                     'push_server_config','push_message_events')
order by table_name;
