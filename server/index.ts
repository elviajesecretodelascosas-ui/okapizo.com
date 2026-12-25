// OKAPIZO Conecta — Web Push con la app cerrada (v266, SIN secretos manuales)
// Nadie introduce VAPID ni secreto de webhook: la primera vez que se
// necesita, esta funcion genera su par VAPID y lo guarda SOLO en
// public.push_server_config (tabla solo-servidor, RLS sin politicas).
// Entradas:
//  1) {type:"vapid_public_key"} -> devuelve SOLO la clave publica
//     (es publica por diseno); el cliente la pide antes de suscribirse.
//  2) Database Webhook INSERT en public.messages, SIN cabecera secreta:
//     no se cree el payload; se verifica el mensaje contra la BD con
//     service_role (existe, reciente, remitente miembro activo) y se
//     reclama su id una sola vez en push_message_events (anti-replay,
//     anti-duplicado, anti-spam). Un payload inventado no pasa.
//  3) Llamada / videollamada / perdida desde la app del que llama
//     -> JWT del usuario; se comprueba membresia activa.
// Desplegar con verify_jwt = false (el webhook no trae JWT de usuario
// y la clave publica debe poder pedirse); la seguridad la hace aqui.
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los inyecta Supabase.
// No hay ningun otro secret que configurar.

import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// VAPID auto-generado y guardado solo en servidor (v262). La insercion
// es atomica (id=1, ignoreDuplicates): si dos instancias arrancan a la
// vez, gana una y la otra relee la ganadora; nunca hay dos claves vivas.
type VapidCfg = { publicKey: string; privateKey: string; subject: string };
let vapidCache: { cfg: VapidCfg; at: number } | null = null;
let vapidPromise: Promise<VapidCfg> | null = null;

async function loadVapid(): Promise<VapidCfg> {
  if (vapidCache && Date.now() - vapidCache.at < 60000) return vapidCache.cfg;
  if (!vapidPromise) {
    vapidPromise = (async () => {
      const read = async () => {
        const { data, error } = await admin.from("push_server_config")
          .select("vapid_public_key,vapid_private_key,vapid_subject")
          .eq("id", 1).maybeSingle();
        if (error) throw error;
        return data;
      };
      let row = await read();
      if (!row) {
        const keys = webpush.generateVAPIDKeys();
        const { error } = await admin.from("push_server_config").upsert({
          id: 1,
          vapid_public_key: keys.publicKey,
          vapid_private_key: keys.privateKey,
          vapid_subject: "mailto:okapizoss@gmail.com",
        }, { onConflict: "id", ignoreDuplicates: true });
        if (error) throw error;
        row = await read();
      }
      if (!row?.vapid_public_key || !row?.vapid_private_key) {
        throw new Error("vapid_config_missing");
      }
      const cfg: VapidCfg = {
        publicKey: row.vapid_public_key,
        privateKey: row.vapid_private_key,
        subject: row.vapid_subject || "mailto:okapizoss@gmail.com",
      };
      webpush.setVapidDetails(cfg.subject, cfg.publicKey, cfg.privateKey);
      vapidCache = { cfg, at: Date.now() };
      return cfg;
    })().finally(() => { vapidPromise = null; });
  }
  return vapidPromise;
}

