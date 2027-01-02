'use strict';
/* OKAPIZO Conecta (parte 3) — pantalla en la raiz candidata. NO beta ni oficial,
   nada aprobado por Darwin/Mariangel todavia.
   Fijado por Darwin: solo mensajeria elegante, chat limpio con burbujas,
   1 chulito enviado / 2 leido, emoticones, compartir fotos/videos/archivos,
   sin llamadas, nunca pide clave al ingresar (la sesion se activa una sola
   vez con tu nombre y queda guardada en el telefono), menores solo
   con autorizacion de su familia (PIN de cuidador), aviso fuera de la app EN PRUEBA:
   no se promete hasta comprobarlo entre dos moviles reales. Contactos sin codigos que teclear: la
   invitacion viaja dentro de un enlace y se canjea sola.
   Backend: Supabase proyecto OKAPIZO ya existente (conecta-config.js, solo
   clave publishable publica protegida por RLS; sin secretos en el cliente).
   Honestidad: esto NO prueba el viaje entre dos moviles reales; falta la
   prueba Darwin + Mariangel en moviles reales antes de prometer nada. */
(function(){
const EMOTICONES=['😊','❤️','👍','🙏','🤗','👏','😢','😴','💙','∞'];
const estado={contactos:null,cargando:false,error:'',activo:null,mensajes:null,
  sesion:undefined,nombre:'',invitando:'',aviso:'',avisoTipo:'error',push:'',
  emojiAbierto:false,menuAbierto:false,enviando:false,activando:false,
  invitandoCurso:false,enlace:'',errorInvitacion:'',borrador:'',notaChat:'',
  opcionesAbiertas:false};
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
const invitacionPendiente=()=>{try{return localStorage.getItem('okapizo-conecta-invite')||'';}catch(e){return '';}};

/* Camino unico en 3 pasos: 1 tu nombre, 2 invitar, 3 hablar. Solo se
   muestra el paso en el que estas; al llegar a tus contactos la lista
   misma es el paso 3 y la guia desaparece para no saturar. */
function pasos(actual){
 const nombres=[T('Tu nombre','Your name'),T('Invitar','Invite'),T('Hablar','Talk')];
 return '<ol class="cn-pasos" aria-label="'+T('Conecta en tres pasos','Conecta in three steps')+'">'
  +nombres.map((n,i)=>{const num=i+1;
   const clase=num<actual?' hecho':(num===actual?' actual':'');
   return '<li class="cn-paso'+clase+'"'+(num===actual?' aria-current="step"':'')
    +'><span class="cn-paso-num">'+(num<actual?'✓':num)+'</span><span>'+n+'</span></li>';}).join('')
  +'</ol>';
}

/* Puerta unica de menores: vale igual en contactos, chat y configuracion,
   para que ningun camino directo se salte la autorizacion familiar.
   Devuelve null si puede pasar. */
function htmlPuerta(){
 if(edad==='ninos')
  return cabecera('Conecta','',true)+essHTML(true)
   +'<div class="cn-vacio"><p>'+T('Conecta es para Jóvenes con autorización de su familia, Adultos y Familia.','Conecta is for Teens with family permission, Adults and Family.')+'</p></div>'+pie();
 if(autorizado())return null;
 /* Si el cuidador acaba de poner su PIN y vuelve aqui, queda autorizado. */
 if(typeof esCuidador==='function'&&esCuidador()){
  try{localStorage.setItem('okapizo-conecta-autorizacion','1');}catch(e){}
  return null;
 }
 return cabecera('Conecta',T('Con autorización de tu familia','With your family permission'),true)+essHTML(true)
  +'<div class="cn-vacio"><div class="cn-logo">∞</div>'
  +'<p>'+T('Para usar Conecta, tu padre, madre o representante debe autorizarlo una vez. Después entras directo, sin clave.','To use Conecta, your parent or guardian must allow it once. After that you enter directly, with no key.')+'</p>'
  +'<button class="sos-accion principal" data-cn-autorizar>'+T('Autorización de mi familia','My family permission')+'</button></div>'+pie();
}
const puertaCerrada=()=>edad==='ninos'||!autorizado();
const htmlAviso=()=>estado.aviso
 ?'<p class="'+(estado.avisoTipo==='ok'?'cn-nota':'cn-error')+'" role="status">'+esc(estado.aviso)+'</p>':'';
const avisoInvitacion=conBoton=>estado.errorInvitacion
 ?'<p class="cn-error" role="status">'+esc(estado.errorInvitacion)+'</p>'
  +(conBoton?'<div class="cn-acciones"><button class="sos-accion" data-cn-reintentar>'
    +T('Intentar otra vez','Try again')+'</button></div>':''):'';

/* Paso 1: solo el nombre. Sin clave, sin codigo, sin mas botones. */
function formularioNombre(){
 const nombre=estado.nombre||nombreGuardado();
 return '<div class="cn-config">'
  +(invitacionPendiente()
    ?'<p class="cn-ok">'+T('Tu familia te invitó. Solo falta tu nombre.','Your family invited you. Only your name is missing.')+'</p>':'')
  +'<label for="cn-nombre">'+T('¿Cómo te llamas?','What is your name?')+'</label>'
  +'<input id="cn-nombre" type="text" maxlength="80" value="'+esc(nombre)
  +'" autocomplete="name" placeholder="'+T('Tu nombre','Your name')+'">'
  +'<button class="sos-accion principal" data-cn-activar'+(estado.activando?' disabled':'')+'>'
  +(estado.activando?T('Un momento…','One moment…'):T('Continuar','Continue'))+'</button>'
  +'<p class="sos-nota">'+T('Sin clave y sin código. Tu nombre queda guardado en este teléfono.','No key and no code. Your name stays saved on this phone.')+'</p>'
  +htmlAviso()+'</div>';
}

/* Paso 2: solo invitar. El enlace viaja solo; nadie teclea codigos. */
function bloqueInvitar(enTarjeta){
 const dentro='<p class="cn-invita-txt">'
  +T('Invita a tu familia con un enlace. Ellos solo escriben su nombre y ya pueden hablar contigo.','Invite your family with a link. They only write their name and then they can talk with you.')+'</p>'
  +'<button class="sos-accion principal" data-cn-invitar'+(estado.invitandoCurso?' disabled':'')+'>'
  +(estado.invitandoCurso?T('Preparando…','Preparing…'):T('Invitar a mi familia','Invite my family'))+'</button>'
  +(estado.invitando?'<p class="sos-nota" role="status">'+esc(estado.invitando)+'</p>':'')
  +(estado.enlace?'<label for="cn-enlace">'+T('Tu enlace de invitación','Your invitation link')+'</label>'
    +'<input id="cn-enlace" type="text" readonly value="'+esc(estado.enlace)+'">':'')
  +(enTarjeta&&(estado.invitando||estado.errorInvitacion)&&!estado.invitandoCurso
    ?'<button class="sos-accion" data-cn-reintentar>'
     +(estado.errorInvitacion?T('Intentar otra vez','Try again'):T('Ya aceptó: revisar','They accepted: check'))
     +'</button>':'');
 return enTarjeta?'<div class="cn-config">'+dentro+'</div>':dentro;
}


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
 const puerta=htmlPuerta();if(puerta)return puerta;
 let cuerpo;
 if(estado.sesion===undefined||estado.cargando)
  cuerpo='<div class="cn-vacio"><p>'+T('Abriendo Conecta…','Opening Conecta…')+'</p></div>';
 else if(estado.error)
  cuerpo='<div class="cn-vacio"><p>'+esc(estado.error)+'</p>'
   +'<button class="sos-accion principal" data-cn-reintentar>'+T('Intentar otra vez','Try again')+'</button></div>';
 else if(!estado.sesion||!nombreGuardado())
  cuerpo=pasos(1)+formularioNombre();
 else if(!estado.contactos||!estado.contactos.length)
  cuerpo=pasos(2)+avisoInvitacion()+bloqueInvitar(true);
 else
  cuerpo=avisoInvitacion(true)
   +'<div class="cn-lista">'+estado.contactos.map((c,i)=>
   '<button class="cn-contacto" data-cn-chat="'+i+'" aria-label="'+esc(c.name)+'">'
   +(c.photo?'<img class="cn-avatar" src="'+esc(c.photo)+'" alt="">'
     :'<span class="cn-avatar inicial">'+esc((c.name||'?').trim().charAt(0).toUpperCase())+'</span>')
   +'<span class="cn-contacto-txt"><b>'+esc(c.name)+'</b>'
   +'<small>'+(c.lastFrom==='me'?(c.lastStatus==='leido'?'✓✓ ':'✓ '):'')+esc(c.lastMessage||T('Toca para escribir','Tap to write'))+'</small></span>'
   +'<span class="cn-contacto-lado"><small>'+esc(c.lastAt||'')+'</small>'
   +(c.unread?'<span class="cn-badge">'+c.unread+'</span>':'')+'</span></button>').join('')+'</div>'
   +(estado.invitando?'<p class="sos-nota" role="status">'+esc(estado.invitando)+'</p>':'')
   +(estado.enlace?'<div class="cn-config cn-enlace-caja"><label for="cn-enlace">'+T('Tu enlace de invitación','Your invitation link')+'</label>'
     +'<input id="cn-enlace" type="text" readonly value="'+esc(estado.enlace)+'"></div>':'')
   +'<div class="cn-acciones"><button class="sos-accion" data-cn-invitar'+(estado.invitandoCurso?' disabled':'')+'>'
   +(estado.invitandoCurso?T('Preparando…','Preparing…'):T('Invitar a alguien más','Invite someone else'))+'</button>'
   +'<button class="sos-accion" data-ir="conecta-config" data-clip="conecta">⚙ '+T('Configuración','Settings')+'</button></div>';
 return cabecera('Conecta',T('Mensajes con tu familia','Messages with your family'),true)+essHTML(true)
  +cuerpo+pie();
}

function htmlChat(){
 const puerta=htmlPuerta();if(puerta)return puerta;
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
  +(estado.notaChat?'<p class="cn-nota" role="status">'+esc(estado.notaChat)+'</p>':'')
  +(estado.error?'<p class="cn-error" role="status">'+esc(estado.error)+'</p>':'')
  +(estado.emojiAbierto?'<div class="cn-emojis">'+EMOTICONES.map(e=>
     '<button data-cn-emoji="'+e+'" aria-label="'+e+'">'+e+'</button>').join('')+'</div>':'')
  +'<div class="cn-composer">'
  +'<button class="cn-icono" data-cn-emojis aria-label="'+T('Emoticones','Emoticons')+'">😊</button>'
  +'<label class="cn-icono" aria-label="'+T('Compartir foto, vídeo o archivo','Share a photo, video or file')+'">📎'
  +'<input type="file" id="cn-adjunto" accept="image/*,video/*,.pdf,.txt,.doc,.docx,.odt,.rtf" hidden></label>'
  +'<button class="cn-icono" data-cn-menu aria-label="'+T('Más opciones','More options')+'">⋯</button>'
  +'<textarea id="cn-texto" rows="1" maxlength="1000" placeholder="'+T('Escribe…','Write…')+'" aria-label="'+T('Escribe un mensaje','Write a message')+'">'+esc(estado.borrador)+'</textarea>'
  +'<button class="cn-enviar" data-cn-enviar'+(estado.enviando?' disabled':'')+' aria-label="'+T('Enviar','Send')+'">➤</button></div>'
  +pie();
}

function htmlConfig(){
 const puerta=htmlPuerta();if(puerta)return puerta;
 const volver='<button class="sos-accion" data-ir="conecta" data-clip="conecta">'+T('Volver a Conecta','Back to Conecta')+'</button>';
 if(estado.sesion===undefined)
  return cabecera(T('Configuración','Settings'),'Conecta',true)+essHTML(true)
   +'<div class="cn-vacio"><p>'+T('Abriendo Conecta…','Opening Conecta…')+'</p></div>'+pie();
 if(!estado.sesion||!nombreGuardado())
  return cabecera(T('Configuración','Settings'),'Conecta',true)+essHTML(true)
   +pasos(1)+formularioNombre()
   +'<div class="cn-acciones">'+volver+'</div>'+pie();
 const nombre=estado.nombre||nombreGuardado();
 /* Ya dentro: nombre, invitar y, recogido en Opciones, lo demas.
    Avisos e instalacion no compiten con el camino principal. */
 return cabecera(T('Configuración','Settings'),'Conecta',true)+essHTML(true)
  +'<div class="cn-config">'
  +'<label for="cn-nombre">'+T('Tu nombre para tu familia','Your name for your family')+'</label>'
  +'<input id="cn-nombre" type="text" maxlength="80" value="'+esc(nombre)+'" autocomplete="name">'
  +'<button class="sos-accion" data-cn-guardar'+(estado.activando?' disabled':'')+'>'
  +(estado.activando?T('Un momento…','One moment…'):T('Guardar mi nombre','Save my name'))+'</button>'
  +htmlAviso()
  +bloqueInvitar(false)
  +'<details class="cn-opciones"'+(estado.opcionesAbiertas?' open':'')+'>'
  +'<summary>'+T('Opciones','Options')+'</summary>'
  +'<p class="sos-nota">'+T('Avisos fuera de la app: todavía estamos comprobando que lleguen entre dos móviles. Aún no lo damos por seguro; dentro de Conecta puedes revisar tus mensajes cuando quieras.','Notifications outside the app: we are still checking that they arrive between two phones. We do not promise them yet; inside Conecta you can check your messages whenever you like.')+'</p>'
  +'<button class="sos-accion" data-cn-avisos>'+T('Permitir avisos','Allow notifications')+'</button>'
  +(estado.push?'<p class="sos-nota" role="status">'+esc(estado.push)+'</p>':'')
  +'<button class="sos-accion" data-cn-instalar>'+T('Instalar OKAPIZO en tu teléfono','Install OKAPIZO on your phone')+'</button>'
  +'<p class="sos-nota" id="cn-instalar-msg" role="status">'
  +esc(window.OKAvisos?OKAvisos.mensajeInstalar(OKAvisos.instalada()?'instalada':(window.__okInstalar?'lista':'sin-prompt')):'')+'</p>'
  +'</details>'
  +volver
  +'</div>'+pie();
}

function html(id){
 if(id==='conecta-chat')return htmlChat();
 if(id==='conecta-config')return htmlConfig();
 return htmlContactos();
}

async function canjearPendiente(){
 const inv=invitacionPendiente();
 if(!inv||!window.OKConecta)return false;
 await window.OKConecta.ensureProfile(nombreGuardado(),espacio(),'familia');
 await window.OKConecta.redeemInvite(inv,'familia','confianza');
 try{localStorage.removeItem('okapizo-conecta-invite');}catch(e){}
 return true;
}

/* Si el enlace no se pudo usar se dice en humano y una sola vez en
   pantalla; nunca se traga el fallo en silencio ni se ensena el error
   tecnico del servidor. */
async function intentarCanjear(){
 if(!invitacionPendiente())return true;
 try{await canjearPendiente();estado.errorInvitacion='';return true;}
 catch(e){
  estado.errorInvitacion=T('No pudimos usar ese enlace de invitación. Puede haber caducado o falló la conexión: revisa tu conexión o pide a tu familia que te mande uno nuevo.','We could not use that invitation link. It may have expired or the connection failed: check your connection or ask your family to send a new one.');
  return false;
 }
}

function capturarNombre(){
 const campo=document.getElementById('cn-nombre');
 if(campo)estado.nombre=campo.value;
}

/* Paso 1 hecho: guarda el nombre, activa la sesion sin clave y sigue
   solo al paso siguiente (invitar, o hablar si venia invitado). */
async function activarNombre(quedarse){
 if(estado.activando)return;
 const pantalla=pantallaActual;
 capturarNombre();
 const nombre=(estado.nombre||'').trim();
 if(!nombre){
  estado.aviso=T('Escribe tu nombre para continuar.','Write your name to continue.');
  estado.avisoTipo='error';
  if(pantallaActual===pantalla)render(pantalla);
  return;
 }
 estado.nombre=nombre;estado.aviso='';estado.activando=true;
 if(pantallaActual===pantalla)render(pantalla);
 try{
  try{
   localStorage.setItem('ok-conecta-name',nombre);
   localStorage.setItem('ok-conecta-pending-profile',
    JSON.stringify({displayName:nombre,space:espacio(),role:'familia'}));
  }catch(e){}
  await window.OKConecta.ensureSession();
  await window.OKConecta.ensureProfile(nombre,espacio(),'familia');
  estado.sesion=await window.OKConecta.session();
  await intentarCanjear();
  estado.contactos=null;estado.activando=false;
  if(pantallaActual!==pantalla)return;
  if(quedarse){
   estado.aviso=T('✓ Nombre guardado.','✓ Name saved.');estado.avisoTipo='ok';
   render('conecta-config');
  }else ir('conecta');
 }catch(e){
  estado.activando=false;
  estado.aviso=T('No pudimos guardar tu nombre. Revisa tu conexión e inténtalo otra vez.','We could not save your name. Check your connection and try again.');
  estado.avisoTipo='error';
  if(pantallaActual===pantalla)render(pantalla);
 }
}

/* Paso 2 hecho: comparte el enlace; si el telefono no deja compartir
   ni copiar, el enlace queda a la vista para copiarlo a mano. Cancelar
   el compartir no es un error y se dice asi. */
async function invitarFamilia(){
 if(estado.invitandoCurso)return;
 capturarNombre();
 const pantalla=pantallaActual;
 estado.invitandoCurso=true;estado.invitando='';estado.enlace='';
 if(pantallaActual===pantalla)render(pantalla);
 let enlace='';
 try{
  const codigo=await window.OKConecta.createInvite('familia','confianza');
  enlace=location.origin+location.pathname+'?conecta-invite='+encodeURIComponent(codigo);
  const texto=T('Te invito a hablar conmigo en OKAPIZO Conecta: ','I invite you to talk with me on OKAPIZO Conecta: ')+enlace;
  if(navigator.share){
   await navigator.share({text:texto});
   estado.invitando=T('Invitación compartida. Cuando tu familia abra el enlace y escriba su nombre, aparecerá aquí para hablar.','Invitation shared. When your family opens the link and writes their name, they will appear here to talk.');
  }else if(navigator.clipboard&&navigator.clipboard.writeText){
   await navigator.clipboard.writeText(texto);
   estado.invitando=T('Enlace copiado. Pégalo donde quieras, por ejemplo en WhatsApp. Cuando tu familia lo abra y escriba su nombre, aparecerá aquí para hablar.','Link copied. Paste it wherever you like, for example WhatsApp. When your family opens it and writes their name, they will appear here to talk.');
  }else{
   estado.enlace=enlace;
   estado.invitando=T('Copia este enlace y mándalo a tu familia.','Copy this link and send it to your family.');
  }
 }catch(e){
  if(e&&e.name==='AbortError')
   estado.invitando=T('No se compartió. Puedes invitar cuando quieras.','Nothing was shared. You can invite whenever you like.');
  else if(enlace){
   estado.enlace=enlace;
   estado.invitando=T('No pudimos compartirlo solo. Copia este enlace y mándalo a tu familia.','We could not share it for you. Copy this link and send it to your family.');
  }else
   estado.invitando=T('No pudimos preparar la invitación. Revisa tu conexión e inténtalo otra vez.','We could not prepare the invitation. Check your connection and try again.');
 }
 estado.invitandoCurso=false;
 if(pantallaActual===pantalla)render(pantalla);
}

async function cargarContactos(){
 const t=++tokenVista;estado.cargando=true;estado.error='';
 try{
  estado.sesion=await window.OKConecta.session();
  /* Sesion sin clave al ingresar: si ya hay nombre guardado y la sesion
     se perdio, se recrea sola una vez. Sin nombre no se crea nada:
     la pantalla pide solo el nombre (paso 1), tambien si viene de una
     invitacion, sin mandar a Configuracion. */
  if(!estado.sesion&&nombreGuardado()){
   try{estado.sesion=await window.OKConecta.ensureSession();}catch(e){}
  }
  if(estado.sesion&&nombreGuardado()){
   try{await window.OKConecta.ensureProfile(nombreGuardado(),espacio(),'familia');}catch(e){}
   await intentarCanjear();
   estado.contactos=await window.OKConecta.listContacts();
   /* Estudio miles: una rafaga de mensajes = una sola recarga, no una por mensaje. */
   window.OKConecta.subscribeInbox(()=>{if(pantallaActual!=='conecta')return;clearTimeout(window.__okInboxTimer);window.__okInboxTimer=setTimeout(()=>{if(pantallaActual==='conecta')cargarContactos().then(()=>{if(pantallaActual==='conecta')render('conecta');});},400);});
   /* Aviso fuera, en prueba: si ya dio permiso y hay sesion, suscribir
      sin molestar y sin prometer que llegue. */
   if('Notification' in window&&Notification.permission==='granted')
    window.OKConecta.subscribePush().catch(()=>{});
  }
 }catch(e){
  estado.error=T('No pudimos abrir Conecta. Revisa tu conexión y toca «Intentar otra vez».','We could not open Conecta. Check your connection and tap “Try again”.');
 }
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
 const btn=document.querySelector('[data-cn-enviar]');if(btn)btn.disabled=true;
 try{await window.OKConecta.sendMessage(c.conversationIds||c.conversationId,limpio);
  estado.error='';
  const er=document.querySelector('.cn-error');if(er)er.textContent='';
  await cargarMensajes();}
 catch(e){
  /* No viajó: fuera el chulito optimista y el texto vuelve a la caja. */
  if(estado.mensajes&&estado.mensajes.length
   &&estado.mensajes[estado.mensajes.length-1].msg===limpio
   &&estado.mensajes[estado.mensajes.length-1].from==='me')
   estado.mensajes=estado.mensajes.slice(0,-1);
  if(!estado.borrador)estado.borrador=limpio;
  estado.error=T('No se pudo enviar. Tu mensaje no viajó; quedó en la caja para intentarlo otra vez.','It could not be sent. Your message did not travel; it stayed in the box so you can try again.');
  if(pantallaActual==='conecta-chat')render('conecta-chat');
 }
 estado.enviando=false;
 const btn2=document.querySelector('[data-cn-enviar]');if(btn2)btn2.disabled=false;
}

function enlazar(id){
 if(!window.OKConecta)return;
 if(id!=='conecta-chat'&&window.OKConecta.unsubscribe)window.OKConecta.unsubscribe();
 const aut=document.querySelector('[data-cn-autorizar]');
 if(aut)aut.onclick=()=>{
  if(typeof esCuidador==='function'&&esCuidador()){
   try{localStorage.setItem('okapizo-conecta-autorizacion','1');}catch(e){}
   render(pantallaActual);
  }else pedirCuidador(pantallaActual);
 };
 if(puertaCerrada())return;
 /* Botones del camino unico, valgan en Conecta o en Configuracion. */
 const act=document.querySelector('[data-cn-activar]');
 if(act)act.onclick=()=>activarNombre(false);
 const gua=document.querySelector('[data-cn-guardar]');
 if(gua)gua.onclick=()=>activarNombre(true);
 const campoNombre=document.getElementById('cn-nombre');
 if(campoNombre)campoNombre.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();activarNombre(!!gua);}
 };
 const inv=document.querySelector('[data-cn-invitar]');
 if(inv)inv.onclick=invitarFamilia;
 const rei=document.querySelector('[data-cn-reintentar]');
 if(rei)rei.onclick=()=>{estado.contactos=null;cargarContactos();render('conecta');};
 const enl=document.getElementById('cn-enlace');
 if(enl)enl.onclick=()=>enl.select();
 if(id==='conecta'){
  document.querySelectorAll('[data-cn-chat]').forEach(b=>b.onclick=()=>{
   estado.activo=estado.contactos[+b.dataset.cnChat];estado.mensajes=null;
   estado.error='';estado.notaChat='';estado.borrador='';
   estado.emojiAbierto=false;estado.menuAbierto=false;
   ir('conecta-chat');sonar('conecta',false);});
  if(estado.sesion===undefined)cargarContactos();
  else if(estado.sesion&&nombreGuardado()&&!estado.contactos&&!estado.cargando)cargarContactos();
 }
 if(id==='conecta-chat'){
  cargarMensajes();
  const c=estado.activo;
  if(c)window.OKConecta.subscribeMessages(c.conversationIds||c.conversationId,
   ()=>{if(pantallaActual==='conecta-chat')cargarMensajes();});
  const caja=document.getElementById('cn-chat');if(caja)caja.scrollTop=caja.scrollHeight;
  const enviarBtn=document.querySelector('[data-cn-enviar]');
  const texto=document.getElementById('cn-texto');
  const guardarBorrador=()=>{if(texto)estado.borrador=texto.value;};
  if(texto)texto.oninput=guardarBorrador;
  const mandar=()=>{const v=texto.value;texto.value='';estado.borrador='';enviar(v);};
  if(enviarBtn)enviarBtn.onclick=mandar;
  if(texto)texto.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();mandar();}};
  /* Un solo panel abierto cada vez: emoticones o menu, nunca los dos
     sobre la conversacion, y sin perder lo que se estaba escribiendo. */
  const em=document.querySelector('[data-cn-emojis]');
  if(em)em.onclick=()=>{guardarBorrador();estado.emojiAbierto=!estado.emojiAbierto;estado.menuAbierto=false;render('conecta-chat');};
  document.querySelectorAll('[data-cn-emoji]').forEach(b=>b.onclick=()=>{
   guardarBorrador();estado.emojiAbierto=false;render('conecta-chat');enviar(b.dataset.cnEmoji);});
  const menu=document.querySelector('[data-cn-menu]');
  if(menu)menu.onclick=()=>{guardarBorrador();estado.menuAbierto=!estado.menuAbierto;estado.emojiAbierto=false;render('conecta-chat');};
  const bloq=document.querySelector('[data-cn-bloquear]');
  if(bloq)bloq.onclick=async()=>{
   if(!confirm(T('¿Bloquear a esta persona? No podrá escribirte.','Block this person? They will not be able to write to you.')))return;
   try{await window.OKConecta.blockUser(c.remoteId);estado.contactos=null;estado.sesion=undefined;ir('conecta');}
   catch(e){guardarBorrador();estado.menuAbierto=false;
    estado.error=T('No se pudo bloquear. Inténtalo otra vez.','Blocking did not work. Try again.');render('conecta-chat');}};
  const den=document.querySelector('[data-cn-denunciar]');
  if(den)den.onclick=async()=>{
   guardarBorrador();
   try{await window.OKConecta.reportUser(c.remoteId,c.conversationId,'Denuncia desde Conecta');
    estado.menuAbierto=false;estado.error='';
    estado.notaChat=T('Denuncia enviada. Gracias por cuidar la familia OKAPIZO.','Report sent. Thank you for caring for the OKAPIZO family.');render('conecta-chat');}
   catch(e){estado.menuAbierto=false;
    estado.error=T('No se pudo enviar la denuncia. Inténtalo otra vez.','The report could not be sent. Try again.');render('conecta-chat');}};
  const adj=document.getElementById('cn-adjunto');
  if(adj)adj.onchange=async()=>{
   const f=adj.files&&adj.files[0];if(!f)return;
   guardarBorrador();
   const esDoc=/\.(pdf|txt|doc|docx|odt|rtf)$/i.test(f.name);
   const esMedia=/^(image|video)\//.test(f.type||'');
   if(!esDoc&&!esMedia){
    estado.error=T('Ese archivo no se puede compartir aquí. Elige una foto, un vídeo o un documento.','That file cannot be shared here. Choose a photo, a video or a document.');
    render('conecta-chat');return;
   }
   if(f.size>10*1024*1024){
    estado.error=T('Ese archivo es muy grande. Elige uno de menos de 10 MB.','That file is too big. Choose one under 10 MB.');
    render('conecta-chat');return;
   }
   estado.error='';estado.notaChat=T('Compartiendo…','Sharing…');render('conecta-chat');
   try{await window.OKConecta.sendAttachment(c.conversationIds||c.conversationId,f);
    estado.notaChat='';await cargarMensajes();
    if(pantallaActual==='conecta-chat')render('conecta-chat');}
   catch(e){estado.notaChat='';
    estado.error=T('No se pudo compartir. Revisa tu conexión e inténtalo otra vez.','Sharing did not work. Check your connection and try again.');
    if(pantallaActual==='conecta-chat')render('conecta-chat');}};
 }
 if(id==='conecta-config'){
  if(estado.sesion===undefined)window.OKConecta.session().then(s=>{
   estado.sesion=s;if(pantallaActual==='conecta-config')render('conecta-config');
  }).catch(()=>{
   estado.sesion=null;if(pantallaActual==='conecta-config')render('conecta-config');
  });
  const opciones=document.querySelector('.cn-opciones');
  if(opciones)opciones.ontoggle=()=>{estado.opcionesAbiertas=opciones.open;};
  const avi=document.querySelector('[data-cn-avisos]');
  if(avi)avi.onclick=async()=>{
   capturarNombre();
   /* Permiso dado no es aviso probado: no se promete la llegada fuera
      de la app hasta verla entre dos moviles reales. */
   if(window.OKAvisos){
    const r=await OKAvisos.pedir();
    estado.push=r==='granted'
     ?T('✓ Permiso dado en este teléfono. Todavía estamos comprobando que el aviso llegue fuera de la app; aún no lo damos por seguro.','✓ Permission given on this phone. We are still checking that the notification arrives outside the app; we do not promise it yet.')
     :OKAvisos.mensaje(r);
   }else estado.push=T('No se pudieron activar los avisos aquí. Puedes seguir usando Conecta igual.','Notifications could not turn on here. You can keep using Conecta anyway.');
   render('conecta-config');};
  const ins=document.querySelector('[data-cn-instalar]');
  if(ins)ins.onclick=async()=>{
   const m=document.getElementById('cn-instalar-msg');
   if(window.OKAvisos&&m)m.textContent=OKAvisos.mensajeInstalar(await OKAvisos.instalar());};
 }
}

window.OKConectaUI={html:html,enlazar:enlazar,_estado:estado};
})();
