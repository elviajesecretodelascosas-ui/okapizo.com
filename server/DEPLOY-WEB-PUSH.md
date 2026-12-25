# OKAPIZO Conecta — activar Web Push (app cerrada) v261

Sin esto, con la app **cerrada del todo** no suena nada: una web no puede
despertarse sola. Con esto, mensaje, llamada, videollamada y llamada
perdida avisan como WhatsApp, con el sonido de notificación del teléfono.

La parte de la app ya va en v261 (`index.html` + `sw.js`): al tocar
«Activa los avisos» cada móvil se suscribe y guarda su fila; al llamar,
la app avisa al servidor. Falta **solo** desplegar el servidor en
Supabase (proyecto OKAPIZO, cuenta okapizoss@gmail.com), 4 pasos:

## 1. SQL (2 min)
Supabase Dashboard → **SQL Editor** → pegar entero
`supabase/migrations/20261225_okapizo_web_push.sql` → **Run**.
Crea `push_subscriptions` (RLS: cada uno solo lo suyo) y
`push_call_events` (anti-duplicado, solo servidor).

## 2. Secrets (2 min)
Dashboard → **Edge Functions → Secrets** → añadir los 4 valores del
archivo `~/workspace/okapizo-push-secrets-DO-NOT-UPLOAD.txt`
(**no subirlo a GitHub ni pegarlo en chats**; borrarlo al terminar):
`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`,
`PUSH_WEBHOOK_SECRET`.
La clave pública ya va en la app; la privada no sale nunca del servidor.

## 3. Edge Function (3 min)
Dashboard → **Edge Functions → Deploy a new function** → nombre exacto
`okapizo-push` → pegar entero
`supabase/functions/okapizo-push/index.ts` → **Deploy**.
Importante: en los ajustes de la función, **Verify JWT = OFF**
(el webhook de mensajes no trae JWT; la función verifica ella misma
el secreto del webhook y el JWT de quien llama).

Con CLI sería: `supabase functions deploy okapizo-push --no-verify-jwt`

## 4. Webhook de mensajes (2 min)
Dashboard → **Database → Webhooks → Create a new hook**:
- Name: `okapizo-push-messages`
- Table: `public.messages` · Events: **Insert**
- Type: **Supabase Edge Functions** → `okapizo-push`, método POST
- HTTP Headers: añadir `x-okapizo-webhook-secret` con el mismo valor
  de `PUSH_WEBHOOK_SECRET` del paso 2.

Las llamadas no necesitan webhook: la app del que llama invoca la
función directamente.

## Prueba real (Darwin + esposa, en este orden)
1. Los dos: cerrar y abrir https://okapizo.com/app/ (llega v261).
2. Los dos: Conecta → «Activa los avisos» → aceptar. Debe verse la
   notificación de prueba y en Ajustes «Activados de verdad…»
   (v261: si dice «Falta completar», el push NO quedó guardado).
   En Supabase → Table Editor → `push_subscriptions` deben aparecer
   2 filas (una por móvil). Sin fila de la esposa, no suena en TikTok.
3. Esposa en TikTok con OKAPIZO detrás: Darwin llama → debe sonar
   la notificación encima de TikTok; tocarla abre Conecta sonando.
4. Esposa cierra la app del todo (fuera de recientes). Darwin manda
   un mensaje → debe sonar la notificación con su nombre.
5. Esposa con app cerrada: Darwin llama → notificación
   «Llamada entrante» vibrando; tocarla abre Conecta y la llamada
   sigue sonando dentro (el que llama reenvía la oferta 45 s).
6. Repetir con videollamada y con llamada sin contestar
   («Llamada perdida»).

## Límites honestos
- **iPhone**: Web Push solo si OKAPIZO está añadido a la pantalla de
  inicio (PWA instalada, iOS 16.4+). En pestaña de Safari no avisa.
- **Android**: funciona en Chrome con la app instalada o en pestaña;
  si el móvil tiene la app en «batería restringida» puede retrasar.
- Tocar la notificación de llamada abre la app y ahí se acepta;
  aceptar desde la propia notificación no es posible en web.
- Si se cambia la clave VAPID, todos deben volver a tocar
  «Activa los avisos». No regenerarla sin necesidad.