const T: Record<string, Record<string, string>> = {
  es: { msg: "Mensaje nuevo", photo: "📷 Foto", video: "🎥 Vídeo", audio: "🎤 Nota de voz", file: "📎 Archivo", call: "📞 Llamada entrante", vcall: "🎥 Videollamada entrante", missed: "📞 Llamada perdida", vmissed: "🎥 Videollamada perdida", open: "Abrir" },
  en: { msg: "New message", photo: "📷 Photo", video: "🎥 Video", audio: "🎤 Voice note", file: "📎 File", call: "📞 Incoming call", vcall: "🎥 Incoming video call", missed: "📞 Missed call", vmissed: "🎥 Missed video call", open: "Open" },
  pt: { msg: "Mensagem nova", photo: "📷 Foto", video: "🎥 Vídeo", audio: "🎤 Nota de voz", file: "📎 Ficheiro", call: "📞 Chamada a entrar", vcall: "🎥 Videochamada a entrar", missed: "📞 Chamada perdida", vmissed: "🎥 Videochamada perdida", open: "Abrir" },
  fr: { msg: "Nouveau message", photo: "📷 Photo", video: "🎥 Vidéo", audio: "🎤 Note vocale", file: "📎 Fichier", call: "📞 Appel entrant", vcall: "🎥 Appel vidéo entrant", missed: "📞 Appel manqué", vmissed: "🎥 Appel vidéo manqué", open: "Ouvrir" },
  it: { msg: "Nuovo messaggio", photo: "📷 Foto", video: "🎥 Video", audio: "🎤 Nota vocale", file: "📎 File", call: "📞 Chiamata in arrivo", vcall: "🎥 Videochiamata in arrivo", missed: "📞 Chiamata persa", vmissed: "🎥 Videochiamata persa", open: "Apri" },
};
const tr = (lang: string) => T[lang] || T.es;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

// Miembros activos de la conversación excepto el remitente.
async function recipients(convId: string, senderId: string) {
  const { data, error } = await admin
    .from("conversation_members")
    .select("user_id")
    .eq("conversation_id", convId)
    .neq("user_id", senderId)
    .is("left_at", null)
    .is("deleted_at", null);
  if (error) throw error;
  return (data || []).map((r: { user_id: string }) => r.user_id);
}

async function senderName(senderId: string) {
  const { data } = await admin
    .from("profiles")
    .select("display_name")
    .eq("id", senderId)
    .maybeSingle();
  return (data?.display_name || "OKAPIZO Conecta").slice(0, 60);
}

// Envía a todos los móviles de los destinatarios; borra suscripciones
// caducadas (404/410) para que no se acumulen.
async function sendToUsers(
  userIds: string[],
  make: (lang: string, userId: string) => Record<string, unknown>,
  opts: { ttl: number; urgency: string; topic?: string },
) {
  if (!userIds.length) return { sent: 0, failed: 0, pruned: 0, subscriptions: 0 };
  const { data: subs, error } = await admin
    .from("push_subscriptions")
    .select("id,user_id,endpoint,p256dh,auth,lang")
    .in("user_id", userIds);
  if (error) throw error;
  let sent = 0, failed = 0, pruned = 0;
  await Promise.allSettled((subs || []).map(async (s) => {
    const payload = JSON.stringify(make(s.lang || "es", s.user_id));
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        payload,
        { TTL: opts.ttl, urgency: opts.urgency, topic: opts.topic },
      );
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number })?.statusCode;
      if (code === 404 || code === 410) {
        await admin.from("push_subscriptions").delete().eq("id", s.id);
        pruned++;
      } else {
        failed++;
      }
    }
  }));
  return { sent, failed, pruned, subscriptions: (subs || []).length };
}

// v266 total del buzón por persona (mensajes sin leer + perdidas sin
// ver) para el badge del icono en la notificación push.
async function mailboxBadges(userIds: string[]) {
  const out: Record<string, number> = {};
  await Promise.all(userIds.map(async (uid) => {
    try {
      const { data: mem } = await admin.from("conversation_members").select("conversation_id").eq("user_id", uid).is("left_at", null).is("deleted_at", null);
      const convIds = (mem || []).map((r: any) => r.conversation_id);
      const [{ count: un }, { count: mi }] = await Promise.all([
        convIds.length ? admin.from("messages").select("id", { count: "exact", head: true })
          .in("conversation_id", convIds).neq("sender_id", uid).is("read_at", null).is("deleted_at", null) : Promise.resolve({ count: 0 }),
        admin.from("conecta_call_log").select("id", { count: "exact", head: true })
          .eq("recipient_id", uid).eq("status", "missed").is("seen_at", null),
      ]);
      out[uid] = (un || 0) + (mi || 0);
    } catch { out[uid] = 0; }
  }));
  return out;
}

