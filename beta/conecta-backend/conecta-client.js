// OKAPIZO Conecta — cliente listo para Supabase Auth + Postgres Realtime + RLS.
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

  function loadClient() {
    if (!configured) return Promise.resolve(null);
    if (!clientPromise) {
      clientPromise = Promise.resolve().then(function () {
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

  async function signInAnonymous(displayName, space, role) {
    var sb = need(await loadClient());
    if (space !== 'adultos' && space !== 'padres') throw new Error('Conecta solo está abierto en Adultos y Padres.');
    try { localStorage.setItem('ok-conecta-pending-profile', JSON.stringify({displayName: displayName || '', space: space, role: role || 'familia'})); } catch(e) {}
    var r = await sb.auth.signInAnonymously();
    if (r.error) throw r.error;
    return true;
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
    // Modelo vivo: profiles puede usar username y space nullable.
    var payload = {
      id: s.user.id, display_name: name,
      username: name.toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || ('okapizo_' + s.user.id.slice(0, 8)),
      space: sp, role: role || pending.role || 'familia'
    };
    var r = await sb.from('profiles').upsert(payload, { onConflict: 'id' }).select().single();
    if (r.error) {
      delete payload.username;
      r = await sb.from('profiles').upsert(payload, { onConflict: 'id' }).select().single();
    }
    if (r.error) throw r.error;
    return r.data;
  }

  async function signOut() {
    var sb = await loadClient();
    if (sb) await sb.auth.signOut();
  }

  async function createInvite(roleLabel, trust) {
    var sb = need(await loadClient());
    var r = await sb.rpc('create_invite', {
      p_role_label: roleLabel || 'otro', p_trust: trust || 'confianza'
    });
    if (r.error) throw r.error;
    return r.data; // código OKA-XXXXXX, caduca en 7 días, un solo uso
  }

  async function redeemInvite(code, roleLabel, trust) {
    var sb = need(await loadClient());
    var r = await sb.rpc('redeem_invite', {
      p_code: String(code || '').trim().toUpperCase(),
      p_role_label: roleLabel || 'otro', p_trust: trust || 'confianza'
    });
    if (r.error) throw r.error;
    return r.data; // conversation_id
  }

  // Contactos con su conversación 1-1
  async function listContacts() {
    var sb = need(await loadClient());
    var s = await session();
    if (!s) return [];
    var c = await sb.from('contacts')
      .select('contact_id, role_label, trust, profiles:contact_id(id, display_name, username, role, avatar_url, is_professional, professional_verified, last_seen_at)')
      .eq('owner_id', s.user.id);
    if (c.error) {
      c = await sb.from('contacts')
        .select('contact_id, role_label, trust, profiles:contact_id(id, display_name, username, role, avatar_url, is_professional, professional_verified)')
        .eq('owner_id', s.user.id);
    }
    if (c.error) throw c.error;
    var m = await sb.from('conversation_members')
      .select('conversation_id, user_id, last_read_at');
    if (m.error) throw m.error;
    var mine = {}, theirs = {};
    (m.data || []).forEach(function (row) {
      if (row.user_id === s.user.id) mine[row.conversation_id] = row;
      else theirs[row.user_id] = row;
    });
    var convIds = Object.keys(mine);
    var lastByConv = {}, unreadByConv = {};
    if (convIds.length) {
      var msgs = await sb.from('messages')
        .select('conversation_id, sender_id, body, text, created_at')
        .in('conversation_id', convIds)
        .order('created_at', { ascending: false })
        .limit(500);
      if (!msgs.error) {
        (msgs.data || []).forEach(function (msg) {
          if (!lastByConv[msg.conversation_id]) lastByConv[msg.conversation_id] = msg;
          var myRead = mine[msg.conversation_id] && mine[msg.conversation_id].last_read_at;
          if (msg.sender_id !== s.user.id && (!myRead || new Date(msg.created_at) > new Date(myRead))) {
            unreadByConv[msg.conversation_id] = (unreadByConv[msg.conversation_id] || 0) + 1;
          }
        });
      }
    }
    return (c.data || []).map(function (row) {
      var p = row.profiles || {};
      var conv = theirs[row.contact_id] && mine[theirs[row.contact_id].conversation_id]
        ? theirs[row.contact_id].conversation_id : null;
      var last = conv ? lastByConv[conv] : null;
      var theirRead = theirs[row.contact_id] && theirs[row.contact_id].last_read_at;
      var lastSeen = p.last_seen_at ? new Date(p.last_seen_at).getTime() : 0;
      return {
        remoteId: row.contact_id,
        conversationId: conv,
        name: p.display_name || p.username || 'Contacto',
        homeName: p.home_name || '',
        specialty: p.specialty || '',
        role: row.role_label || p.role || 'otro',
        trust: row.trust || 'confianza',
        photo: p.avatar_url || '',
        professionalVerified: !!p.professional_verified,
        presence: lastSeen && (Date.now() - lastSeen < 5 * 60 * 1000) ? 'online' : '',
        lastMessage: last ? (last.body || last.text || '') : '',
        lastFrom: last ? (last.sender_id === s.user.id ? 'me' : 'them') : '',
        lastCreatedAt: last ? last.created_at : '',
        lastAt: last ? new Date(last.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
        lastStatus: last && last.sender_id === s.user.id
          ? (theirRead && new Date(theirRead) >= new Date(last.created_at) ? 'leido' : 'enviado') : '',
        unread: conv ? (unreadByConv[conv] || 0) : 0
      };
    });
  }

  async function listMessages(conversationId) {
    var sb = need(await loadClient());
    var s = await session();
    // Modelo vivo usa messages.text; migración aditiva añadió body/kind.
    var r = await sb.from('messages')
      .select('id, conversation_id, sender_id, kind, body, text, created_at')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
      .limit(200);
    if (r.error) {
      r = await sb.from('messages')
        .select('id, conversation_id, sender_id, text, created_at')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true })
        .limit(200);
    }
    if (r.error) throw r.error;
    var members = await sb.from('conversation_members')
      .select('user_id, last_read_at').eq('conversation_id', conversationId);
    var otherRead = null;
    (members.data || []).forEach(function (row) {
      if (s && row.user_id !== s.user.id) otherRead = row.last_read_at;
    });
    return (r.data || []).map(function (msg) {
      var mine = s && msg.sender_id === s.user.id;
      return {
        id: msg.id, msg: msg.body || msg.text || '', kind: msg.kind || 'texto',
        from: mine ? 'me' : 'them',
        at: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        createdAt: msg.created_at,
        status: !mine ? 'recibido'
          : (otherRead && new Date(otherRead) >= new Date(msg.created_at) ? 'leido' : 'enviado')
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
    // Envía text (vivo) y body (aditivo) para compatibilidad total.
    var payload = {
      conversation_id: conversationId, sender_id: s.user.id,
      kind: ['texto', 'emoticono', 'ayuda'].indexOf(kind) >= 0 ? kind : 'texto',
      body: clean, text: clean, client_id: cid
    };
    var r = await sb.from('messages').insert(payload).select().single();
    if (r.error) { delete payload.body; delete payload.kind; delete payload.client_id;
      r = await sb.from('messages').insert(payload).select().single(); }
    if (r.error) throw r.error;
    return r.data;
  }

  async function markRead(conversationId) {
    var sb = await loadClient();
    var s = await session();
    if (!sb || !s) return;
    await sb.from('conversation_members')
      .update({ last_read_at: new Date().toISOString() })
      .eq('conversation_id', conversationId).eq('user_id', s.user.id);
  }

  function subscribeMessages(conversationId, onChange) {
    unsubscribe();
    return loadClient().then(function (sb) {
      if (!sb) return null;
      channel = sb.channel('conecta-' + conversationId)
        .on('postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'messages',
            filter: 'conversation_id=eq.' + conversationId },
          function () { onChange && onChange(); })
        .on('postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'conversation_members',
            filter: 'conversation_id=eq.' + conversationId },
          function () { onChange && onChange(); })
        .subscribe();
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
      .select('id, display_name, username, role, avatar_url, last_seen_at')
      .eq('professional_verified', true)
      .order('display_name');
    if (r.error) {
      r = await sb.from('profiles')
        .select('id, display_name, username, role, avatar_url')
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

  window.OKConecta = {
    configured: configured,
    session: session,
    signInWithEmail: signInWithEmail,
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
    updateAvatar: updateAvatar
  };
})();
