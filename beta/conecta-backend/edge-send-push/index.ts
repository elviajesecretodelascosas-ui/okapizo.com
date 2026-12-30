// Supabase Edge Function okapizo-push: Database Webhook messages INSERT -> Web Push.
// Secrets: VAPID_PUBLIC_KEY (= pushVapidPublicKey del cliente), VAPID_PRIVATE_KEY,
// VAPID_SUBJECT. SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los inyecta Supabase.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';
webpush.setVapidDetails(
  Deno.env.get('VAPID_SUBJECT') || 'mailto:okapizoss@gmail.com',
  Deno.env.get('VAPID_PUBLIC_KEY')!,
  Deno.env.get('VAPID_PRIVATE_KEY')!,
);
Deno.serve(async (req) => {
  const hookSecret = Deno.env.get('PUSH_WEBHOOK_SECRET');
  if (hookSecret && req.headers.get('x-okapizo-webhook-secret') !== hookSecret) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const p = await req.json();
  const m = p.record || p;
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: members, error: mErr } = await sb.from('conversation_members')
    .select('user_id').eq('conversation_id', m.conversation_id).neq('user_id', m.sender_id);
  const { data: sender } = await sb.from('profiles').select('display_name').eq('id', m.sender_id).maybeSingle();
  let sent = 0, subs = 0;
  const errors: unknown[] = [];
  for (const x of members || []) {
    const { data: rows, error: sErr } = await sb.from('push_subscriptions').select('*').eq('user_id', x.user_id);
    if (sErr) errors.push({ stage: 'subs', message: sErr.message });
    for (const s of rows || []) {
      subs++;
      try {
        await webpush.sendNotification(
          { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          JSON.stringify({
            title: sender?.display_name || 'OKAPIZO',
            body: String(m.body || m.text || 'Mensaje nuevo').slice(0, 120),
            tag: 'conecta-' + m.conversation_id, url: Deno.env.get('PUSH_TARGET_URL') || '/beta/',
          }),
          { TTL: 86400, urgency: 'high' },
        );
        sent++;
      } catch (e: any) {
        errors.push({ stage: 'send', statusCode: e.statusCode || null, message: String(e.body || e.message || e).slice(0, 160) });
        if (e.statusCode === 404 || e.statusCode === 410) {
          await sb.from('push_subscriptions').delete().eq('endpoint', s.endpoint);
        }
      }
    }
  }
  return Response.json({ sent, members: (members || []).length, subs, membersError: mErr?.message || null, errors });
});
