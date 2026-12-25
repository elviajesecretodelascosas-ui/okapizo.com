# OKAPIZO Conecta — activar Web Push v262 (SIN secretos manuales)

Proyecto Supabase **OKAPIZO** (cuenta okapizoss@gmail.com).
Nadie introduce claves: la función genera su VAPID y lo guarda solo en
su tabla privada; el webhook se verifica contra la base de datos.
**No hay paso de Secrets.** Son 3 pasos:

## 1. SQL
Dashboard → **SQL Editor** → pegar entero
`supabase/migrations/20261225_okapizo_web_push_v262.sql` → **Run**.
Debe devolver las 4 tablas. Idempotente: se puede repetir.

## 2. Edge Function
Dashboard → **Edge Functions** → función existente `okapizo-push`
→ sustituir el código por entero
`supabase/functions/okapizo-push/index.ts` → **Deploy**.
Confirmar **Verify JWT = OFF** (ya estaba así).
No tocar Secrets: no hace falta ninguno nuevo.

## 3. Webhook de mensajes (sin cabecera secreta)
Dashboard → **Database → Webhooks → Create a new hook**:
- Name: `okapizo-push-messages`
- Table: `public.messages` · Events: **Insert**
- Type: **Supabase Edge Functions** → `okapizo-push`, método POST
- **Sin HTTP Headers extra** (nada de cabecera secreta: la función
  verifica el mensaje contra la BD y reclama su id una sola vez;
  un payload inventado o repetido no avisa).

Las llamadas no necesitan webhook: la app del que llama invoca la
función directamente (JWT + membresía).

## Comprobación tras desplegar
1. Subir cliente v262 (`app/index.html` + `app/sw.js`) y verificar
   producción sirviendo `okapizo-app-v262`.
2. Los dos móviles: cerrar/abrir https://okapizo.com/app/ →
   Conecta → «Activa los avisos». Debe decir «Activados de verdad…»
   y en Table Editor → `push_subscriptions` debe haber 1 fila por
   móvil. `push_server_config` tendrá 1 fila (creada sola por la
   función; no abrirla ni copiar su clave privada a ningún sitio).
3. Prueba real en orden: esposa en TikTok, Darwin llama → suena
   encima de TikTok; mensaje con app cerrada → notificación con su
   nombre; llamada con app cerrada → «Llamada entrante»; sin
   contestar → «Llamada perdida»; videollamada igual.

## Límites honestos
- iPhone: solo con OKAPIZO en pantalla de inicio (PWA, iOS 16.4+).
- Android con batería restringida puede retrasar el aviso.
- Tocar la notificación abre la app y ahí se acepta (web no permite
  aceptar desde la propia notificación como VoIP nativo).
- Si algún día se borra la fila de `push_server_config`, la función
  genera otra clave y todos deben tocar otra vez «Activa los avisos».
  No borrarla.
