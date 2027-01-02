// OKAPIZO Conecta — cliente Supabase Auth + Postgres Realtime + RLS (raiz candidata,
// NO beta ni oficial). Copia de conecta-backend/conecta-client.js sin rutas de
// clave: nunca se pide clave; la sesion se activa una vez desde Configuracion.
// Sesión persistente (Darwin 2026-12-28 12:18): se entra una vez con enlace
// seguro tras aceptar términos en la entrada; persistSession + autoRefreshToken
// guardan la sesión en este móvil. No se pide clave ni código cada vez.
// El código de invitación solo se usa la primera vez con una persona que aún
// no está en OKAPIZO; los contactos ya vinculados se abren con un toque.
// Contactos del teléfono: solo Contact Picker del sistema con permiso y
// elección de la persona (en index.html); nunca se lee la agenda.
// WhatsApp no expone sus contactos a otra app: se invita compartiendo enlace.
// Sin configuración pública válida: modo local honesto (no viaja entre móviles).
// Nunca contiene claves secretas. La anon key es pública y RLS manda.
(function () {
  'use strict';
  var cfg = window.OKAPIZO_CONECTA_CONFIG || {};
  var configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey &&
    cfg.supabaseUrl.indexOf('TU-PROYECTO') === -1 &&
    cfg.supabaseAnonKey.indexOf('TU-') === -1);
  var clientPromise = null;
  var channel = null;

  function loadLibrary() {
    /* Estudio miles 2027-01-01: la biblioteca de Conecta (223 KB) solo
       baja cuando alguien abre Conecta. Niños y quien no lo usa no la
       descargan ni la precarga el service worker. */
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'supabase.js'; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  function loadClient() {
    if (!configured) return Promise.resolve(null);
    if (!clientPromise) {
      clientPromise = loadLibrary().then(function () {
          if (!window.supabase || !window.supabase.createClient) throw new Error('Biblioteca Conecta no cargada');
          return window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
          });
        })
        .catch(function () { clientPromise = null; return null; });
    }
    return clientPromise;
  }

  function need(sb) {
    if (!sb) throw new Error('Conecta real aún no está configurado.');
    return sb;
  }

  async function session() {
    var sb = await loadClient();
    if (!sb) return null;
    var r = await sb.auth.getSession();
    return (r.data && r.data.session) || null;
  }

  async function signInWithEmail(email, displayName, space, role) {
    var sb = need(await loadClient());
    if (space !== 'adultos' && space !== 'padres') {
      throw new Error('Conecta solo está abierto en Adultos y Padres.');
    }
    try {
      localStorage.setItem('ok-conecta-pending-profile', JSON.stringify({
        displayName: displayName || '', space: space, role: role || 'familia'
      }));
    } catch (e) {}
    var r = await sb.auth.signInWithOtp({
      email: email,
      options: { emailRedirectTo: window.location.href.split('#')[0] }
    });
    if (r.error) throw r.error;
    return true;
  }

  /* Pre-chequeo real antes de navegar: si el proveedor Google no esta
     activado en el proyecto, signInWithOAuth bota a una pagina blanca
     con JSON (validation_failed, visto en movil real 2027-01-01).
     Nunca navegar a ciegas: primero se pregunta a /auth/v1/settings. */
  async function googleEnabled() {
    if (!configured) return false;
    try {
      var r = await fetch(cfg.supabaseUrl + '/auth/v1/settings', {
        headers: { apikey: cfg.supabaseAnonKey }
      });
      if (!r.ok) return null;
      var d = await r.json();
      return !!(d && d.external && d.external.google);
    } catch (e) { return null; } /* null = no se pudo comprobar */
  }

  async function signInWithGoogle() {
    var activado = await googleEnabled();
    if (!activado) {
      var err = new Error(activado === null ? 'Google sin conexion' : 'Google no activado');
      err.code = activado === null ? 'google-sin-conexion' : 'google-no-activado';
      throw err;
    }
    var sb = need(await loadClient());
    var r = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: {
        /* Vuelve a ESTA misma direccion (…/app/ o …/beta/): esa URL exacta
           debe estar en Supabase > Authentication > URL Configuration >
           Redirect URLs, o Supabase manda al Site URL y se pierde el ingreso. */
        redirectTo: window.location.href.split('#')[0].split('?')[0],
        queryParams: { prompt: 'select_account' }
      }
    });
    if (r.error) throw r.error;
    return true;
  }

  async function signInAnonymous(displayName, space, role) {
    var sb = need(await loadClient());
    if (space !== 'adultos' && space !== 'padres') throw new Error('Conecta solo está abierto en Adultos y Padres.');
    try { localStorage.setItem('ok-conecta-pending-profile', JSON.stringify({displayName: displayName || '', space: space, role: role || 'familia'})); } catch(e) {}
    var existing = await session();
    if (existing) return true;
    var r = await sb.auth.signInAnonymously();
    if (r.error) throw r.error;
    return true;
  }

  // Sesión automática (2026-12-28): en la app instalada la sesión de Chrome
  // puede no venir; nadie debe ir a Mi cuenta a entrar otra vez. Si hay
  // nombre guardado se recrea la sesión anónima sola, una vez, y queda
  // guardada en este móvil. Sin nombre también entra (perfil al escribirlo).
  async function ensureSession() {
    var s = await session();
    if (s) return s;
    var name = '', sp = 'padres';
    try {
      name = (localStorage.getItem('ok-conecta-name') || '').trim();
      var pending = JSON.parse(localStorage.getItem('ok-conecta-pending-profile') || '{}');
      if (!name && pending.displayName) name = String(pending.displayName).trim();
      if (pending.space === 'adultos' || pending.space === 'padres') sp = pending.space;
      else if (localStorage.getItem('ok-last-space') === 'adultos') sp = 'adultos';
    } catch (e) {}
    await signInAnonymous(name, sp, 'familia');
    if (name) { try { await ensureProfile(name, sp, 'familia'); } catch (e) {} }
    return await session();
  }

  async function ensureProfile(displayName, space, role) {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) return null;
    var pending = {};
    try { pending = JSON.parse(localStorage.getItem('ok-conecta-pending-profile') || '{}'); } catch (e) {}
    var name = (displayName || pending.displayName || '').trim();
    var sp = space || pending.space;
    if (sp !== 'adultos' && sp !== 'padres') return null;
    if (!name) {
      var existing = await sb.from('profiles').select('*').eq('id', s.user.id).maybeSingle();
      return existing.data || null;
    }
    // Identidad única: si el perfil ya existe no se sobrescribe en cada
    // refresco ni cambia de espacio (Adultos/Padres comparten contactos).
    var ex = await sb.from('profiles').select('*').eq('id', s.user.id).maybeSingle();
    if (ex.data) {
      if (name && ex.data.display_name !== name) {
        var up = await sb.from('profiles').update({ display_name: name }).eq('id', s.user.id).select().single();
        if (!up.error) return up.data;
      }
      return ex.data;
    }
    var payload = { id: s.user.id, display_name: name, role: role || pending.role || 'familia', lang: 'es', is_adult: true, space: sp };
    var r = await sb.from('profiles').insert(payload).select().single();
    if (r.error) {
      var again = await sb.from('profiles').select('*').eq('id', s.user.id).maybeSingle();
      if (again.data) return again.data;
      throw r.error;
    }
    return r.data;
  }


  async function signOut() {
    var sb = await loadClient();
    if (sb) await sb.auth.signOut();
  }

  async function createInvite(roleLabel, trust) {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) throw new Error('Inicia sesión primero.');
    await ensureProfile('', '', 'familia');
    // Ruta viva probada 2026-12-28: RPC security definer crea invitación;
    // redeem crea contactos mutuos + conversación. No insertar conversación
    // directa (RLS lo bloquea para sesión anónima adulta).
    var r = await sb.rpc('create_invite', { p_role_label: roleLabel || 'familia', p_trust: trust || 'confianza' });
    if (r.error) throw r.error;
    return r.data;
  }

  async function redeemInvite(code, roleLabel, trust) {
    var sb = need(await loadClient());
    await ensureProfile('', '', 'familia');
    var clean = String(code || '').trim();
    var r = await sb.rpc('redeem_invite', { p_code: clean.toUpperCase(), p_role_label: roleLabel || 'familia', p_trust: trust || 'confianza' });
    if (r.error) throw r.error;
    return r.data;
  }

  // Contactos con su conversación 1-1
  async function listContacts() {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) return [];
    var convs = await sb.from('conversations').select('*').order('created_at',{ascending:false});
    if (convs.error) throw convs.error;
    var out = [];
    for (var i=0;i<(convs.data||[]).length;i++) {
      var conv = convs.data[i];
      var ms = await sb.from('conversation_members').select('user_id,member_role,left_at,deleted_at,last_read_at').eq('conversation_id',conv.id);
      if (ms.error) ms = await sb.from('conversation_members').select('user_id,member_role,left_at,deleted_at').eq('conversation_id',conv.id);
      var alive = (ms.data||[]).filter(function(x){return !x.left_at && !x.deleted_at;});
      var other = alive.filter(function(x){return x.user_id!==s.user.id;})[0];
      if (!other) continue;
      var pr = await sb.from('profiles').select('id,display_name,role,avatar_url,professional_verified').eq('id',other.user_id).maybeSingle();
      var p = pr.data || {};
      var msgs = await sb.from('messages').select('sender_id,body,kind,created_at,read_at').eq('conversation_id',conv.id).order('created_at',{ascending:false}).limit(50);
      var last = msgs.data && msgs.data[0];
      var unread = (msgs.data||[]).filter(function(x){return x.sender_id!==s.user.id && !x.read_at;}).length;
      out.push({remoteId:other.user_id,conversationId:conv.id,isGroup:!!(conv.kind==='group'||conv.title),name:(conv.kind==='group'||conv.title)?(conv.title||'Grupo'):(p.display_name||'Contacto'),homeName:'',specialty:'',role:p.role||'familia',trust:'confianza',photo:p.avatar_url||'',professionalVerified:!!p.professional_verified,presence:'',lastMessage:last?String(last.body||'').replace(/https?:\/\/\S+/g,'').replace(/\s+—\s*$/,'').trim()||'Adjunto':'',lastFrom:last?(last.sender_id===s.user.id?'me':'them'):'',lastCreatedAt:last?last.created_at:'',lastAt:last?new Date(last.created_at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'',lastStatus:last&&last.sender_id===s.user.id?(last.read_at?'leido':'enviado'):'',unread:unread});
    }
    // Sesiones duplicadas crean perfiles/conversaciones duplicadas con el
    // mismo nombre: se fusionan todas y se leen todos sus hilos. El envío
    // va al hilo con actividad más reciente (donde la otra persona está).
    var groups = {};
    out.forEach(function (c) {
      var key = c.isGroup ? ('group:'+c.conversationId) : ('user:'+c.remoteId);
      var g = groups[key];
      if (!g) { c.conversationIds = [c.conversationId]; c.remoteIds = [c.remoteId]; groups[key] = c; return; }
      if (g.conversationIds.indexOf(c.conversationId) < 0) g.conversationIds.push(c.conversationId);
      if (g.remoteIds.indexOf(c.remoteId) < 0) g.remoteIds.push(c.remoteId);
      g.unread = (g.unread || 0) + (c.unread || 0);
      if (String(c.lastCreatedAt || '') > String(g.lastCreatedAt || '')) {
        var ids = g.conversationIds, rids = g.remoteIds, un = g.unread;
        Object.assign(g, c); g.conversationIds = ids; g.remoteIds = rids; g.unread = un;
      }
    });
    return Object.values(groups);
  }

  async function listMessages(conversationId) {
    var convIds = Array.isArray(conversationId) ? conversationId : [conversationId];
    var sb = need(await loadClient());
    var s = await session();
    // Modelo vivo usa messages.text; migración aditiva añadió body/kind.
    var r = await sb.from('messages')
      .select('id, conversation_id, sender_id, kind, body, created_at, read_at')
      .in('conversation_id', convIds)
      .order('created_at', { ascending: false })
      .limit(400);
    if (r.error) {
      r = await sb.from('messages')
        .select('id, conversation_id, sender_id, body, created_at')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true })
        .limit(200);
    }
    if (r.error) throw r.error;
    var members = await sb.from('conversation_members')
      .select('user_id, last_read_at').in('conversation_id', convIds);
    var otherRead = null;
    (members.data || []).forEach(function (row) {
      if (s && row.user_id !== s.user.id) otherRead = row.last_read_at;
    });
    var seenMsg = [];
    var deduped = (r.data || []).slice().reverse().filter(function (msg) {
      var dup = seenMsg.some(function (x) {
        return x.sender_id === msg.sender_id && x.body === msg.body &&
          Math.abs(new Date(x.created_at) - new Date(msg.created_at)) < 15000;
      });
      if (!dup) seenMsg.push(msg);
      return !dup;
    });
    return deduped.map(function (msg) {
      var mine = s && msg.sender_id === s.user.id;
      return {
        id: msg.id, msg: msg.body || '', kind: msg.kind || 'texto',
        from: mine ? 'me' : 'them',
        at: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        createdAt: msg.created_at,
        status: !mine ? 'recibido' : (msg.read_at || (otherRead && new Date(otherRead) >= new Date(msg.created_at)) ? 'leido' : 'enviado')
      };
    });
  }

  async function sendMessage(conversationId, body, kind) {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) throw new Error('Inicia sesión primero.');
    var clean = String(body || '').trim().slice(0, 1000);
    var cid = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (ch) {
          var n = Math.random() * 16 | 0;
          return (ch === 'x' ? n : (n & 0x3 | 0x8)).toString(16);
        });
    // Duplicados: enviar a TODOS los hilos fusionados del contacto. Así la
    // respuesta llega por un hilo donde esta sesión sí es miembro (antes la
    // otra persona respondía en un duplicado invisible para esta sesión).
    var ids = Array.isArray(conversationId) ? conversationId : [conversationId];
    var first = null, lastError = null;
    for (var i = 0; i < ids.length; i++) {
      var r = await sb.from('messages')
        .insert({ conversation_id: ids[i], sender_id: s.user.id, body: clean })
        .select().single();
      if (r.error) lastError = r.error; else if (!first) first = r.data;
    }
    if (!first) throw lastError || new Error('No se pudo enviar.');
    return first;
  }

  async function markRead(conversationId) {
    var sb = await loadClient();
    var s = await session();
    if (!sb || !s) return;
    var ids = Array.isArray(conversationId) ? conversationId : [conversationId];
    for (var i = 0; i < ids.length; i++) { var r = await sb.rpc('mark_read', { conv: ids[i] }); if (r.error) await sb.from('conversation_members').update({ last_read_at: new Date().toISOString() }).eq('conversation_id', ids[i]).eq('user_id', s.user.id); }
  }

  function subscribeMessages(conversationId, onChange) {
    unsubscribe();
    return loadClient().then(function (sb) {
      if (!sb) return null;
      var ids = Array.isArray(conversationId) ? conversationId : [conversationId];
      channel = sb.channel('conecta-' + ids.join('-').slice(0, 60));
      ids.forEach(function (id) {
        channel
          .on('postgres_changes',
            { event: 'INSERT', schema: 'public', table: 'messages',
              filter: 'conversation_id=eq.' + id },
            function () { onChange && onChange(); })
          .on('postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'messages',
              filter: 'conversation_id=eq.' + id },
            function () { onChange && onChange(); });
      });
      channel.subscribe();
      return channel;
    });
  }

  function unsubscribe() {
    if (channel) {
      loadClient().then(function (sb) { if (sb) sb.removeChannel(channel); });
      channel = null;
    }
  }

  async function blockUser(userId) {
    var sb = need(await loadClient());
    var s = await session();
    var r = await sb.from('blocks').upsert(
      { blocker_id: s.user.id, blocked_id: userId },
      { onConflict: 'blocker_id,blocked_id' });
    if (r.error) throw r.error;
    await sb.from('contacts').delete()
      .eq('owner_id', s.user.id).eq('contact_id', userId);
  }

  async function reportUser(userId, conversationId, reason) {
    var sb = need(await loadClient());
    var s = await session();
    var r = await sb.from('reports').insert({
      reporter_id: s.user.id, reported_id: userId,
      conversation_id: conversationId || null,
      reason: reason || 'Denuncia desde Conecta'
    });
    if (r.error) throw r.error;
  }

  async function listVerifiedProfessionals() {
    var sb = await loadClient();
    if (!sb) return [];
    var r = await sb.from('profiles')
      .select('id, display_name, role, avatar_url')
      .eq('professional_verified', true)
      .order('display_name');
    if (r.error) {
      r = await sb.from('profiles')
        .select('id, display_name, role, avatar_url')
        .eq('professional_verified', true)
        .order('display_name');
    }
    if (r.error) throw r.error;
    return r.data || [];
  }

  // Foto de perfil: avatar_url en profiles. RLS limita lectura a uno mismo,
  // contactos de confianza y profesionales verificados. Sin foto pública.
  async function updateAvatar(avatarUrl) {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) throw new Error('Inicia sesión primero.');
    var r = await sb.from('profiles')
      .update({ avatar_url: avatarUrl || null })
      .eq('id', s.user.id)
      .select('id, avatar_url')
      .single();
    if (r.error) throw r.error;
    return r.data;
  }

  // Documento seguro: solo PDF/texto/Word/ODT/RTF, máximo 5 MB.
  // Sin fotos, vídeos ni audio. Bucket privado 'conecta-documentos'
  // (ver grupos-y-documentos.sql); enlace firmado 7 días en el mensaje.
  async function sendDocument(conversationId, file) {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) throw new Error('Inicia sesión primero.');
    if (!/\.(pdf|txt|doc|docx|odt|rtf)$/i.test(file.name)) throw new Error('Solo documentos.');
    if (file.size > 5 * 1024 * 1024) throw new Error('Máximo 5 MB.');
    var safe = file.name.replace(/[^A-Za-z0-9._-]/g, '_').slice(-80);
    var path = conversationId + '/' + Date.now() + '-' + safe;
    var up = await sb.storage.from('conecta-documentos').upload(path, file, { contentType: file.type || 'application/octet-stream' });
    if (up.error) throw up.error;
    var signed = await sb.storage.from('conecta-documentos').createSignedUrl(path, 7 * 24 * 3600);
    if (signed.error) throw signed.error;
    return sendMessage(conversationId, 'Documento: ' + file.name + ' — ' + signed.data.signedUrl);
  }

  // Grupo familiar 2-6+ personas (RPC en grupos-y-documentos.sql).
  async function createGroup(title, memberIds) {
    var sb = need(await loadClient());
    var r = await sb.rpc('create_group', { p_title: title || 'Familia', p_members: memberIds || [] });
    if (r.error) throw r.error;
    return r.data;
  }

  // Galería: foto/vídeo YA guardado en el teléfono (sin cámara) o documento.
  async function sendAttachment(conversationId, file) {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) throw new Error('Inicia sesión primero.');
    var isDoc = /\.(pdf|txt|doc|docx|odt|rtf)$/i.test(file.name);
    var isMedia = /^(image|video)\//.test(file.type || '');
    if (!isDoc && !isMedia) throw new Error('Solo foto, vídeo o documento.');
    if (file.size > 10 * 1024 * 1024) throw new Error('Máximo 10 MB.');
    var ids = Array.isArray(conversationId) ? conversationId : [conversationId];
    var safe = file.name.replace(/[^A-Za-z0-9._-]/g, '_').slice(-80);
    var path = ids[0] + '/' + Date.now() + '-' + safe;
    var up = await sb.storage.from('conecta-documentos').upload(path, file, { contentType: file.type || 'application/octet-stream' });
    if (up.error) throw up.error;
    var signed = await sb.storage.from('conecta-documentos').createSignedUrl(path, 7 * 24 * 3600);
    if (signed.error) throw signed.error;
    var label = isDoc ? 'Documento: ' : (/^video\//.test(file.type) ? 'Vídeo: ' : 'Foto: ');
    return sendMessage(conversationId, label + file.name + ' — ' + signed.data.signedUrl);
  }


  var inboxChannel=null,inboxEspera=1000,inboxTimer=null;
  function subscribeInbox(onChange){loadClient().then(function(sb){if(!sb||inboxChannel)return;inboxChannel=sb.channel('conecta-inbox-'+Math.random().toString(36).slice(2)).on('postgres_changes',{event:'*',schema:'public',table:'messages'},function(){onChange&&onChange()}).subscribe(function(st){if(st==='SUBSCRIBED')inboxEspera=1000;if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED'){inboxChannel=null;/* Estudio miles: reintento con espera creciente y jitter; miles de moviles no reconectan todos al mismo segundo. */var espera=inboxEspera+Math.random()*1000;inboxEspera=Math.min(30000,inboxEspera*2);clearTimeout(inboxTimer);inboxTimer=setTimeout(function(){subscribeInbox(onChange)},espera)}})}).catch(function(){})}
  function vapidKey(){var s=cfg.pushVapidPublicKey.replace(/-/g,'+').replace(/_/g,'/');
    while(s.length%4)s+='=';var raw=atob(s);var key=new Uint8Array(raw.length);
    for(var i=0;i<raw.length;i++)key[i]=raw.charCodeAt(i);return key}
  async function pushRegistration(){if(!('serviceWorker'in navigator))return null;
    try{return await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'})}catch(e){return await navigator.serviceWorker.register('sw.js')}}
  function pushKeyBase64Url(buffer){
    var bytes=new Uint8Array(buffer||[]),binary='';
    for(var i=0;i<bytes.length;i+=0x8000)
      binary+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
    return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function subscriptionKeys(sub){
    var j=sub.toJSON(),p256dh='',auth='';
    try{p256dh=pushKeyBase64Url(sub.getKey('p256dh'))}catch(e){}
    try{auth=pushKeyBase64Url(sub.getKey('auth'))}catch(e){}
    if(p256dh.length!==87&&j.keys&&j.keys.p256dh)p256dh=j.keys.p256dh;
    if(auth.length!==22&&j.keys&&j.keys.auth)auth=j.keys.auth;
    return {endpoint:j.endpoint||sub.endpoint,p256dh:p256dh,auth:auth}}
  async function subscribePush(){try{
    var sb=await loadClient();var s=await session();if(sb&&!s){try{s=await ensureSession()}catch(e){}}
    if(!sb||!s||!cfg.pushVapidPublicKey||!('PushManager'in window))return false;
    if(!('Notification'in window)||Notification.permission!=='granted')return false;
    var reg=await pushRegistration();if(!reg)return false;
    await navigator.serviceWorker.ready;
    var key=vapidKey();
    var sub=await reg.pushManager.getSubscription();
    if(sub&&sub.options&&sub.options.applicationServerKey){
      var cur=new Uint8Array(sub.options.applicationServerKey);
      var same=cur.length===key.length&&cur.every(function(v,i){return v===key[i]});
      if(!same){await sub.unsubscribe();sub=null}}
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
    var j=subscriptionKeys(sub);
    if(j.p256dh.length!==87||j.auth.length!==22){
      await sub.unsubscribe();
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
      j=subscriptionKeys(sub)}
    if(!j.endpoint||j.p256dh.length!==87||j.auth.length!==22)return false;
    var up=await sb.from('push_subscriptions').upsert(
      {user_id:s.user.id,endpoint:j.endpoint,p256dh:j.p256dh,auth:j.auth},
      {onConflict:'endpoint'});
    if(up.error)return false;
    var chk=await sb.from('push_subscriptions').select('endpoint,p256dh,auth')
      .eq('endpoint',j.endpoint).eq('user_id',s.user.id).maybeSingle();
    return !!(chk.data&&chk.data.endpoint===j.endpoint&&
      chk.data.p256dh===j.p256dh&&chk.data.auth===j.auth&&
      chk.data.p256dh.length===87&&chk.data.auth.length===22);
  }catch(e){return false}}
  async function disablePush(){try{
    var sb=await loadClient();var reg=await pushRegistration();
    var sub=reg&&await reg.pushManager.getSubscription();
    if(sub){if(sb)await sb.from('push_subscriptions').delete().eq('endpoint',sub.endpoint);
      await sub.unsubscribe()}
    return true}catch(e){return false}}
  async function pushState(){try{
    if(!('Notification'in window))return 'unsupported';
    if(Notification.permission==='denied')return 'denied';
    if(Notification.permission!=='granted')return 'default';
    var reg=await pushRegistration();
    var sub=reg&&await reg.pushManager.getSubscription();
    return sub?'subscribed':'granted-no-subscription';
  }catch(e){return 'error'}}
  window.OKConecta = {
    configured: configured,
    session: session,
    ensureSession: ensureSession,
    signInWithEmail: signInWithEmail,
    signInWithGoogle: signInWithGoogle,
    googleEnabled: googleEnabled,
    signInAnonymous: signInAnonymous,
    ensureProfile: ensureProfile,
    signOut: signOut,
    createInvite: createInvite,
    redeemInvite: redeemInvite,
    listContacts: listContacts,
    listMessages: listMessages,
    sendMessage: sendMessage,
    markRead: markRead,
    subscribeMessages: subscribeMessages,
    unsubscribe: unsubscribe,
    blockUser: blockUser,
    reportUser: reportUser,
    listVerifiedProfessionals: listVerifiedProfessionals,
    updateAvatar: updateAvatar,
    sendDocument: sendDocument,
    createGroup: createGroup,
    sendAttachment: sendAttachment, subscribeInbox: subscribeInbox, subscribePush: subscribePush, disablePush: disablePush, pushState: pushState
  };
})();