async function handleMessage(record: Record<string, unknown>) {
  // v262 webhook SIN secreto compartido: del payload solo se toma el
  // id; todo lo demas sale de la BD. Si el mensaje no existe, no es
  // reciente, esta borrado o el remitente no es miembro activo, no
  // hay push. Asi un payload inventado/repetido no puede avisar.
  const msgId = String(record.id || "");
  if (!msgId) return json({ ok: true, skipped: true });
  const { data: msg, error } = await admin.from("messages")
    .select("id,conversation_id,sender_id,body,kind,attachment_name,created_at,deleted_at")
    .eq("id", msgId).maybeSingle();
  if (error) return json({ ok: false, error: "messages_query_failed", code: (error as {code?:string}).code || "" }, 500);
  if (!msg || msg.deleted_at) return json({ ok: true, skipped: true });
  const ageMs = Date.now() - new Date(msg.created_at).getTime();
  if (!(ageMs > -60000 && ageMs < 15 * 60000)) {
    return json({ ok: true, skipped: true, stale: true });
  }
  const convId = String(msg.conversation_id || "");
  const senderId = String(msg.sender_id || "");
  if (!convId || !senderId) return json({ ok: true, skipped: true });
  const { data: mine } = await admin.from("conversation_members")
    .select("user_id").eq("conversation_id", convId)
    .eq("user_id", senderId).is("left_at", null).is("deleted_at", null)
    .maybeSingle();
  if (!mine) return json({ ok: true, skipped: true });
  // Reclamo unico: el primer webhook gana; duplicados/replays fuera.
  const { error: claimErr } = await admin.from("push_message_events")
    .insert({ message_id: msgId, sender_id: senderId, conversation_id: convId });
  if (claimErr) return json({ ok: true, duplicate: true });
  // Anti-spam: maximo 60 avisos de mensaje por remitente y minuto.
  const since = new Date(Date.now() - 60000).toISOString();
  const { count } = await admin.from("push_message_events")
    .select("message_id", { count: "exact", head: true })
    .eq("sender_id", senderId).gte("created_at", since);
  if ((count || 0) > 60) return json({ ok: true, rate_limited: true });

  const [to, name] = await Promise.all([recipients(convId, senderId), senderName(senderId)]);
  const badges = await mailboxBadges(to);
  const body = String(msg.body || "").trim();
  const kind = String(msg.kind || "");
  const result = await sendToUsers(to, (lang, uid) => {
    const a = tr(lang);
    let preview = body;
    if (!preview) {
      preview = kind === "image" ? a.photo
        : kind === "video" ? a.video
        : (kind === "audio" || kind === "voice") ? a.audio
        : String(msg.attachment_name || a.file);
    }
    return {
      title: name,
      body: preview.slice(0, 140),
      kind: "message",
      convId,
      tag: "okapizo-msg-" + convId,
      openLabel: a.open,
      url: "./?conecta=" + convId,
      badge: badges[uid] || 1,
    };
  }, { ttl: 86400, urgency: "high", topic: ("msg" + convId.replace(/-/g, "")).slice(0, 32) });
  return json({ ok: true, ...result });
}

