'use strict';
/* OKAPIZO Conecta (parte 3) — pantalla en la raiz candidata. NO beta ni oficial,
   nada aprobado por Darwin/Mariangel todavia.
   Fijado por Darwin: solo mensajeria elegante, chat limpio con burbujas,
   1 chulito enviado / 2 leido, emoticones, compartir fotos/videos/archivos,
   sin llamadas, nunca pide clave al ingresar (la sesion se activa una sola
   vez desde Configuracion y queda guardada en el telefono), menores solo
   con autorizacion de su familia (PIN de cuidador), aviso fuera de la app
   con el loguito de OKAPIZO. Contactos sin codigos que teclear: la
   invitacion viaja dentro de un enlace y se canjea sola.
   Backend: Supabase proyecto OKAPIZO ya existente (conecta-config.js, solo
   clave publishable publica protegida por RLS; sin secretos en el cliente).
   Honestidad: esto NO prueba el viaje entre dos moviles reales; falta la
   prueba Darwin + Mariangel en moviles reales antes de prometer nada. */
(function(){
const EMOTICONES=['😊','❤️','👍','🙏','🤗','👏','😢','😴','💙','∞'];
const estado={contactos:null,cargando:false,error:'',activo:null,mensajes:null,
  sesion:undefined,nombre:'',invitando:'',aviso:'',push:'',emojiAbierto:false,
  menuAbierto:false,enviando:false};
let tokenVista=0;

/* Invitacion dentro del enlace: se guarda y se limpia la URL; nunca se
   teclea ningun codigo. Se canjea sola cuando ya hay sesion y perfil. */
try{
 const q=new URLSearchParams(location.search);
 const inv=q.get('conecta-invite');
 if(inv){localStorage.setItem('okapizo-conecta-invite',inv.trim());
  q.delete('conecta-invite');
  history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);}
}catch(e){}

const espacio=()=>edad==='adultos'?'adultos':'padres'; /* familia y jovenes
  autorizado comparten 'padres' en el backend vivo; el backend aun no
  distingue menor autorizado (bloqueo registrado en el informe). */
const autorizado=()=>edad!=='jovenes'||localStorage.getItem('okapizo-conecta-autorizacion')==='1';
const nombreGuardado=()=>{try{return (localStorage.getItem('ok-conecta-name')||'').trim();}catch(e){return '';}};
const chulitos=m=>m.from!=='me'?''
 :(m.status==='leido'?'<span class="cn-ticks leido" aria-label="'+T('Leído','Read')+'">✓✓</span>'
  :'<span class="cn-ticks" aria-label="'+T('Enviado','Sent')+'">✓</span>');

function burbuja(m){
 const adj=/^(Foto|Vídeo|Documento|Photo|Video|Document): (.+?) — (https?:\/\/\S+)$/.exec(m.msg||'');
 let cuerpo;
 if(adj&&/^(Foto|Photo)$/.test(adj[1]))
  cuerpo='<a href="'+esc(adj[3])+'" target="_blank" rel="noopener"><img class="cn-foto" src="'+esc(adj[3])+'" alt="'+esc(adj[2])+'"></a>';
 else if(adj&&/^(Vídeo|Video)$/.test(adj[1]))
  cuerpo='<video class="cn-foto" src="'+esc(adj[3])+'" controls preload="metadata"></video>';
 else if(adj)
  cuerpo='<a class="cn-doc" href="'+esc(adj[3])+'" target="_blank" rel="noopener">📄 '+esc(adj[2])+'</a>';
 else cuerpo=esc(m.msg).replace(/\n/g,'<br>');
 const soloEmoji=/^[\p{Extended_Pictographic}∞\s]{1,4}$/u.test((m.msg||'').trim());
 return '<div class="cn-fila '+(m.from==='me'?'mia':'suya')+'"><div class="cn-burbuja'+(soloEmoji?' emoji':'')+'">'
  +cuerpo+'<span class="cn-hora">'+esc(m.at||'')+' '+chulitos(m)+'</span></div></div>';
}

function htmlContactos(){
 if(edad==='ninos')
  return cabecera('Conecta','',true)+essHTML(true)
   +'<div class="cn-vacio"><p>'+T('Conecta es para Jóvenes con autorización de su familia, Adultos y Familia.','Conecta is for Teens with family permission, Adults and Family.')+'</p></div>'+pie();
 if(!autorizado()){
  /* Si el cuidador acaba de poner su PIN y vuelve aqui, queda autorizado. */
  if(typeof esCuidador==='function'&&esCuidador()){
   try{localStorage.setItem('okapizo-conecta-autorizacion','1');}catch(e){}
  }else{
   return cabecera('Conecta',T('Con autorización de tu familia','With your family permission'),true)+essHTML(true)
    +'<div class="cn-vacio"><div class="cn-logo">∞</div>'
    +'<p>'+T('Para usar Conecta, tu padre, madre o representante debe autorizarlo una vez con el PIN de cuidador. Después entras directo, sin clave.','To use Conecta, your parent or guardian must allow it once with the caregiver PIN. After that you enter directly, with no key.')+'</p>'
    +'<button class="sos-accion principal" data-cn-autorizar>'+T('Autorización de mi familia','My family permission')+'</button></div>'+pie();
  }
 }
 let cuerpo;
 if(estado.sesion===undefined||estado.cargando)
  cuerpo='<div class="cn-vacio"><p>'+T('Abriendo Conecta…','Opening Conecta…')+'</p></div>';
 else if(!estado.sesion)
  cuerpo='<div class="cn-vacio"><div class="cn-logo">∞</div>'
   +'<p>'+T('Conecta se activa una sola vez desde Configuración, sin clave. Después tus contactos se abren con un toque.','Conecta is set up once in Settings, with no key. After that your contacts open with one tap.')+'</p>'
   +'<button class="sos-accion principal" data-ir="conecta-config" data-clip="conecta">'+T('Ir a Configuración','Go to Settings')+'</button></div>';
 else if(estado.error)
  cuerpo='<div class="cn-vacio"><p>'+esc(estado.error)+'</p>'
   +'<button class="sos-accion" data-cn-reintentar>'+T('Intentar otra vez','Try again')+'</button></div>';
 else if(!estado.contactos||!estado.contactos.length)
  cuerpo='<div class="cn-vacio"><div class="cn-logo">∞</div>'
   +'<p>'+T('Aún no tienes contactos. Invita a tu familia con un enlace: sin códigos que teclear.','You have no contacts yet. Invite your family with a link: no codes to type.')+'</p>'
   +'<button class="sos-accion principal" data-ir="conecta-config" data-clip="conecta">'+T('Invitar a mi familia','Invite my family')+'</button></div>';
 else
  cuerpo='<div class="cn-lista">'+estado.contactos.map((c,i)=>
   '<button class="cn-contacto" data-cn-chat="'+i+'" aria-label="'+esc(c.name)+'">'
   +(c.photo?'<img class="cn-avatar" src="'+esc(c.photo)+'" alt="">'
     :'<span class="cn-avatar inicial">'+esc((c.name||'?').trim().charAt(0).toUpperCase())+'</span>')
   +'<span class="cn-contacto-txt"><b>'+esc(c.name)+'</b>'
   +'<small>'+(c.lastFrom==='me'?(c.lastStatus==='leido'?'✓✓ ':'✓ '):'')+esc(c.lastMessage||T('Toca para escribir','Tap to write'))+'</small></span>'
   +'<span class="cn-contacto-lado"><small>'+esc(c.lastAt||'')+'</small>'
   +(c.unread?'<span class="cn-badge">'+c.unread+'</span>':'')+'</span></button>').join('')+'</div>';
 return cabecera('Conecta',T('Mensajes con tu familia','Messages with your family'),true)+essHTML(true)
  +cuerpo
  +(estado.sesion?'<div class="cn-acciones"><button class="sos-accion" data-ir="conecta-config" data-clip="conecta">⚙ '+T('Configuración','Settings')+'</button></div>':'')
  +pie();
}

function htmlChat(){
 const c=estado.activo||{name:'Conecta'};
 const msgs=estado.mensajes===null
  ?'<div class="cn-vacio"><p>'+T('Abriendo la conversación…','Opening the conversation…')+'</p></div>'
  :(!estado.mensajes.length
    ?'<div class="cn-vacio"><p>'+T('Escribe el primer mensaje con calma.','Write the first message calmly.')+'</p></div>'
    :estado.mensajes.map(burbuja).join(''));
 return cabecera(esc(c.name),T('Solo mensajes · sin llamadas','Messages only · no calls'),true)
  +'<div class="cn-chat" id="cn-chat">'+msgs+'</div>'
  +(estado.menuAbierto?'<div class="cn-menu">'
     +'<button data-cn-bloquear>'+T('Bloquear a esta persona','Block this person')+'</button>'
     +'<button data-cn-denunciar>'+T('Denunciar','Report')+'</button></div>':'')
  +(estado.error?'<p class="cn-error" role="status">'+esc(estado.error)+'</p>':'')
  +(estado.emojiAbierto?'<div class="cn-emojis">'+EMOTICONES.map(e=>
     '<button data-cn-emoji="'+e+'" aria-label="'+e+'">'+e+'</button>').join('')+'</div>':'')
  +'<div class="cn-composer">'
  +'<button class="cn-icono" data-cn-emojis aria-label="'+T('Emoticones','Emoticons')+'">😊</button>'
  +'<label class="cn-icono" aria-label="'+T('Compartir foto, vídeo o archivo','Share a photo, video or file')+'">📎'
  +'<input type="file" id="cn-adjunto" accept="image/*,video/*,.pdf,.txt,.doc,.docx,.odt,.rtf" hidden></label>'
  +'<button class="cn-icono" data-cn-menu aria-label="'+T('Más opciones','More options')+'">⋯</button>'
  +'<textarea id="cn-texto" rows="1" maxlength="1000" placeholder="'+T('Escribe…','Write…')+'" aria-label="'+T('Escribe un mensaje','Write a message')+'"></textarea>'
  +'<button class="cn-enviar" data-cn-enviar aria-label="'+T('Enviar','Send')+'">➤</button></div>'
  +pie();
}

function htmlConfig(){
 const nombre=estado.nombre||nombreGuardado();
 const avisoTxt=estado.aviso?'<p class="cn-error" role="status">'+esc(estado.aviso)+'</p>':'';
 const pushTxt=estado.push?'<p class="sos-nota">'+esc(estado.push)+'</p>':'';
 return cabecera(T('Configuración','Settings'),T('Conecta, una sola vez y sin clave','Conecta, once and with no key'),true)+essHTML(true)
  +'<div class="cn-config">'
  +(estado.sesion
    ?'<p class="cn-ok">✓ '+T('Conecta está activo en este teléfono. Al ingresar no se pide clave.','Conecta is active on this phone. No key is asked when you enter.')+'</p>'
    :'')
  /* El nombre SIEMPRE se puede registrar o corregir aqui: una sesion
     creada sola (avisos/Conecta) sin nombre dejaba a la persona como
     "Contacto" y sin forma de registrarse. */
  +'<label for="cn-nombre">'+T('Tu nombre para tu familia','Your name for your family')+'</label>'
  +'<input id="cn-nombre" type="text" maxlength="80" value="'+esc(nombre)+'" autocomplete="name">'
  +'<button class="sos-accion principal" data-cn-activar>'+(estado.sesion
    ?T('Guardar mi nombre','Save my name')
    :T('Activar Conecta en este teléfono','Turn on Conecta on this phone'))+'</button>'
  +'<p class="sos-nota">'+T('Sin clave y sin código: la sesión queda guardada en este teléfono.','No key and no code: the session stays saved on this phone.')+'</p>'
  +'<button class="sos-accion" data-cn-invitar '+(estado.sesion?'':'disabled')+'>'+T('Invitar a mi familia','Invite my family')+'</button>'
  +(estado.invitando?'<p class="sos-nota">'+esc(estado.invitando)+'</p>':'')
  +'<button class="sos-accion" data-cn-avisos>'+T('Activar avisos','Allow notifications')+'</button>'
  +'<p class="sos-nota">'+T('El aviso fuera de la app llega con el loguito de OKAPIZO.','The notification outside the app arrives with the OKAPIZO logo.')+'</p>'
  +pushTxt
  +'<button class="sos-accion principal" data-cn-instalar>'+T('Instalar OKAPIZO en tu teléfono','Install OKAPIZO on your phone')+'</button>'
  +'<p class="sos-nota" id="cn-instalar-msg" role="status">'
  +esc(window.OKAvisos?OKAvisos.mensajeInstalar(OKAvisos.instalada()?'instalada':(window.__okInstalar?'lista':'sin-prompt')):'')+'</p>'
  +avisoTxt
  +'<button class="sos-accion" data-ir="conecta" data-clip="conecta">'+T('Volver a Conecta','Back to Conecta')+'</button>'
  +'</div>'+pie();
}

function html(id){
 if(id==='conecta-chat')return htmlChat();
 if(id==='conecta-config')return htmlConfig();
 return htmlContactos();
}

async function canjearPendiente(){
 let inv='';try{inv=localStorage.getItem('okapizo-conecta-invite')||'';}catch(e){}
 if(!inv||!window.OKConecta)return false;
 await window.OKConecta.ensureProfile(nombreGuardado(),espacio(),'familia');
 await window.OKConecta.redeemInvite(inv,'familia','confianza');
 try{localStorage.removeItem('okapizo-conecta-invite');}catch(e){}
 return true;
}

async function cargarContactos(){
 const t=++tokenVista;estado.cargando=true;estado.error='';
 try{
  estado.sesion=await window.OKConecta.session();
  /* Sesion desde la configuracion, nunca clave al ingresar: si ya hay
     nombre guardado y la sesion se perdio, se recrea sola una vez. */
  if(!estado.sesion&&nombreGuardado()){
   try{estado.sesion=await window.OKConecta.ensureSession();}catch(e){}
  }
  if(estado.sesion&&nombreGuardado()){
   try{await window.OKConecta.ensureProfile(nombreGuardado(),espacio(),'familia');}catch(e){}
  }
  if(estado.sesion){
   let invPend='';try{invPend=localStorage.getItem('okapizo-conecta-invite')||'';}catch(e){}
   if(invPend&&!nombreGuardado()){
    estado.aviso=T('Escribe tu nombre para entrar con tu familia. Sin clave, solo tu nombre.','Write your name to join your family. No key, just your name.');
    estado.cargando=false;ir('conecta-config');return;
   }
   try{await canjearPendiente();}catch(e){/* enlace caducado o ya usado: se sigue */}
   estado.contactos=await window.OKConecta.listContacts();
   /* Estudio miles: una rafaga de mensajes = una sola recarga, no una por mensaje. */
   window.OKConecta.subscribeInbox(()=>{if(pantallaActual!=='conecta')return;clearTimeout(window.__okInboxTimer);window.__okInboxTimer=setTimeout(()=>{if(pantallaActual==='conecta')cargarContactos().then(()=>{if(pantallaActual==='conecta')render('conecta');});},400);});
   /* Aviso fuera: si ya dio permiso y hay sesion, suscribir sin molestar. */
   if('Notification' in window&&Notification.permission==='granted')
    window.OKConecta.subscribePush().catch(()=>{});
  }
  if(!estado.sesion){
   let invPend2='';try{invPend2=localStorage.getItem('okapizo-conecta-invite')||'';}catch(e){}
   if(invPend2&&!nombreGuardado()){
    estado.aviso=T('Escribe tu nombre para entrar con tu familia. Sin clave, solo tu nombre.','Write your name to join your family. No key, just your name.');
    estado.cargando=false;ir('conecta-config');return;
   }
  }
 }catch(e){estado.error=T('No se pudo abrir Conecta. Revisa tu conexión e inténtalo otra vez.','Conecta could not open. Check your connection and try again.');}
 estado.cargando=false;
 if(t===tokenVista&&pantallaActual==='conecta')render('conecta');
}

async function cargarMensajes(){
 const c=estado.activo;if(!c)return;
 const t=++tokenVista;
 try{
  estado.mensajes=await window.OKConecta.listMessages(c.conversationIds||c.conversationId);
  estado.error='';
  window.OKConecta.markRead(c.conversationIds||c.conversationId).catch(()=>{});
 }catch(e){estado.error=T('No se pudieron cargar los mensajes.','Messages could not load.');}
 if(t===tokenVista&&pantallaActual==='conecta-chat'){
  const caja=document.getElementById('cn-chat');
  if(caja){caja.innerHTML=estado.mensajes&&estado.mensajes.length
    ?estado.mensajes.map(burbuja).join('')
    :'<div class="cn-vacio"><p>'+T('Escribe el primer mensaje con calma.','Write the first message calmly.')+'</p></div>';
   caja.scrollTop=caja.scrollHeight;}
 }
}

async function enviar(texto){
 const c=estado.activo;if(!c||estado.enviando)return;
 const limpio=String(texto||'').trim();if(!limpio)return;
 estado.enviando=true;estado.error='';
 /* Burbuja inmediata con 1 chulito; al confirmar el servidor se recarga
    y el estado real manda (enviado ✓ / leido ✓✓). */
 estado.mensajes=(estado.mensajes||[]).concat([{msg:limpio,from:'me',status:'enviado',
  at:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}]);
 const caja=document.getElementById('cn-chat');
 if(caja){caja.innerHTML=estado.mensajes.map(burbuja).join('');caja.scrollTop=caja.scrollHeight;}
 try{await window.OKConecta.sendMessage(c.conversationIds||c.conversationId,limpio);
  await cargarMensajes();}
 catch(e){estado.error=T('No se pudo enviar. Tu mensaje no viajó; inténtalo otra vez.','It could not be sent. Your message did not travel; try again.');
  const er=document.querySelector('.cn-error');if(er)er.textContent=estado.error;
  else if(pantallaActual==='conecta-chat')render('conecta-chat');}
 estado.enviando=false;
}

function enlazar(id){
 if(!window.OKConecta)return;
 if(id!=='conecta-chat'&&window.OKConecta.unsubscribe)window.OKConecta.unsubscribe();
 if(id==='conecta'){
  const aut=document.querySelector('[data-cn-autorizar]');
  if(aut)aut.onclick=()=>{if(esCuidador()){try{localStorage.setItem('okapizo-conecta-autorizacion','1');}catch(e){}render('conecta');}
   else pedirCuidador('conecta');};
  const rei=document.querySelector('[data-cn-reintentar]');
  if(rei)rei.onclick=()=>cargarContactos();
  document.querySelectorAll('[data-cn-chat]').forEach(b=>b.onclick=()=>{
   estado.activo=estado.contactos[+b.dataset.cnChat];estado.mensajes=null;
   estado.error='';estado.emojiAbierto=false;estado.menuAbierto=false;
   ir('conecta-chat');sonar('conecta',false);});
  if(autorizado()&&edad!=='ninos'&&estado.sesion===undefined)cargarContactos();
  else if(autorizado()&&edad!=='ninos'&&estado.sesion&&!estado.contactos&&!estado.cargando)cargarContactos();
 }
 if(id==='conecta-chat'){
  cargarMensajes();
  const c=estado.activo;
  if(c)window.OKConecta.subscribeMessages(c.conversationIds||c.conversationId,
   ()=>{if(pantallaActual==='conecta-chat')cargarMensajes();});
  const caja=document.getElementById('cn-chat');if(caja)caja.scrollTop=caja.scrollHeight;
  const enviarBtn=document.querySelector('[data-cn-enviar]');
  const texto=document.getElementById('cn-texto');
  const mandar=()=>{const v=texto.value;texto.value='';enviar(v);};
  if(enviarBtn)enviarBtn.onclick=mandar;
  if(texto)texto.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();mandar();}};
  const em=document.querySelector('[data-cn-emojis]');
  if(em)em.onclick=()=>{estado.emojiAbierto=!estado.emojiAbierto;render('conecta-chat');};
  document.querySelectorAll('[data-cn-emoji]').forEach(b=>b.onclick=()=>{
   estado.emojiAbierto=false;render('conecta-chat');enviar(b.dataset.cnEmoji);});
  const menu=document.querySelector('[data-cn-menu]');
  if(menu)menu.onclick=()=>{estado.menuAbierto=!estado.menuAbierto;render('conecta-chat');};
  const bloq=document.querySelector('[data-cn-bloquear]');
  if(bloq)bloq.onclick=async()=>{
   if(!confirm(T('¿Bloquear a esta persona? No podrá escribirte.','Block this person? They will not be able to write to you.')))return;
   try{await window.OKConecta.blockUser(c.remoteId);estado.contactos=null;estado.sesion=undefined;ir('conecta');}
   catch(e){estado.error=T('No se pudo bloquear.','Blocking failed.');render('conecta-chat');}};
  const den=document.querySelector('[data-cn-denunciar]');
  if(den)den.onclick=async()=>{
   try{await window.OKConecta.reportUser(c.remoteId,c.conversationId,'Denuncia desde Conecta');
    estado.menuAbierto=false;estado.error=T('Denuncia enviada. Gracias por cuidar la familia OKAPIZO.','Report sent. Thank you for caring for the OKAPIZO family.');render('conecta-chat');}
   catch(e){estado.error=T('No se pudo enviar la denuncia.','The report could not be sent.');render('conecta-chat');}};
  const adj=document.getElementById('cn-adjunto');
  if(adj)adj.onchange=async()=>{
   const f=adj.files&&adj.files[0];if(!f)return;
   estado.error=T('Compartiendo…','Sharing…');render('conecta-chat');
   try{await window.OKConecta.sendAttachment(c.conversationIds||c.conversationId,f);
    estado.error='';await cargarMensajes();}
   catch(e){estado.error=(e&&e.message)||T('No se pudo compartir.','Sharing failed.');render('conecta-chat');}};
 }
 if(id==='conecta-config'){
  if(estado.sesion===undefined)window.OKConecta.session().then(s=>{
   estado.sesion=s;if(pantallaActual==='conecta-config')render('conecta-config');}).catch(()=>{});
  const act=document.querySelector('[data-cn-activar]');
  if(act)act.onclick=async()=>{
   const nombre=(document.getElementById('cn-nombre').value||'').trim();
   if(!nombre){estado.aviso=T('Escribe tu nombre para tu familia.','Write your name for your family.');render('conecta-config');return;}
   estado.nombre=nombre;estado.aviso=T('Activando…','Turning on…');render('conecta-config');
   try{
    localStorage.setItem('ok-conecta-name',nombre);
    localStorage.setItem('ok-conecta-pending-profile',
     JSON.stringify({displayName:nombre,space:espacio(),role:'familia'}));
    await window.OKConecta.ensureSession();
    await window.OKConecta.ensureProfile(nombre,espacio(),'familia');
    estado.sesion=await window.OKConecta.session();
    try{await canjearPendiente();}catch(e){}
    estado.contactos=null;estado.aviso='';
    if('Notification' in window&&Notification.permission==='granted')
     window.OKConecta.subscribePush().catch(()=>{});
    ir('conecta');
   }catch(e){estado.aviso=T('No se pudo activar. Revisa tu conexión e inténtalo otra vez.','It could not turn on. Check your connection and try again.')
     +((e&&e.message)?' ('+e.message+')':'');
    render('conecta-config');}};
  const inv=document.querySelector('[data-cn-invitar]');
  if(inv)inv.onclick=async()=>{
   estado.invitando=T('Preparando tu enlace…','Preparing your link…');render('conecta-config');
   try{
    const codigo=await window.OKConecta.createInvite('familia','confianza');
    const enlace=location.origin+location.pathname+'?conecta-invite='+encodeURIComponent(codigo);
    const texto=T('Te invito a OKAPIZO Conecta, mensajes con calma en familia: ','I invite you to OKAPIZO Conecta, calm family messages: ')+enlace;
    if(navigator.share){await navigator.share({text:texto});
     estado.invitando=T('Enlace compartido. Tu familia entra con un toque, sin códigos.','Link shared. Your family enters with one tap, no codes.');}
    else if(navigator.clipboard){await navigator.clipboard.writeText(texto);
     estado.invitando=T('Enlace copiado. Pégalo donde quieras, por ejemplo en WhatsApp.','Link copied. Paste it wherever you like, for example WhatsApp.');}
    else estado.invitando=enlace;
   }catch(e){estado.invitando=T('No se pudo preparar la invitación.','The invitation could not be prepared.');}
   render('conecta-config');};
  const avi=document.querySelector('[data-cn-avisos]');
  if(avi)avi.onclick=async()=>{
   /* Mismo ayudante que ingreso2: estado real, sin mandar a ajustes,
      reintento de un toque. Si Chrome ya bloqueo, lo dice tal cual. */
   if(window.OKAvisos){const r=await OKAvisos.pedir();estado.push=OKAvisos.mensaje(r);}
   else estado.push=T('No se pudieron activar los avisos aquí.','Notifications could not turn on here.');
   render('conecta-config');};
  const ins=document.querySelector('[data-cn-instalar]');
  if(ins)ins.onclick=async()=>{
   const m=document.getElementById('cn-instalar-msg');
   if(window.OKAvisos&&m)m.textContent=OKAvisos.mensajeInstalar(await OKAvisos.instalar());};
 }
}

window.OKConectaUI={html:html,enlazar:enlazar,_estado:estado};
})();