async function handleCall(req: Request, body: Record<string, unknown>) {
  // JWT del que llama: sin usuario válido no hay push de llamada.
  const authz = req.headers.get("Authorization") || "";
  const token = authz.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "unauthorized" }, 401);
  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  const user = userData?.user;
  if (userErr || !user) return json({ error: "unauthorized" }, 401);

  const convId = String(body.conversation_id || "");
  const callId = String(body.call_id || "").slice(0, 80);
  const kind = body.type === "missed" ? "missed" : "call";
  const video = !!body.video;
  if (!convId || !callId) return json({ error: "bad_request" }, 400);

  // El que llama debe ser miembro activo de esa conversación.
  const { data: mine, error: mineErr } = await admin
    .from("conversation_members")
    .select("user_id")
    .eq("conversation_id", convId)
    .eq("user_id", user.id)
    .is("left_at", null)
    .is("deleted_at", null)
    .maybeSingle();
  if (mineErr) return json({ ok: false, error: "membership_query_failed", code: (mineErr as {code?:string}).code || "" }, 500);
  if (!mine) return json({ error: "not_member" }, 403);

  // Anti-duplicado con re-aviso (v260/v262): el que llama reintenta a
  // los 9/20/35 s si no suena (TikTok/segundo plano); un re-aviso
  // pasados 8 s desde el ultimo vuelve a sonar (renotify), antes se
  // descarta. created_at NO se mueve: anti-spam real, maximo 10
  // llamadas nuevas por persona y 5 minutos.
  const { data: prev } = await admin.from("push_call_events")
    .select("id,created_at,last_sent_at,send_count").eq("sender_id", user.id)
    .eq("call_id", callId).eq("kind", kind).maybeSingle();
  if (prev) {
    const last = new Date(prev.last_sent_at || prev.created_at).getTime();
    if (Date.now() - last < 8000) return json({ ok: true, duplicate: true });
    if (kind !== "missed" && (prev.send_count || 1) >= 6) return json({ ok: true, rate_limited: true });
    await admin.from("push_call_events").update({
      last_sent_at: new Date().toISOString(),
      send_count: (prev.send_count || 1) + 1,
    }).eq("id", prev.id);
  } else {
    const since = new Date(Date.now() - 5 * 60000).toISOString();
    const { count } = await admin.from("push_call_events")
      .select("id", { count: "exact", head: true })
      .eq("sender_id", user.id).gte("created_at", since);
    if (kind !== "missed" && (count || 0) >= 20) return json({ ok: true, rate_limited: true }); /* v273 perdida exenta; 20/5min no apaga pruebas */
    const { error: dupErr } = await admin.from("push_call_events").insert({
      sender_id: user.id, conversation_id: convId, call_id: callId, kind,
      last_sent_at: new Date().toISOString(), send_count: 1,
    });
    if (dupErr) return json({ ok: true, duplicate: true });
  }
  const [to, name] = await Promise.all([recipients(convId, user.id), senderName(user.id)]);
  // v266 buzón: la perdida queda registrada por destinatario aunque
  // no hubiera suscripción push ni la app abierta. Idempotente por
  // (recipient_id, call_id): re-avisos no duplican ni resucitan vistas.
  if (kind === "missed" && to.length) {
    try {
      await admin.from("conecta_call_log").upsert(
        to.map((uid) => ({
          conversation_id: convId, caller_id: user.id, recipient_id: uid,
          call_id: callId, video, status: "missed",
        })),
        { onConflict: "recipient_id,call_id", ignoreDuplicates: true },
      );
    } catch (e) { console.error("call_log", String((e as Error)?.message || e).slice(0, 200)); }
  }
  const badges = await mailboxBadges(to);
  const pushKind = kind === "missed" ? "missed" : (video ? "videocall" : "call");
  const result = await sendToUsers(to, (lang, uid) => {
    const a = tr(lang);
    return {
      title: name,
      body: kind === "missed" ? (video ? a.vmissed : a.missed) : (video ? a.vcall : a.call),
      kind: pushKind,
      convId,
      callId,
      tag: "okapizo-call-" + callId,
      requireInteraction: kind !== "missed",
      vibrate: kind === "missed" ? [200, 100, 200] : [400, 200, 400, 200, 400, 200, 400],
      openLabel: a.open,
      url: "./?conecta=" + convId,
      badge: badges[uid] || (kind === "missed" ? 1 : 0),
      sentAt: Date.now(),
    };
  }, {
    // La llamada suena 60 s en la app: el push caduca con ella.
    ttl: kind === "missed" ? 3600 : 60,
    urgency: "high",
    topic: callId.replace(/-/g, "").slice(0, 32),
  });
  return json({ ok: result.sent > 0, recipients: to.length, reason: result.sent ? undefined : ((result as any).subscriptions ? "send_failed" : "no_subscriptions"), ...result });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  try {
    // 1) Clave publica para suscribirse (publica por diseno). La
    //    primera peticion genera el par VAPID en el servidor.
    if (body.type === "vapid_public_key") {
      const cfg = await loadVapid();
      return json({ ok: true, vapid_public_key: cfg.publicKey });
    }
    // v264: un cron ajeno (push_call_jobs) no debe spamear errores.
    if (body.type === "cron_calls") return json({ ok: true, ignored: true });
    // Todo lo demas envia push: asegurar VAPID cargado/generado.
    await loadVapid();
    // 2) Webhook de base de datos (mensaje nuevo), verificado contra
    //    la BD en handleMessage; sin cabecera secreta que configurar.
    if (body.table === "messages" && body.type === "INSERT" && body.record) {
      return await handleMessage(body.record as Record<string, unknown>);
    }
    // 2b) Diagnostico propio: cuantos moviles mios estan registrados
    if (body.type === "push_diag") {
      const authz = req.headers.get("Authorization") || "";
      const token = authz.replace(/^Bearer\s+/i, "");
      const { data: userData } = await admin.auth.getUser(token);
      if (!userData?.user) return json({ error: "unauthorized" }, 401);
      const { count, error } = await admin.from("push_subscriptions")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userData.user.id);
      if (error) return json({ ok: false, error: "diag_failed", code: (error as {code?:string}).code || "" }, 500);
      const { count: total } = await admin.from("push_subscriptions")
        .select("id", { count: "exact", head: true });
      const { data: latest } = await admin.from("push_subscriptions")
        .select("updated_at").order("updated_at", { ascending: false }).limit(1).maybeSingle();
      // v274 diag v2: chats activos del que pregunta + sonda por tabla
      // (solo codigos, sin datos) para ver grants e identidad desajustada.
      const uid = userData.user.id;
      const mem = await admin.from("conversation_members")
        .select("conversation_id", { count: "exact", head: true })
        .eq("user_id", uid).is("left_at", null).is("deleted_at", null);
      const probes: Record<string, string> = {};
      for (const t of ["profiles","conversations","conversation_members","messages","conecta_call_log","push_call_events","push_message_events"]) {
        const r = await admin.from(t).select("*", { count: "exact", head: true }).limit(1);
        probes[t] = r.error ? ((r.error as {code?:string}).code || "error") : "ok";
      }
      return json({ ok: true, subscriptions: count || 0, total_subscriptions: total || 0,
        latest_updated_at: latest?.updated_at || null,
        memberships: mem.error ? null : (mem.count || 0),
        memberships_code: mem.error ? ((mem.error as {code?:string}).code || "error") : "ok",
        probes });
    }
    // 2c) Prueba real a mis propios moviles (v265)
    if (body.type === "test_push") {
      const authz = req.headers.get("Authorization") || "";
      const token = authz.replace(/^Bearer\s+/i, "");
      const { data: userData } = await admin.auth.getUser(token);
      if (!userData?.user) return json({ error: "unauthorized" }, 401);
      const result = await sendToUsers([userData.user.id], (lang) => ({
        title: "OKAPIZO Conecta", body: tr(lang).msg, kind: "test",
        tag: "okapizo-test-" + Date.now(), openLabel: tr(lang).open, url: "./?conecta=",
      }), { ttl: 300, urgency: "high" });
      return json({ ok: result.sent > 0, ...result });
    }
    // 3) Llamada / perdida desde la app (JWT + membresia)
    if (body.type === "call" || body.type === "missed") {
      return await handleCall(req, body);
    }
    return json({ error: "bad_request" }, 400);
  } catch (e) {
    console.error("okapizo-push", String((e as Error)?.message || e).slice(0, 300));
    return json({ error: "internal", code: (e as {code?:string})?.code || "" }, 500);
  }
});
