'use strict';
/* OKAPIZO tanda 4 (personalización protegida, perfil y recetas) sobre tanda 3 — base común y navegación real sobre el mapa aprobado.
   Garantía Darwin 2026-12-31 18:09 CET: el borrador aprobado se respeta tal
   cual; la funcionalidad se acopla al borrador, no al revés. */
const $=s=>document.querySelector(s);
let lang=localStorage.getItem('okapizo-lang')||'es';
let voz=localStorage.getItem('okapizo-voz')||'mujer';
let edad=localStorage.getItem('okapizo-edad')||'';
let silenciado=false, audio=null;
const pila=[];
const T=(es,en)=>lang==='es'?es:en;

/* Clips enlazados (voces cálidas nº1): 191 + 88 de tanda 3 (46 paso-*,
   escuchar/paraque de pasos y juego, paraque de ingreso/SOS y
   jovenes-esencial), cuyos archivos x4 crea el productor de audio.
   Corrector final tanda 3: +48 claves nav-* de navegación (toda cartilla
   con bocina dice su nombre/frase corta; guiones en
   ../CLAVES-NAVEGACION-TANDA3.md, pendientes de grabar x4: hasta entonces
   su petición da 404 y se oye el aviso ♪ mínimo, nunca robot). El resto
   de cartillas reutiliza clips existentes que encajan (sos-ayuda,
   sos-llamar, plan-crisis, calma-respira, como-calma, comer-poquito,
   paso-cena-tranquila, esp-to, esp-logopedia, mirate-cuerpo,
   mivoz-personas-familia, mivoz-necesidades-auriculares y jovenes-* en
   Jóvenes). Nunca escuchar-* en una cartilla: eso explica la pantalla. */
const CLIPS=new Set(['avance-celebrar','avance-costo','avance-logre','avance-manana','calma-10min','calma-1min','calma-5min','calma-blanco','calma-marron','calma-respira','calma-rosa','comer-agua','comer-bien','comer-gracias','comer-nomas','comer-parar','comer-poquito','como-bien','como-calma','como-cansado','como-nervioso','compania-abrazo','compania-cuento','compania-gracias','compania-quedate','cuerpo-bano','cuerpo-calor','cuerpo-duele','cuerpo-frio','entrar','escuchar-ahora','escuchar-avance','escuchar-calma','escuchar-comer','escuchar-comoestoy','escuchar-compania','escuchar-comunicarme','escuchar-emociones','escuchar-encasa','escuchar-esencial','escuchar-especialistas','escuchar-fono','escuchar-frases','escuchar-juego:0','escuchar-juego:1','escuchar-jugar','escuchar-lugares','escuchar-manos','escuchar-meduele','escuchar-micuerpo','escuchar-midia','escuchar-mirate','escuchar-misemana','escuchar-mivoz','escuchar-necesidades','escuchar-pasaporte','escuchar-pasos:auriculares','escuchar-pasos:bano','escuchar-pasos:botella','escuchar-pasos:botones','escuchar-pasos:cena','escuchar-pasos:cocina','escuchar-pasos:cojin','escuchar-pasos:comida','escuchar-pasos:desayuno','escuchar-pasos:manana','escuchar-pasos:merienda','escuchar-pasos:mochila','escuchar-pasos:noche','escuchar-pasos:pared','escuchar-pasos:probar','escuchar-pasos:rincon','escuchar-pedir','escuchar-perfil','escuchar-personas','escuchar-plan','escuchar-principal','escuchar-recetas','escuchar-rutinas','escuchar-sensorial','escuchar-sos','escuchar-tarjeta','escuchar-to','esp-logopedia','esp-medico','esp-psicologia','esp-to','fono-conversar','fono-dia','fono-pausa','fono-repite','frase-dia','frases-ayuda','frases-descanso','frases-noentiendo','frases-repetir','ingreso-adultos','ingreso-escuchar','ingreso-familias','ingreso-jovenes','ingreso-ninos','inicio-escuchar','jovenes-calma','jovenes-comunicarme','jovenes-encasa','jovenes-escuchar','jovenes-esencial','jovenes-frase','jovenes-jugar','jovenes-meduele','jovenes-misemana','jovenes-mivoz','jovenes-sos','meduele-barriga','meduele-brazo','meduele-brazo2','meduele-cabeza','meduele-pecho','meduele-pierna','meduele-pierna2','mirate-ayuda','mirate-comunico','mirate-cuerpo','mirate-paso','mivoz-ayuda','mivoz-cat-emociones','mivoz-cat-lugares','mivoz-cat-necesidades','mivoz-cat-personas','mivoz-emociones-calmado','mivoz-emociones-enfadado','mivoz-emociones-feliz','mivoz-emociones-triste','mivoz-escuchar','mivoz-lugares-bano','mivoz-lugares-casa','mivoz-lugares-colegio','mivoz-lugares-parque','mivoz-necesidades-agua','mivoz-necesidades-auriculares','mivoz-necesidades-comida','mivoz-necesidades-descanso','mivoz-no','mivoz-personas-amigo','mivoz-personas-familia','mivoz-personas-medico','mivoz-personas-profesor','mivoz-si','nav-abrir-botella','nav-ahora-luego-despues','nav-apretar-cojin','nav-bano','nav-botones','nav-botones-cremallera','nav-cocina-sencilla','nav-comer-calma','nav-comida-familia','nav-como-estoy','nav-compania','nav-desayuno-tranquilo','nav-emergencias','nav-empujar-pared','nav-en-casa','nav-esencial','nav-especialistas','nav-estoy-aqui','nav-frases-rapidas','nav-juego-bloques-colores','nav-juego-bloques-infinito','nav-juego-cartas','nav-juego-culebrita','nav-juego-domino','nav-juego-hablar-socializar','nav-juego-huevos-sorpresa','nav-juego-papa-divertida','nav-jugar','nav-manana','nav-me-duele','nav-merienda-suave','nav-mi-avance','nav-mi-dia','nav-mi-mochila','nav-mi-pasaporte','nav-mi-semana','nav-mi-tarjeta','nav-mi-voz','nav-mirate','nav-mis-manos','nav-noche','nav-pedir-elegir','nav-perfil-sensorial','nav-recetas','nav-rincon-tranquilo','nav-rutinas','nav-sensorial','nav-sos','paraque-ahora','paraque-avance','paraque-calma','paraque-comer','paraque-comoestoy','paraque-compania','paraque-comunicarme','paraque-emociones','paraque-encasa','paraque-esencial','paraque-especialistas','paraque-fono','paraque-frases','paraque-ingreso','paraque-juego:0','paraque-juego:1','paraque-jugar','paraque-lugares','paraque-manos','paraque-meduele','paraque-micuerpo','paraque-midia','paraque-mirate','paraque-misemana','paraque-mivoz','paraque-necesidades','paraque-pasaporte','paraque-pasos:auriculares','paraque-pasos:bano','paraque-pasos:botella','paraque-pasos:botones','paraque-pasos:cena','paraque-pasos:cocina','paraque-pasos:cojin','paraque-pasos:comida','paraque-pasos:desayuno','paraque-pasos:manana','paraque-pasos:merienda','paraque-pasos:mochila','paraque-pasos:noche','paraque-pasos:pared','paraque-pasos:probar','paraque-pasos:rincon','paraque-pedir','paraque-perfil','paraque-personas','paraque-plan','paraque-principal','paraque-rutinas','paraque-sensorial','paraque-sos','paraque-sosayuda','paraque-sosemergencias','paraque-sosestoy','paraque-sosguardar','paraque-tarjeta','paraque-to','pasaporte-ayuda','pasaporte-calma','pasaporte-gusta','pasaporte-molesta','paso-a-descansar','paso-a-dormir','paso-abro-la-mochila','paso-ahora','paso-botella-cerrada','paso-busco-mi-cojín','paso-busco-mis-auriculares','paso-cena-tranquila','paso-cocino-con-calma','paso-comemos-con-calma','paso-como-despacio','paso-desayuno','paso-después','paso-elijo-mi-merienda','paso-empujo-fuerte','paso-está-bien','paso-estoy-en-calma','paso-gira-la-tapa-despacio','paso-gracias','paso-guardo-mis-cosas','paso-la-cierro','paso-lo-aprieto','paso-lo-hice','paso-lo-hice-a-beber','paso-lo-paso-despacio','paso-luego','paso-manos-en-la-pared','paso-me-cepillo-los-dientes','paso-me-despierto','paso-me-lavo','paso-me-los-pongo','paso-me-pongo-el-pijama','paso-me-siento','paso-me-visto','paso-mira','paso-miro-el-botón','paso-miro-la-comida','paso-nos-sentamos-juntos','paso-preparo-el-desayuno','paso-preparo-todo','paso-pruebo-poquito','paso-suelto-despacio','paso-suelto-y-respiro','paso-toca-y-juega','paso-voy-a-mi-rincón','paso-ya-estoy-mejor','pedir-esto','pedir-gracias','pedir-no','perfil-ayuda','perfil-calma','perfil-consejo','perfil-molesta','plan-calma','plan-crisis','plan-espacio','plan-llama','plan-suave','semana-hoy','semana-meta','sos-ayuda','sos-llamar','tarjeta-calma','tarjeta-familia','tarjeta-soy','tarjeta-suave','terminos-escuchar','voz-hombre','voz-mujer','propia-no-quiero','propia-para','propia-ruido','propia-quiero-salir','propia-quiero-solo','propia-espacio','propia-no-me-toques','propia-ayuda-con-esto','persona-mama','persona-papa','persona-confianza','persona-esta','esp-esta','perfilopt-gente','perfilopt-luces','perfilopt-esperar','perfilopt-cambios','perfilopt-avisar','perfilopt-tiempo','perfilopt-no-forzar','perfilopt-preguntame','perfilopt-musica','receta-lava-manos','receta-elige-desayuno','receta-sirve-poquito','receta-a-tu-ritmo','receta-bebe-agua','escuchar-propia','paraque-propia','escuchar-meta','paraque-meta','escuchar-hoy','paraque-hoy','escuchar-cuidador','paraque-cuidador','escuchar-editar','paraque-editar','nav-mi-voz-propia','perfil-sentido-vista','paraque-sentido-vista','perfil-sentido-oido','paraque-sentido-oido','perfil-sentido-tacto','paraque-sentido-tacto','perfil-sentido-olfato','paraque-sentido-olfato','perfil-sentido-gusto','paraque-sentido-gusto','perfil-sentido-movimiento','paraque-sentido-movimiento','perfil-sentido-propiocepcion','paraque-sentido-propiocepcion','perfil-sentido-interocepcion','paraque-sentido-interocepcion','perfil-opcion-bien','perfil-opcion-me-abruma','perfil-opcion-busco-mas','receta-alimentos-seguros','paraque-recetas-elite','paraque-receta:desayuno','paraque-receta:comida','paraque-receta:merienda','paraque-receta:cena','ingreso2-como-entrar','ingreso3-tu-voz-espacio','cuidador-intro','cuidador-respiro-60','cuidador-pausa-segura','cuidador-pedir-relevo','cuidador-cuando-colapsa','bienvenida-corregida','terminos-actualizado','privacidad-actualizada','conecta','calma-voz-familia']); /* auditoria audios v17: archivo x4 existente, faltaba en CLIPS y caia a silencio */
const faltantes=new Set();
/* Bloque F v4: clips paraque-* del modulo de utilidad (guiones en utilidad.js). */
if(window.OKUtilidad)OKUtilidad.clips.forEach(c=>CLIPS.add(c));
/* Bloque E v4: clips especificos de especialistas/En casa (voces aprobadas). */
if(window.OKEspecialistas)OKEspecialistas.CLIPS.forEach(c=>CLIPS.add(c));
function nota(){const n=$('#nota');n.classList.add('ver');setTimeout(()=>n.classList.remove('ver'),900);}
function sonar(clip,esencial){
  /* Solo se detiene Respira si este clip va a sonar de verdad: tocar una
     cartilla silenciada no debe matar Calma (corrector final D). */
  if(!clip||!CLIPS.has(clip)){if(clip)faltantes.add(clip);nota();return false;}
  if(silenciado&&!esencial){nota();return false;}
  detenerRespira();
  if(audio){audio.pause();}
  const suf=lang==='es'?('-es-'+voz):('-en-'+(voz==='mujer'?'woman':'man'));
  audio=new Audio('audio/'+clip+suf+'.mp3');
  audio.play().catch(()=>nota());
  return true;
}
function parar(){if(audio){audio.pause();audio.currentTime=0;}}
/* Guion de «¿Para qué sirve?»: el texto de Leer es el guion exacto del
   clip paraque-*. Si el clip aún no está grabado (no consta en CLIPS o el
   archivo da error), silencio amable: queda el texto en pantalla, sin
   voz robot y sin aviso ♪. El clip que falta queda registrado en
   faltantes / window.__okapizoClipsFaltantes para el productor de audio. */
function sonarGuion(clip,esencial){
  if(!clip||!CLIPS.has(clip)){if(clip)faltantes.add(clip);return false;}
  if(silenciado&&!esencial)return false;
  detenerRespira();parar();
  const a=new Audio('audio/'+clip+sufijoVoz()+'.mp3');audio=a;
  a.onerror=()=>{faltantes.add(clip);};
  a.play().catch(()=>{/* rechazo de reproduccion (permiso): no es clip faltante; el 404 llega por onerror */});
  return true;
}
window.__okapizoClipsFaltantes=faltantes;
function sufijoVoz(){return lang==='es'?('-es-'+voz):('-en-'+(voz==='mujer'?'woman':'man'));}
/* Clip esencial directo (SOS/Calma jamás silenciados): si el archivo aún no
   consta, cae al clip de reserva existente. Nunca robot. */
function sonarEsencial(clip,reserva){
  detenerRespira();parar();
  const a=new Audio('audio/'+clip+sufijoVoz()+'.mp3');audio=a;
  a.onerror=()=>{if(reserva)sonar(reserva,true);};
  a.play().catch(()=>{if(reserva)sonar(reserva,true);});
}

/* ===== Respira conmigo (tanda 3) =====
   Apertura + ciclo en bucle limpio + cierre exacto, programados por el
   temporizador 1/5/10 de Calma. Clips respira-*.mp3 en la voz elegida al
   ingresar (mujer/hombre, ES/EN). Respiración audible suave mezclada bajo
   Inhala/Exhala. Silenciar lo detiene al instante; tocar Respira en
   silencio lo hace sonar solo a él, sin des-silenciar el resto.
   Nombre pronunciado: no
   consta nombre editado en la base; queda para tanda 4, sin inventarlo. */
const respira={activo:false,min:1,audio:null,timer:null,token:0};
function clipRespira(pieza){
  const g=edad||'adultos';
  if(pieza==='solo')return 'audio/respira-ciclo-solo-'+(g==='ninos'?'ninos':'general')+'.mp3';
  return 'audio/respira-'+g+'-'+pieza+sufijoVoz()+'.mp3';
}
function duracionClip(url,defecto){
  return new Promise(res=>{
    const a=new Audio();a.preload='metadata';
    const fin=v=>{a.removeAttribute('src');res(v);};
    a.onloadedmetadata=()=>fin(isFinite(a.duration)&&a.duration>0?a.duration:defecto);
    a.onerror=()=>fin(defecto);
    setTimeout(()=>fin(defecto),4000);
    a.src=url;
  });
}
function planRespira(min,d){
  const total=min*60;
  let resto=total-d.apertura-d.cierre;
  const seq=[];
  if(min===1){
    const n=Math.max(0,Math.floor(resto/d.ciclo));resto-=n*d.ciclo;
    for(let i=0;i<n;i++)seq.push('ciclo');
    if(resto>=d.compania1){seq.splice(Math.ceil(n/2),0,'compania1');resto-=d.compania1;}
  }else{
    const n=Math.max(0,Math.floor(resto/d.ciclo));resto-=n*d.ciclo;
    for(let i=0;i<n;i++){
      const guia=i<3||i>=n-2||(i-3)%5===4;
      seq.push(guia?'ciclo':'solo');
    }
    if(resto>=d.compania1){seq.splice(Math.floor(seq.length/3),0,'compania1');resto-=d.compania1;}
    if(resto>=d.compania2){seq.splice(Math.floor(seq.length*2/3),0,'compania2');resto-=d.compania2;}
  }
  const piezas=['apertura',...seq,'cierre'];
  const hueco=Math.max(0,resto)/(piezas.length-1);
  return {piezas,hueco};
}
function pintarRespira(){
  const card=$('[data-respira]');
  if(card){card.classList.toggle('sonando',respira.activo);
    const p=card.querySelector('p');
    const gt=card.querySelector('.globo-texto')||p;if(gt)gt.textContent=respira.activo?T('Respirando contigo… toca para parar','Breathing with you… tap to stop'):T('Toca y respira conmigo','Tap and breathe with me');card.classList.toggle('respirando',respira.activo);}
  document.querySelectorAll('[data-min]').forEach(b=>b.classList.toggle('on',+b.dataset.min===respira.min));
 const sil=$('[data-silenciar]');if(sil)sil.classList.toggle('activa',silenciado);
}
function detenerRespira(){
  respira.token++;respira.activo=false;
  if(respira.timer){clearTimeout(respira.timer);respira.timer=null;}
  if(respira.audio){respira.audio.pause();respira.audio=null;}
  pintarRespira();
}
async function iniciarRespira(min){
  detenerRespira();parar();
  /* Corrector final D: Respira tocado en silencio suena solo Calma; NO se
     des-silencia el resto de la app (silenciado queda como estaba). */
  respira.min=min;respira.activo=true;pintarRespira();
  const token=respira.token;
  const [apertura,ciclo,compania1,compania2,cierre]=await Promise.all([
    duracionClip(clipRespira('apertura'),19),duracionClip(clipRespira('ciclo'),11.5),
    duracionClip(clipRespira('compania1'),6.5),duracionClip(clipRespira('compania2'),6.5),
    duracionClip(clipRespira('cierre'),7)]);
  if(token!==respira.token)return;
  const {piezas,hueco}=planRespira(min,{apertura,ciclo,compania1,compania2,cierre});
  let i=0;
  const siguiente=()=>{
    if(token!==respira.token)return;
    if(i>=piezas.length){detenerRespira();return;}
    const a=new Audio(clipRespira(piezas[i++]));respira.audio=a;
    a.onended=()=>{if(token===respira.token)respira.timer=setTimeout(siguiente,hueco*1000);};
    a.onerror=()=>{if(token===respira.token)respira.timer=setTimeout(siguiente,300);};
    a.play().catch(()=>{if(token===respira.token)detenerRespira();});
  };
  siguiente();
}

/* ===== SOS real (tanda 3), sin falsa seguridad =====
   Número de confianza y de emergencias solo en este teléfono
   (localStorage); nada se sube. Ubicación solo con permiso del navegador,
   se muestra aquí y compartir lo decide la persona. OKAPIZO no llama por
   ti ni avisa a nadie. */
const SOS_TEL='okapizo-sos-telefono',SOS_EM='okapizo-sos-emergencias';
let sosUbicacion=null,sosMensaje='';
/* Validar y normalizar un teléfono antes de guardarlo o marcarlo:
   «00» inicial pasa a «+», se quitan espacios/guiones/paréntesis y el
   «+» solo puede ir delante. Con «+» manda el formato internacional
   (código de país + número, 7 a 15 dígitos, el primero no es 0). Sin
   «+» se acepta el número nacional (6 a 15 dígitos) porque llamar
   dentro del mismo país funciona; la guía en pantalla pide «+» y
   código de país si la familia está en otro país. Letras o símbolos
   raros: no se guarda y no se marca. Emergencias: 3 a 15 dígitos
   (112, 911…), también normalizado. Devuelve '' si no es válido. */
function normalizarTelefono(v,emergencia){
  let t=String(v||'').trim().replace(/[\s().-]/g,'');
  if(t.startsWith('00'))t='+'+t.slice(2);
  if(t.startsWith('+')){
    const d=t.slice(1);
    if(!/^\d+$/.test(d)||d[0]==='0'||d.length<(emergencia?3:7)||d.length>15)return '';
    return '+'+d;
  }
  if(!/^\d+$/.test(t)||t.length<(emergencia?3:6)||t.length>15)return '';
  return t;
}
function telConfianza(){return normalizarTelefono(localStorage.getItem(SOS_TEL)||'');}
function numeroEmergencias(){
  /* 112 por defecto, editable y guardado en el teléfono. No se detecta el
     país por el idioma del navegador: no es una señal segura. */
  return normalizarTelefono(localStorage.getItem(SOS_EM)||'',true)||'112';
}
function mensajeTelefonoInvalido(emergencia){
  return emergencia
    ?T('Escribe el número de emergencias de tu país, solo dígitos: por ejemplo 112 o 911.','Write your country emergency number, digits only: for example 112 or 911.')
    :T('Escribe un número completo, solo dígitos. Si tu familia está en otro país, empieza con + y su código de país: por ejemplo +34 600 000 000.','Write a full number, digits only. If your family is in another country, start with + and their country code: for example +34 600 000 000.');
}


/* ===== Tanda 4: personalización protegida, perfil y recetas =====
   Foto, nombre, perfil y semana viven SOLO en este teléfono
   (localStorage); nada se sube a ningún sitio. Editar exige modo
   cuidador con PIN local sencillo: protección práctica, NO seguridad
   absoluta (quien tenga el teléfono desbloqueado y sepa el PIN entra).
   Nombre editado pronunciado: con las voces autorizadas no se puede
   decir un nombre cualquiera sin caer en TTS robot del navegador, así
   que NO se finge: el nombre se ve grande en pantalla y la voz dice la
   frase genérica cálida (persona-esta / esp-esta). */
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PERSONAS_DEF={
 yo:{es:'Yo',en:'Me',clip:'tarjeta-soy',icono:'persona'},
 mama:{es:'Mamá',en:'Mom',clip:'persona-mama',icono:'mamaEscena'},
 papa:{es:'Papá',en:'Dad',clip:'persona-papa',icono:'papaEscena'},
 familia:{es:'Mi familia',en:'My family',clip:'mivoz-personas-familia',icono:'familiaEscena'},
 confianza:{es:'Persona de confianza',en:'Trusted person',clip:'persona-confianza',icono:'confianzaEscena'},
 to:{es:'Terapia ocupacional',en:'Occupational therapy',clip:'esp-to',icono:'toEscena',esp:true},
 psicologia:{es:'Psicología',en:'Psychology',clip:'esp-psicologia',icono:'suaveEscena',esp:true},
 logopedia:{es:'Logopedia',en:'Speech therapy',clip:'esp-logopedia',icono:'hablar',esp:true},
 medico:{es:'Médico',en:'Doctor',clip:'esp-medico',icono:'persona',esp:true},
 equinoterapia:{es:'Equinoterapia',en:'Horse therapy',clip:'esp-paraque-equinoterapia',icono:'persona',esp:true}};
function personasGuardadas(){try{return JSON.parse(localStorage.getItem('okapizo-personas-v1'))||{};}catch(e){return{};}}
function guardarPersona(id,datos){const p=personasGuardadas();p[id]={...(p[id]||{}),...datos};localStorage.setItem('okapizo-personas-v1',JSON.stringify(p));}
function persona(id){const d=PERSONAS_DEF[id],g=personasGuardadas()[id]||{};
 return{id,defecto:T(d.es,d.en),nombre:(g.nombre||'').trim(),detalle:(g.detalle||'').trim(),foto:g.foto||'',icono:d.icono,clip:d.clip,esp:!!d.esp};}
function clipPersona(p){return p.nombre&&p.nombre.toLowerCase()!==p.defecto.toLowerCase()?(p.esp?'esp-esta':'persona-esta'):p.clip;}
const SVG_CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13" r="3.6"/><path d="M8 7l1.5-2.5h5L16 7"/></svg>';
const SVG_LAPIZ='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14.5 6.5l3 3"/></svg>';
function tarjetaPersona(id,i,esencial,ancha){
 const p=persona(id);
 const visual=p.foto?`<img class="foto" src="${p.foto}" alt="">`:imgLinea(p.icono);
 const sub=p.detalle||(p.nombre?p.defecto:'');
 return `<div class="card persona-card${ancha?' ancha':''}" style="background:${FONDOS[i%4]}">
  <button class="persona-main" data-persona="${id}"${esencial?' data-esencial="1"':''} aria-label="${esc(p.nombre||p.defecto)}">${visual}<p>${esc(p.nombre||p.defecto)}</p>${sub?`<small class="card-sub">${esc(sub)}</small>`:''}${BOC}</button>
  <button class="editar-btn cam" data-editar-foto="${id}" aria-label="${T('Cambiar foto de','Change photo of')} ${esc(p.defecto)}">${SVG_CAM}</button>
  <button class="editar-btn lapiz" data-editar="${id}" aria-label="${T('Editar nombre de','Edit name of')} ${esc(p.defecto)}">${SVG_LAPIZ}</button>
 </div>`;
}
function botonCuidador(){
 return esCuidador()
  ?`<button class="sos-mini" data-salir-cuidador>${T('Modo cuidador activo · Salir','Caregiver mode on · Exit')}</button>`
  :`<button class="sos-mini" data-cuidador>${T('Modo cuidador','Caregiver mode')}</button>`;
}
/* Modo cuidador: PIN local de 4 dígitos, guardado ofuscado en el
   teléfono; sesión de 5 minutos en memoria (al recargar, bloqueado). */
let cuidador=false,cuidadorHasta=0,trasCuidador=null,editando=null,abrirFoto=false,cuidadorMsg='';
function hashPin(pin){let h=5381;const s='okapizo-cuidador:'+pin;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return 'h'+h.toString(36);}
function pinGuardado(){return localStorage.getItem('okapizo-cuidador-pin')||'';}
function esCuidador(){return cuidador&&Date.now()<cuidadorHasta;}
function pedirCuidador(destino){trasCuidador=destino;cuidadorMsg='';ir('cuidador');}
/* empujar=false al venir del PIN: la pantalla de PIN no entra en la pila,
   así Guardar/Atrás desde Editar vuelve a la pantalla de origen
   (Personas u otra), no a pedir el PIN otra vez. */
function irEditar(id,foto,empujar=true){editando=id;abrirFoto=!!foto;ir('editar',empujar);}
/* Perfil sensorial: una sola casa de datos, se lee en Pasaporte. */
const PERFIL_SECCIONES={
 gusta:{t:['Lo que me gusta','What I like'],tf:['Lo que le gusta','What they like'],clip:'pasaporte-gusta',icono:'gustaEscena',opciones:[
  ['jugar','Jugar','Playing','jugar','nav-jugar'],['musica','Música suave','Soft music','musicaEscena','perfilopt-musica'],
  ['cuento','Un cuento','A story','cuentoEscena','compania-cuento'],['parque','El parque','The park','parqueEscena','mivoz-lugares-parque'],
  ['piscina','La piscina','The pool','piscinaEscena','bib-piscina'],['abrazo','Un abrazo','A hug','abrazoEscena','compania-abrazo']]},
 calma:{t:['Qué me calma','What calms me'],tf:['Qué le calma','What calms them'],clip:'perfil-calma',icono:'calmaEscena',opciones:[
  ['auriculares','Auriculares','Headphones','auricularesEscena','mivoz-necesidades-auriculares'],['rincon','Mi rincón','My corner','rinconEscena','nav-rincon-tranquilo'],
  ['cojin','Apretar un cojín','Squeeze a cushion','cojinEscena','nav-apretar-cojin'],['respirar','Respirar','Breathe','respira','calma-respira'],
  ['musica','Música suave','Soft music','musicaEscena','perfilopt-musica'],['cuento','Un cuento','A story','cuentoEscena','compania-cuento']]},
 molesta:{t:['Qué me molesta','What bothers me'],tf:['Qué le molesta','What bothers them'],clip:'perfil-molesta',icono:'ruidoEscena',opciones:[
  ['ruido','Mucho ruido','A lot of noise','ruidoEscena','propia-ruido'],['gente','Mucha gente','Crowds','genteEscena','perfilopt-gente'],
  ['luces','Luces fuertes','Bright lights','lucesEscena','perfilopt-luces'],['esperar','Esperar','Waiting','esperarEscena','perfilopt-esperar'],
  ['cambios','Cambios sin avisar','Changes without warning','cambiosEscena','perfilopt-cambios'],['tocar','Que me toquen','Being touched','noToques','propia-no-me-toques']]},
 ayuda:{t:['Qué me ayuda','What helps me'],tf:['Qué le ayuda','What helps them'],clip:'perfil-ayuda',icono:'comoAyudarme',opciones:[
  ['espacio','Necesito espacio','I need space','espacioEscena','propia-espacio'],['suave','Háblame suave','Speak softly','suaveEscena','plan-suave'],
  ['avisar','Avísame antes','Tell me before','avisameEscena','perfilopt-avisar'],['tiempo','Dame tiempo','Give me time','tiempoEscena','perfilopt-tiempo'],
  ['auriculares','Auriculares','Headphones','auricularesEscena','mivoz-necesidades-auriculares'],['rincon','Mi rincón','My corner','rinconEscena','nav-rincon-tranquilo']]},
 consejo:{t:['Mi consejo para quien me acompaña','My advice for who is with me'],tf:['Mi consejo para quien le acompaña','My advice for who is with them'],clip:'perfil-consejo',icono:'hablar',opciones:[
  ['suave','Háblame suave','Speak softly','suaveEscena','plan-suave'],['tiempo','Dame tiempo','Give me time','tiempoEscena','perfilopt-tiempo'],
  ['noforzar','No me fuerces','Do not force me','noForzar','perfilopt-no-forzar'],['preguntame','Pregúntame sí o no','Ask me yes or no','preguntameEscena','perfilopt-preguntame'],
  ['espacio','Dame espacio','Give me space','dameEspacio','propia-espacio'],['avisar','Avísame antes','Tell me before','avisameEscena','perfilopt-avisar']]}};
function perfilGuardado(){try{const p=JSON.parse(localStorage.getItem('okapizo-perfil-v1'))||{};return{sel:p.sel||{},texto:p.texto||{},sentidos:p.sentidos||{},ayudaSentidos:p.ayudaSentidos||{}};}catch(e){return{sel:{},texto:{},sentidos:{},ayudaSentidos:{}};}}
/* Perfil por 8 sentidos (Darwin 2027-01-01): tocar sentido -> explica ->
   Bien/Me abruma/Busco mas + que ayuda concreto. Se guarda SOLO en este
   telefono (sentidos/ayudaSentidos en okapizo-perfil-v1); Recetas ya lee
   sentidos.gusto/olfato. Sin etiquetas visibles, una idea por cartilla. */
const SENTIDOS={
 vista:{t:['Vista','Sight'],sub:['Luz y lo que veo','Light and what I see'],icono:'lucesEscena',
  guia:['Vista. Qué ayuda: bajar la luz o luz cálida, lentes de sol o gorra fuera, rincón con pocos objetos y avisar antes de entrar a un sitio muy luminoso. Evitar luces parpadeantes y forzar el contacto visual.','Sight. What helps: lower or warm light, sunglasses or a cap outside, a corner with few objects, and warning before entering a very bright place. Avoid flickering lights and forcing eye contact.'],
  ayuda:[['luz-baja','Bajar la luz','Lower the light','lucesEscena','perfilopt-luces'],['rincon','Mi rincón','My corner','rinconEscena','nav-rincon-tranquilo'],['avisar','Avísame antes','Tell me before','avisameEscena','perfilopt-avisar']]},
 oido:{t:['Oído','Hearing'],sub:['Sonidos y ruido','Sounds and noise'],icono:'ruidoEscena',
  guia:['Oído. Qué ayuda: auriculares que reducen el ruido, avisar antes de un ruido fuerte, bajar la tele al hablar, una voz cada vez y salir unos minutos a un sitio silencioso. Evitar gritar para que escuche y música impuesta.','Hearing. What helps: noise-reducing headphones, warning before a loud noise, lowering the TV when speaking, one voice at a time and a few minutes somewhere quiet. Avoid shouting and imposed music.'],
  ayuda:[['auriculares','Auriculares','Headphones','auricularesEscena','mivoz-necesidades-auriculares'],['silencio','Un sitio tranquilo','A quiet place','rinconEscena','nav-rincon-tranquilo'],['avisar','Avísame antes','Tell me before','avisameEscena','perfilopt-avisar']]},
 tacto:{t:['Tacto','Touch'],sub:['Ropa y contacto','Clothes and contact'],icono:'noToques',
  guia:['Tacto. Qué ayuda: ropa suave sin etiquetas, avisar antes de tocar, ofrecer y no imponer el abrazo, toalla cerca para secarse las manos y un objeto táctil conocido. Evitar agarrar para calmar y forzar saludos con contacto.','Touch. What helps: soft clothes without tags, warning before touching, offering rather than imposing a hug, a towel nearby and a familiar tactile object. Avoid grabbing to calm and forcing contact greetings.'],
  ayuda:[['espacio','Necesito espacio','I need space','espacioEscena','propia-espacio'],['no-tocar','No me toques','Do not touch me','noToques','propia-no-me-toques'],['cojin','Apretar un cojín','Squeeze a cushion','cojinEscena','nav-apretar-cojin']]},
 olfato:{t:['Olfato','Smell'],sub:['Los olores','Scents'],icono:'comidaEscena',
  guia:['Olfato. Qué ayuda: ventilar antes, productos sin fragancia, sentarse lejos de la cocina, un olor conocido y seguro como ancla y avisar antes de entrar. Evitar perfumes fuertes y obligar a oler o probar.','Smell. What helps: airing the room first, fragrance-free products, sitting away from the kitchen, a familiar safe scent as an anchor and warning before entering. Avoid strong perfumes and forcing smelling or tasting.'],
  ayuda:[['aire','Aire fresco','Fresh air','rinconEscena','nav-rincon-tranquilo'],['lejos-cocina','Lejos de la cocina','Away from the kitchen','comidaEscena','nav-comida-familia'],['avisar','Avísame antes','Tell me before','avisameEscena','perfilopt-avisar']]},
 gusto:{t:['Gusto','Taste'],sub:['Sabores y texturas','Flavours and textures'],icono:'comerEscena',
  guia:['Gusto. Qué ayuda: plato con compartimentos, alimento seguro siempre presente, cambios mínimos y anunciados, probar solo si quiere y agua a mano. Sin forzar nunca. Si come muy pocos alimentos, pierde peso o tiene arcadas frecuentes, pide ayuda a pediatría o logopedia.','Taste. What helps: a divided plate, a safe food always there, tiny announced changes, tasting only if they want to and water nearby. Never force. If they eat very few foods, lose weight or gag often, ask a paediatrician or speech therapist for help.'],
  ayuda:[['poquito','Un poquito','A little bit','comer','comer-poquito'],['parar','Puedo parar','I can stop','pausaEscena','comer-parar'],['agua','Quiero agua','I want water','aguaEscena','comer-agua']]},
 movimiento:{t:['Movimiento','Movement'],sub:['Balanceo y quietud','Rocking and stillness'],icono:'parqueEscena',
  guia:['Movimiento. Qué ayuda: pausas de movimiento programadas, balanceo permitido porque regula, avisar antes de viajes largos y un sitio seguro para moverse en casa. Evitar prohibir el balanceo sin alternativa y giros forzados.','Movement. What helps: planned movement breaks, allowing rocking because it regulates, warning before long trips and a safe place to move at home. Avoid banning rocking with no alternative and forced spinning.'],
  ayuda:[['moverme','Quiero moverme','I want to move','parqueEscena','nav-jugar'],['pausa','Necesito una pausa','I need a break','pausaEscena','frases-descanso'],['rincon','Mi rincón','My corner','rinconEscena','nav-rincon-tranquilo']]},
 propiocepcion:{t:['Presión de mi cuerpo','Body pressure'],sub:['Empujar y apretar','Pushing and squeezing'],icono:'paredEscena',
  guia:['Presión de mi cuerpo. Qué ayuda: empujar la pared diez segundos, cargar algo con peso según la edad y sin dolor, manta con peso solo si la busca y con supervisión, abrazo fuerte solo si lo pide y apretar una pelota. Evitar peso impuesto e inmovilizar para calmar.','Body pressure. What helps: pushing the wall for ten seconds, carrying something heavy for their age without pain, a weighted blanket only if sought and supervised, a firm hug only if asked for, and squeezing a ball. Avoid imposed weight and holding still to calm.'],
  ayuda:[['pared','Empujar la pared','Push the wall','paredEscena','nav-empujar-pared'],['cojin','Apretar un cojín','Squeeze a cushion','cojinEscena','nav-apretar-cojin'],['abrazo','Un abrazo fuerte','A firm hug','abrazoEscena','compania-abrazo']]},
 interocepcion:{t:['Señales de dentro','Signals from inside'],sub:['Hambre, sed, baño, dolor','Hunger, thirst, toilet, pain'],icono:'corazon',
  guia:['Señales de dentro. Qué ayuda: horarios visuales de agua, baño y comida aunque no pida; preguntar con pictogramas si es agua, baño o duele; Me duele a un toque en Esencial; ropa por capas y pausa antes del cansancio. No esperar a que avise del dolor para revisar.','Signals from inside. What helps: visual times for water, toilet and food even if not asked; asking with pictures whether it is water, toilet or pain; It hurts one tap away in Essential; layers of clothing and a break before tiredness. Do not wait for a pain report to check.'],
  ayuda:[['agua','Quiero agua','I want water','aguaEscena','comer-agua'],['bano','Necesito baño','I need the bathroom','banoEscena','cuerpo-bano'],['duele','Me duele','It hurts','duele','cuerpo-duele']]}};
const SENTIDO_OPCIONES=[['bien','Bien','Fine','felizEscena','perfil-opcion-bien'],['me-abruma','Me abruma','It overwhelms me','nerviosoEscena','perfil-opcion-me-abruma'],['busco-mas','Busco más','I seek more','avance','perfil-opcion-busco-mas']];
function guardarPerfil(p){localStorage.setItem('okapizo-perfil-v1',JSON.stringify(p));}
/* Mi semana con memoria real en el teléfono. */
const METAS=[['respirar','Respirar con calma','Breathe calmly','respira','calma-respira'],
 ['comer','Comer con calma','Eat calmly','comer','nav-comer-calma'],
 ['pedir','Pedir ayuda','Ask for help','ayudaEscena','frases-ayuda'],
 ['jugar','Jugar con calma','Play calmly','jugar','nav-jugar']];
function semanaGuardada(){try{const s=JSON.parse(localStorage.getItem('okapizo-semana-v1'))||{};return{meta:s.meta||'',dias:s.dias||{}};}catch(e){return{meta:'',dias:{}};}}
function guardarSemana(s){localStorage.setItem('okapizo-semana-v1',JSON.stringify(s));}
function hoyClave(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
const RECETAS={
 desayuno:{t:['Desayuno','Breakfast'],pasos:[['Lávate las manos','Wash your hands','lavarManos','receta-lava-manos'],['Elige tu desayuno','Choose your breakfast','midia','receta-elige-desayuno'],['Come despacio','Eat slowly','comer','paso-como-despacio']]},
 comida:{t:['Comida','Lunch'],pasos:[['Nos sentamos juntos','We sit together','compania','paso-nos-sentamos-juntos'],['Sirve poquito','Serve a little','servirEscena','receta-sirve-poquito'],['Come a tu ritmo','Eat at your own pace','comer','receta-a-tu-ritmo']]},
 merienda:{t:['Merienda','Snack'],pasos:[['Elige tu merienda','Choose your snack','comer','paso-elijo-mi-merienda'],['Bebe agua despacio','Drink water slowly','aguaEscena','receta-bebe-agua'],['Lo hice','I did it','avance','paso-lo-hice']]},
 cena:{t:['Cena','Dinner'],pasos:[['Cena tranquila','Calm dinner','calma','paso-cena-tranquila'],['Come despacio','Eat slowly','comer','paso-como-despacio'],['A descansar','Time to rest','casa','paso-a-descansar']]}};
function pasosReceta(lista){
 return `<div class="grid2 pasos-comer">${lista.map((p,i)=>`<button class="paso" data-fija="${p[3]}"><b>${i+1}</b>${imgLinea(p[2])}<p>${T(p[0],p[1])}</p>${BOC}</button>`).join('')}`
 +`<button class="paso parar" data-fija="comer-parar">${imgLinea('pausaEscena')}<p>${T('Puedo parar','I can stop')}</p>${BOC}</button></div>`;
}
/* Recetas élite (Darwin 2027-01-01): comer con calma, sin forzar, con
   alimentos seguros. No es recetario ni dieta. La foto del alimento/plato
   seguro vive SOLO en este teléfono y solo la cambia el cuidador con PIN,
   igual que las fotos de personas. */
function alimentosGuardados(){try{return JSON.parse(localStorage.getItem('okapizo-alimentos-seguros-v1'))||{};}catch(e){return{};}}
function guardarAlimento(clave,foto){const a=alimentosGuardados();if(foto)a[clave]=foto;else delete a[clave];localStorage.setItem('okapizo-alimentos-seguros-v1',JSON.stringify(a));}
/* Enlace con el perfil sensorial: si Gusto u Olfato marcan «Me abruma»
   en el interior por sentidos (sentidos.gusto/olfato, solo en el
   teléfono), Recetas lo escucha por dentro, sin pantallas nuevas. */
function gustoOlfatoAbruma(){
 try{const p=JSON.parse(localStorage.getItem('okapizo-perfil-v1'))||{};
  const sen=p.sentidos||{};
  return sen.gusto==='me-abruma'||sen.olfato==='me-abruma';}catch(e){return false;}}
let abrirFotoAlimento=false;
function tarjetaAlimentosSeguros(clave){
 const guardados=alimentosGuardados();
 const foto=guardados[clave]||Object.values(guardados)[0]||'';
 return `<div class="card-ancha alimentos-seguros grande">
  <button class="alimentos-main" data-fija="receta-alimentos-seguros" aria-label="${T('Mis alimentos seguros','My safe foods')}">
   ${foto?`<img class="foto-alimento" src="${foto}" alt="">`:imgLinea('comerEscena','pic-ancha')}
   <span>${T('Mis alimentos seguros','My safe foods')}</span>${BOC}</button>
  <button class="editar-btn cam" data-foto-alimento="${clave}" aria-label="${T('Cambiar foto de mis alimentos seguros','Change photo of my safe foods')}">${SVG_CAM}</button>
  ${foto&&esCuidador()?`<button class="editar-btn lapiz" data-borrar-alimento="${clave}" aria-label="${T('Borrar foto de mis alimentos seguros','Delete photo of my safe foods')}">${SVG_LAPIZ}</button>`:''}
  <input id="alimento-input" data-clave="${clave}" type="file" accept="image/*" class="oculto-input">
  <p class="sos-nota" id="alimento-msg" role="status"></p></div>`;
}

/* Pictogramas línea azul/dorado con infinito fino (estilo aprobado). */
const P={
esencial:'<svg viewBox="0 0 64 56"><rect x="17" y="3" width="30" height="50" rx="6" fill="#17365d" stroke="#c9a44a" stroke-width="2.6"/><circle cx="32" cy="22" r="10" fill="none" stroke="#e8c877" stroke-width="2.2"/><path d="M32 22 c-4-5-12-5-12 0 c0 5 8 5 12 0 c4-5 12-5 12 0 c0 5-8 5-12 0" fill="none" stroke="#e8c877" stroke-width="2.2" stroke-linecap="round"/><path d="M24 40h16M27 46h10" stroke="#fff6df" stroke-width="2.2" stroke-linecap="round"/></svg>',
voz:'<svg viewBox="0 0 64 56"><path d="M13 6h38a6 6 0 016 6v24a6 6 0 01-6 6H28L15 52V42h-2a6 6 0 01-6-6V12a6 6 0 016-6z" fill="#fff" stroke="#17365d" stroke-width="3.4"/><text x="32" y="31" text-anchor="middle" font-size="22" fill="#c9a44a" font-weight="800">∞</text></svg>',
duele:'<svg viewBox="0 0 64 56"><g transform="rotate(-28 32 28)"><rect x="4" y="16" width="56" height="24" rx="12" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.2"/><rect x="24" y="16" width="16" height="24" fill="#fff6df" stroke="#c0392b" stroke-width="2.4"/><path d="M32 34c-5-4-8-6-8-10a4.5 4.5 0 018-2.6A4.5 4.5 0 0140 24c0 4-3 6-8 10z" fill="#d94f3d"/></g></svg>',
calma:'<svg viewBox="0 0 64 56"><path d="M18 38a12 12 0 01-2-24 16 16 0 0130-4 13 13 0 014 26z" fill="#dceef7" stroke="#2e7d86" stroke-width="3.2"/><path d="M22 28q4 4 8 0M38 28q4 4 8 0" fill="none" stroke="#17365d" stroke-width="2.8" stroke-linecap="round"/><path d="M12 48q10-5 20 0t20 0" fill="none" stroke="#2e7d86" stroke-width="3" stroke-linecap="round"/></svg>',
sos:'<svg viewBox="0 0 64 56"><path d="M32 3l22 7v19c0 16-10 25-22 31C20 54 10 45 10 29V10z" fill="#fff3d6" stroke="#c98a4b" stroke-width="3.4"/><path d="M32 34S18 26 18 17a8 8 0 0114-3.6A8 8 0 0146 17c0 9-14 17-14 17z" fill="#d94f3d"/><text x="32" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#a85b2a">SOS</text></svg>',
rutinas:'<svg viewBox="0 0 110 92"><circle cx="42" cy="44" r="32" fill="#fff" stroke="#17365d" stroke-width="4"/><path d="M42 44V24M42 44l14 8" stroke="#2e7d86" stroke-width="4.4" stroke-linecap="round"/><circle cx="42" cy="44" r="4" fill="#17365d"/><rect x="72" y="30" width="34" height="40" rx="5" fill="#fff" stroke="#17365d" stroke-width="3.2"/><path d="M72 42h34" stroke="#d94f3d" stroke-width="5"/><circle cx="82" cy="54" r="3" fill="#2e7d86"/><circle cx="94" cy="54" r="3" fill="#c9a44a"/><circle cx="82" cy="64" r="3" fill="#c9a44a"/><circle cx="94" cy="64" r="3" fill="#d94f3d"/></svg>',
casa:'<svg viewBox="0 0 110 100"><path d="M10 48L55 10l45 38" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 44v46h62V44" fill="#fff" stroke="#17365d" stroke-width="3.4"/><rect x="46" y="60" width="18" height="30" rx="3" fill="#dcebf7" stroke="#17365d" stroke-width="3"/><path d="M55 52c-6-5-9-8-9-12a5.5 5.5 0 019-3.4A5.5 5.5 0 0164 40c0 4-3 7-9 12z" fill="#d94f3d" transform="translate(14,-6)"/></svg>',
compania:'<svg viewBox="0 0 110 92"><rect x="12" y="36" width="86" height="32" rx="12" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><circle cx="37" cy="26" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.2"/><circle cx="73" cy="26" r="13" fill="#fff6df" stroke="#17365d" stroke-width="3.2"/><path d="M31 31q6 5 12 0M67 31q6 5 12 0" fill="none" stroke="#17365d" stroke-width="2.6" stroke-linecap="round"/><path d="M55 62c-6-5-9-8-9-12a5 5 0 019-3 5 5 0 019 3c0 4-3 7-9 12z" fill="#d9a83c"/></svg>',
jugar:'<svg viewBox="0 0 120 92"><path d="M28 26h64a24 24 0 0122 34l-4 12a14 14 0 01-24 5l-7-8H41l-7 8a14 14 0 01-24-5l-4-12a24 24 0 0122-34z" fill="#fff" stroke="#17365d" stroke-width="4.2" stroke-linejoin="round"/><path d="M30 40v20M20 50h20" stroke="#2e7d86" stroke-width="5" stroke-linecap="round"/><circle cx="88" cy="40" r="7" fill="#e58a7a"/><circle cx="100" cy="54" r="7" fill="#2e7d86"/><circle cx="84" cy="62" r="7" fill="#c9a44a"/><text x="60" y="58" text-anchor="middle" font-size="19" fill="#c9a44a" font-weight="800">∞</text></svg>',
comunicarme:'<svg viewBox="0 0 110 92"><circle cx="34" cy="34" r="17" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><circle cx="76" cy="34" r="17" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M14 84q4-24 20-24t20 24M56 84q4-24 20-24t20 24" fill="none" stroke="#17365d" stroke-width="3.6" stroke-linecap="round"/><text x="55" y="30" text-anchor="middle" font-size="20" fill="#c9a44a" font-weight="800">∞</text></svg>',
midia:'<svg viewBox="0 0 110 92"><circle cx="55" cy="42" r="20" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.6"/><path d="M55 10v8M24 20l6 6M86 20l-6 6M16 44h9M85 44h9" stroke="#c9a44a" stroke-width="3.6" stroke-linecap="round"/><path d="M14 82q14-8 27 0t28 0 27 0" fill="none" stroke="#2e7d86" stroke-width="3.6" stroke-linecap="round"/></svg>',
comer:'<svg viewBox="0 0 110 92"><circle cx="55" cy="46" r="32" fill="#fff" stroke="#17365d" stroke-width="3.6"/><circle cx="55" cy="46" r="19" fill="none" stroke="#2e7d86" stroke-width="3"/><path d="M55 56c-7-6-10-9-10-14a6 6 0 0110-3.6A6 6 0 0165 42c0 5-3 8-10 14z" fill="#d9a83c"/></svg>',
perfil:'<svg viewBox="0 0 110 92"><circle cx="55" cy="30" r="17" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M28 84q5-26 27-26t27 26" fill="none" stroke="#17365d" stroke-width="3.6" stroke-linecap="round"/><path d="M78 18q10 8 0 20M88 12q14 14 0 32" fill="none" stroke="#c9a44a" stroke-width="3.2" stroke-linecap="round"/></svg>',
semana:'<svg viewBox="0 0 110 92"><rect x="16" y="16" width="78" height="64" rx="8" fill="#fff" stroke="#17365d" stroke-width="3.6"/><path d="M16 34h78" stroke="#d94f3d" stroke-width="6"/><circle cx="34" cy="50" r="4" fill="#2e7d86"/><circle cx="55" cy="50" r="4" fill="#c9a44a"/><circle cx="76" cy="50" r="4" fill="#2e7d86"/><circle cx="34" cy="66" r="4" fill="#c9a44a"/><circle cx="55" cy="66" r="4" fill="#d94f3d"/><text x="76" y="72" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
hablar:'<svg viewBox="0 0 110 92"><path d="M18 16h58a8 8 0 018 8v34a8 8 0 01-8 8H44L26 82V66h-8a8 8 0 01-8-8V24a8 8 0 018-8z" fill="#fff" stroke="#17365d" stroke-width="3.6"/><path d="M28 36h38M28 50h26" stroke="#2e7d86" stroke-width="4" stroke-linecap="round"/></svg>',
espejo:'<svg viewBox="0 0 110 92"><rect x="30" y="8" width="50" height="64" rx="25" fill="#dceef7" stroke="#17365d" stroke-width="3.6"/><circle cx="55" cy="34" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3"/><path d="M42 62q4-12 13-12t13 12" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M55 72v10M38 86h34" stroke="#c9a44a" stroke-width="3.6" stroke-linecap="round"/></svg>',
sensorial:'<svg viewBox="0 0 110 92"><path d="M22 62a33 33 0 0166 0" fill="none" stroke="#17365d" stroke-width="4.4" stroke-linecap="round"/><rect x="12" y="56" width="18" height="28" rx="8" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><rect x="80" y="56" width="18" height="28" rx="8" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><text x="55" y="52" text-anchor="middle" font-size="20" fill="#c9a44a" font-weight="800">∞</text></svg>',
si:'<svg viewBox="0 0 64 56"><circle cx="32" cy="28" r="24" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.6"/><path d="M20 29l8 8 16-17" fill="none" stroke="#2e7d86" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
no:'<svg viewBox="0 0 64 56"><circle cx="32" cy="28" r="24" fill="#fbe9e4" stroke="#c0392b" stroke-width="3.6"/><path d="M23 19l18 18M41 19L23 37" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/></svg>',
ayuda:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="26" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M36 37v25M36 62l-10 24M36 62l10 24M36 44l18-8M36 44l-14 14" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="106" cy="26" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M106 37v25M106 62l-14 22M106 62l8 24M106 44l-18 8M106 44l14 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/></svg>',
cara:'<svg viewBox="0 0 110 92"><circle cx="55" cy="46" r="34" fill="#fff6df" stroke="#c9a44a" stroke-width="3.6"/><circle cx="43" cy="40" r="3.4" fill="#17365d"/><circle cx="67" cy="40" r="3.4" fill="#17365d"/><path d="M42 58q13 11 26 0" fill="none" stroke="#17365d" stroke-width="3.6" stroke-linecap="round"/></svg>',
pin:'<svg viewBox="0 0 110 92"><path d="M55 86S24 58 24 34a31 31 0 0162 0c0 24-31 52-31 52z" fill="#e3ecf7" stroke="#17365d" stroke-width="3.6"/><circle cx="55" cy="34" r="12" fill="#fff" stroke="#c9a44a" stroke-width="3.2"/><text x="55" y="41" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
persona:'<svg viewBox="0 0 110 92"><circle cx="55" cy="28" r="17" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M26 84q5-27 29-27t29 27" fill="none" stroke="#17365d" stroke-width="3.8" stroke-linecap="round"/><path d="M55 70c-5-4-8-6-8-10a4.5 4.5 0 018-2.6A4.5 4.5 0 0163 60c0 4-3 6-8 10z" fill="#d9a83c"/></svg>',
respira:'<svg viewBox="0 0 110 92"><ellipse cx="55" cy="34" rx="26" ry="27" fill="#dceef7" stroke="#2e7d86" stroke-width="3.4"/><path d="M55 61l-4 8h8z" fill="#2e7d86"/><path d="M55 69q-6 8 0 16" fill="none" stroke="#17365d" stroke-width="3" stroke-linecap="round"/><text x="55" y="42" text-anchor="middle" font-size="19" fill="#c9a44a" font-weight="800">∞</text></svg>',
sonido:'<svg viewBox="0 0 110 92"><path d="M26 38v16h14l20 18V20L40 38z" fill="#17365d"/><path d="M70 30a24 24 0 010 32M82 20a38 38 0 010 52" fill="none" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/></svg>',
reloj:'<svg viewBox="0 0 110 92"><circle cx="55" cy="46" r="34" fill="#fff" stroke="#17365d" stroke-width="3.8"/><path d="M55 46V26M55 46l14 9" stroke="#2e7d86" stroke-width="4.4" stroke-linecap="round"/><circle cx="55" cy="46" r="4" fill="#c9a44a"/></svg>',
tarjeta:'<svg viewBox="0 0 110 92"><rect x="12" y="20" width="86" height="54" rx="10" fill="#fff" stroke="#17365d" stroke-width="3.6"/><circle cx="36" cy="42" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3"/><path d="M56 36h30M56 50h30M24 66h62" stroke="#c9a44a" stroke-width="3.6" stroke-linecap="round"/></svg>',
pasaporte:'<svg viewBox="0 0 110 92"><rect x="30" y="8" width="50" height="76" rx="8" fill="#1d4066" stroke="#c9a44a" stroke-width="3.4"/><circle cx="55" cy="38" r="15" fill="none" stroke="#c9a44a" stroke-width="2.6"/><text x="55" y="47" text-anchor="middle" font-size="24" fill="#c9a44a" font-weight="800">∞</text><path d="M42 68h26" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/></svg>',
ahora:'<svg viewBox="0 0 110 92"><circle cx="26" cy="46" r="17" fill="#2e7d86"/><circle cx="55" cy="46" r="17" fill="#c9a44a"/><circle cx="84" cy="46" r="17" fill="#17365d"/><path d="M43 46h-1M72 46h-1" stroke="#17365d" stroke-width="4"/><text x="26" y="52" text-anchor="middle" font-size="15" fill="#fff" font-weight="800">1</text><text x="55" y="52" text-anchor="middle" font-size="15" fill="#fff" font-weight="800">2</text><text x="84" y="52" text-anchor="middle" font-size="15" fill="#fff" font-weight="800">3</text></svg>',
corazon:'<svg viewBox="0 0 110 92"><path d="M55 80S20 58 20 34a18 18 0 0135-6 18 18 0 0135 6c0 24-35 46-35 46z" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.6"/><text x="55" y="50" text-anchor="middle" font-size="19" fill="#a87b1f" font-weight="800">∞</text></svg>',
libro:'<svg viewBox="0 0 110 92"><path d="M55 22C46 14 34 12 20 14v58c14-2 26 0 35 8 9-8 21-10 35-8V14c-14-2-26 0-35 8zM55 22v58" fill="#fff" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/></svg>',
meta:'<svg viewBox="0 0 110 92"><path d="M20 84h70M28 84V58h18v26M46 58V40h18v44M64 40V22h18v62" fill="none" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><path d="M82 22l14 6-14 6" fill="#d9a83c"/></svg>',
noToques:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="28" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M36 41v23M36 64l-16 22M36 64l8 22M22 46q14 14 28 4M50 44q-14 16-28 6" fill="none" stroke="#17365d" stroke-width="7.4" stroke-linecap="round"/><path d="M10 32l-6-4M12 50l-8-1" stroke="#c9a44a" stroke-width="3.6" stroke-linecap="round"/><path d="M66 86h22" stroke="#d94f3d" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 5"/><circle cx="116" cy="28" r="12" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M116 40v24M116 64l-9 22M116 64l9 22M116 47l-13 15M116 47l13 15" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/></svg>',
ayudaEsto:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="24" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M34 35v24M34 59l-10 28M34 59l12 26M34 42l20 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="52" y="52" width="38" height="34" rx="4" fill="#fdf3d7" stroke="#17365d" stroke-width="3.6"/><path d="M52 64h38M71 52v34" stroke="#c9a44a" stroke-width="3"/><circle cx="108" cy="34" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M104 45q-8 16-18 18M100 62l16 6-4 18M96 66l-14 20" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M104 48l-16 12" fill="none" stroke="#2e7d86" stroke-width="6" stroke-linecap="round"/><text x="71" y="24" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
paraEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M8 34h18M4 50h20M10 66h16" stroke="#bcd6e8" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="27" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M40 39v24M40 63l-16 23M40 63l17 12 3 11M40 46l-18 10M40 46l17 8" fill="none" stroke="#17365d" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 20l14-12h24l14 12v24l-14 12H86L72 44z" fill="#d94f3d" stroke="#8f2f24" stroke-width="3.6" stroke-linejoin="round"/><rect x="82" y="27" width="32" height="11" rx="5.5" fill="#fff"/><path d="M98 56v34" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M84 90h28" stroke="#17365d" stroke-width="5" stroke-linecap="round"/></svg>',
pausaEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="18" y="52" width="52" height="10" rx="5" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><path d="M26 62v24M62 62v24M20 52V30" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="24" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M46 35v17M46 52l18 6 2 24M46 42l14 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="108" cy="36" r="20" fill="#fff" stroke="#17365d" stroke-width="3.6"/><path d="M108 36V24M108 36l9 6" stroke="#2e7d86" stroke-width="4" stroke-linecap="round"/><path d="M92 82q16-8 32 0" fill="none" stroke="#c9a44a" stroke-width="3.4" stroke-linecap="round"/><text x="108" y="86" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
ayudaEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="30" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><circle cx="104" cy="30" r="12" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M36 42v22M36 64l-10 22M36 64l10 22M36 48l24 10M104 42v22M104 64l-10 22M104 64l10 22M104 48l-24 10" fill="none" stroke="#17365d" stroke-width="7.4" stroke-linecap="round"/><path d="M52 58h36l-4 28H56z" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.6" stroke-linejoin="round"/><path d="M60 58q10-12 20 0" fill="none" stroke="#a87b1f" stroke-width="4" stroke-linecap="round"/></svg>',
sosEscena:'<svg viewBox="0 0 64 56"><path d="M32 3l21 7v18c0 15-9 24-21 29C20 52 11 43 11 28V10z" fill="#fff3d6" stroke="#a85b2a" stroke-width="3"/><path d="M32 36S19 28 19 19a7.5 7.5 0 0113-3.4A7.5 7.5 0 0145 19c0 9-13 17-13 17z" fill="#fff" stroke="#c0392b" stroke-width="2.8" stroke-linejoin="round"/><path d="M25 48h14" stroke="#c9a44a" stroke-width="2.6" stroke-linecap="round"/></svg>',
espacioEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="26" r="14" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M70 40v24M70 64l-11 22M70 64l11 22M70 47l-22 6M70 47l22 6" fill="none" stroke="#17365d" stroke-width="7.6" stroke-linecap="round"/><ellipse cx="70" cy="88" rx="42" ry="6" fill="none" stroke="#c9a44a" stroke-width="3.2" stroke-dasharray="6 5"/><circle cx="10" cy="44" r="6" fill="#fff6df" stroke="#7d93a8" stroke-width="3.6"/><path d="M10 50v14M10 64l-6 16M10 64l6 16" fill="none" stroke="#7d93a8" stroke-width="4.4" stroke-linecap="round"/><circle cx="130" cy="44" r="6" fill="#fff6df" stroke="#7d93a8" stroke-width="3.6"/><path d="M130 50v14M130 64l6 16M130 64l-6 16" fill="none" stroke="#7d93a8" stroke-width="4.4" stroke-linecap="round"/></svg>',
noForzar:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M8 66h48M16 66v20M48 66v20" stroke="#17365d" stroke-width="5.6" stroke-linecap="round"/><circle cx="34" cy="32" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M24 34q4 4 8 0M25 44q6-4 12 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M34 44v22M34 66l24 6 2 14M26 50l24 14M50 50L26 64" fill="none" stroke="#17365d" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="82" cy="50" rx="17" ry="11" fill="#fff" stroke="#17365d" stroke-width="3.6"/><ellipse cx="82" cy="50" rx="9" ry="5.5" fill="none" stroke="#2e7d86" stroke-width="3"/><circle cx="122" cy="29" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M122 40v24M122 64l13 22M122 64l-7 22M122 47L99 50M122 47l13 14" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 82h18M116 76l8 6-8 6" fill="none" stroke="#2e7d86" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
comoAyudarme:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M18 84q-8-34 24-42 28-6 34 22 4 20-18 24H30q-9 0-12-4z" fill="#dceef7" stroke="#2e7d86" stroke-width="3.6" stroke-linejoin="round"/><circle cx="48" cy="31" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M40 33q4 4 8 0M52 33q4 4 8 0M43 43q6 5 12 0" fill="none" stroke="#17365d" stroke-width="3" stroke-linecap="round"/><path d="M48 43v20M48 63l24 7 3 16M48 50l24 12" fill="none" stroke="#17365d" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 52q18 12 38 4l-4 18q-20 4-34-6z" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2" stroke-linejoin="round"/><circle cx="112" cy="32" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M112 43q-2 18-14 28M98 71l24 5 8 10M104 86H86M112 50L84 62M112 50l15 13" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="63" r="5" fill="#fff6df" stroke="#17365d" stroke-width="3"/></svg>',
quieroEsto:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="26" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M42 38v26M42 64l-10 22M42 64l10 22M42 45l24 10M42 45l20 18" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="88" cy="52" r="24" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.6"/><path d="M88 28q2-12 14-14" fill="none" stroke="#3d8b5f" stroke-width="4.4" stroke-linecap="round"/><path d="M76 44q6 6 12 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="124" cy="80" r="9" fill="#dceef7" stroke="#7d93a8" stroke-width="2.8"/><text x="88" y="20" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
noQuiero:'<svg viewBox="0 0 140 100"><path d="M6 92h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="24" r="14" fill="#fff6df" stroke="#2e7d86" stroke-width="3.8"/><path d="M36 22q4-4 8 0M48 22q4-4 8 0M38 32q6-3 12 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M44 38v26M44 64l-16 24M44 64l14 24" fill="none" stroke="#17365d" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 46L74 38" fill="none" stroke="#17365d" stroke-width="7.6" stroke-linecap="round"/><g><circle cx="86" cy="34" r="17" fill="#fff" stroke="#d94f3d" stroke-width="4.4"/><path d="M80 24v16M86 22v18M92 24v16" stroke="#17365d" stroke-width="4.4" stroke-linecap="round"/><path d="M76 42q10 8 20 0" fill="none" stroke="#17365d" stroke-width="4" stroke-linecap="round"/></g><g opacity=".92"><rect x="108" y="62" width="24" height="22" rx="4" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.2"/><path d="M108 72h24M120 62v22" stroke="#c9a44a" stroke-width="2.8"/><circle cx="120" cy="73" r="15" fill="none" stroke="#d94f3d" stroke-width="3.6"/><path d="M110 84L130 62" stroke="#d94f3d" stroke-width="3.6" stroke-linecap="round"/></g></svg>',
ruidoEscena:'<svg viewBox="0 0 140 100"><path d="M6 92h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="8" y="30" width="26" height="42" rx="6" fill="#17365d"/><circle cx="21" cy="44" r="7" fill="#c9a44a"/><circle cx="21" cy="62" r="5" fill="#fff6df"/><path d="M42 36a20 20 0 010 30M52 28a30 30 0 010 46" fill="none" stroke="#d94f3d" stroke-width="4.4" stroke-linecap="round"/><circle cx="102" cy="30" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M102 43v23M102 66l-10 22M102 66l10 22M102 48L88 34M102 48l14-14" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M90 28q-4 6 0 12M114 28q4 6 0 12" fill="none" stroke="#2e7d86" stroke-width="5" stroke-linecap="round"/><text x="102" y="16" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
salirEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="84" y="8" width="46" height="82" rx="5" fill="#dceef7" stroke="#17365d" stroke-width="3.6"/><path d="M84 8l-16 10v64l16 8" fill="#fff6df" stroke="#17365d" stroke-width="3.2" stroke-linejoin="round"/><circle cx="76" cy="50" r="4" fill="#c9a44a"/><circle cx="107" cy="30" r="11" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2"/><circle cx="38" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M40 40v24M40 64l-14 22M40 64l16 20M40 46l18 10M40 46l-16 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M12 36h16M8 52h18" stroke="#bcd6e8" stroke-width="5" stroke-linecap="round"/><text x="107" y="84" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
soloEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="98" y="8" width="34" height="82" rx="5" fill="#dceef7" stroke="#17365d" stroke-width="3.8"/><rect x="106" y="18" width="18" height="24" rx="4" fill="#fff" stroke="#2e7d86" stroke-width="3"/><circle cx="106" cy="54" r="4" fill="#c9a44a"/><ellipse cx="42" cy="84" rx="34" ry="7" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3"/><circle cx="42" cy="31" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><circle cx="37" cy="30" r="2.6" fill="#17365d"/><circle cx="48" cy="30" r="2.6" fill="#17365d"/><path d="M36 39q7 6 14 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M42 43v22M42 65l-22 15M42 65l24 12M42 50l22 14M42 50l-18 13" fill="none" stroke="#17365d" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="58" y="68" width="18" height="18" rx="4" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><rect x="70" y="52" width="16" height="16" rx="4" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.2"/><circle cx="24" cy="74" r="10" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.2"/></svg>',
lavarManos:'<svg viewBox="0 0 140 100"><path d="M30 12h44v14H46" fill="none" stroke="#17365d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="12" r="8" fill="#c9a44a"/><path d="M46 34v16M60 34v22M74 34v16" stroke="#2e7d86" stroke-width="4.4" stroke-linecap="round"/><path d="M28 74q22-16 42-6 20-10 42 6-6 16-24 16H52q-18 0-24-16z" fill="#fff6df" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><circle cx="52" cy="62" r="7" fill="#dceef7" stroke="#2e7d86" stroke-width="2.8"/><circle cx="76" cy="56" r="6" fill="#dceef7" stroke="#2e7d86" stroke-width="2.8"/><circle cx="94" cy="66" r="5" fill="#dceef7" stroke="#2e7d86" stroke-width="2.6"/><text x="112" y="30" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
botellaEscena:'<svg viewBox="0 0 140 100"><path d="M58 22h24v14l8 12v40a8 8 0 01-8 8H58a8 8 0 01-8-8V48l8-12z" fill="#dceef7" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><rect x="56" y="8" width="28" height="14" rx="4" fill="#d94f3d" stroke="#a85b2a" stroke-width="3"/><path d="M96 14a22 22 0 0112 16M108 30l-2-10M108 30l-10 2" fill="none" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/><path d="M58 66h24" stroke="#2e7d86" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="80" r="7" fill="#fff" stroke="#2e7d86" stroke-width="2.8"/><text x="28" y="40" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
botonesEscena:'<svg viewBox="0 0 140 100"><path d="M48 14l22 12 22-12 22 20-16 12v48H42V46L26 34z" fill="#fff" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><path d="M70 26v68" stroke="#c9a44a" stroke-width="3.4"/><circle cx="70" cy="44" r="8" fill="#fdf3d7" stroke="#17365d" stroke-width="3.2"/><circle cx="67" cy="41" r="1.8" fill="#17365d"/><circle cx="73" cy="41" r="1.8" fill="#17365d"/><circle cx="67" cy="47" r="1.8" fill="#17365d"/><circle cx="73" cy="47" r="1.8" fill="#17365d"/><circle cx="70" cy="70" r="6" fill="#dceef7" stroke="#2e7d86" stroke-width="3"/><text x="118" y="84" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
mochilaEscena:'<svg viewBox="0 0 140 100"><path d="M42 34a28 24 0 0156 0v52a8 8 0 01-8 8H50a8 8 0 01-8-8z" fill="#bcd6e8" stroke="#17365d" stroke-width="3.6"/><path d="M56 16a14 10 0 0128 0" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round"/><rect x="54" y="56" width="32" height="28" rx="6" fill="#fff" stroke="#17365d" stroke-width="3.2"/><path d="M42 44h56" stroke="#c9a44a" stroke-width="4"/><rect x="60" y="30" width="20" height="16" rx="3" fill="#fdf3d7" stroke="#a87b1f" stroke-width="2.8"/><text x="112" y="36" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
cocinaEscena:'<svg viewBox="0 0 140 100"><path d="M34 52h72l-6 38H40z" fill="#dceef7" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><path d="M28 52h84" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><path d="M22 60q-12 4 0 14M118 60q12 4 0 14" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round"/><path d="M52 40q-8-10 0-20M72 42q-8-12 0-24M92 40q-8-10 0-20" fill="none" stroke="#2e7d86" stroke-width="4.4" stroke-linecap="round"/><circle cx="70" cy="72" r="8" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3"/><text x="122" y="28" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
paredEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="104" y="8" width="28" height="82" fill="#dceef7" stroke="#17365d" stroke-width="3.6"/><path d="M104 32h28M104 56h28M118 8v24M118 56v34" stroke="#bcd6e8" stroke-width="3.4"/><circle cx="46" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M50 40l14 20M64 60l-24 26M64 60l6 28M54 46l44-10M56 54l42 2" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><text x="24" y="26" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
cojinEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="26" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M46 38v26M46 64l-10 22M46 64l10 22M46 45l26 10M46 45l22 20" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="70" y="34" width="48" height="48" rx="16" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.8" transform="rotate(8 94 58)"/><path d="M94 66s-14-9-14-18a8 8 0 0114-4 8 8 0 0114 4c0 9-14 18-14 18z" fill="#f6c9b8" stroke="#c0392b" stroke-width="2.8"/><text x="124" y="24" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
comerEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M42 40v24M42 64l-10 22M42 64l12 20M42 46l28 8" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="66" y="64" width="58" height="8" rx="4" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><path d="M74 72v14M116 72v14" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="95" cy="52" r="15" fill="#fff" stroke="#17365d" stroke-width="3.4"/><circle cx="95" cy="52" r="8" fill="none" stroke="#2e7d86" stroke-width="2.8"/><path d="M70 54l-8-14" stroke="#c9a44a" stroke-width="4.4" stroke-linecap="round"/><text x="122" y="28" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
aguaEscena:'<svg viewBox="0 0 140 100"><path d="M50 14h44l-6 76a8 8 0 01-8 8H64a8 8 0 01-8-8z" fill="#fff" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><path d="M54 42h36l-4 48a8 8 0 01-8 7H66a8 8 0 01-8-7z" fill="#bcd6e8"/><path d="M54 42q9-7 18 0t18 0" fill="none" stroke="#2e7d86" stroke-width="4" stroke-linecap="round"/><path d="M104 22q10 14 0 22-10-8 0-22z" fill="#dceef7" stroke="#2e7d86" stroke-width="3"/><text x="30" y="44" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
servirEscena:'<svg viewBox="0 0 140 100"><path d="M14 78h112" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="62" r="24" fill="#fff" stroke="#17365d" stroke-width="3.6"/><circle cx="88" cy="62" r="13" fill="none" stroke="#2e7d86" stroke-width="3"/><path d="M20 30q34-18 58 8" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><ellipse cx="76" cy="42" rx="16" ry="9" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.2" transform="rotate(24 76 42)"/><path d="M64 54q4 8 12 8" fill="none" stroke="#c9a44a" stroke-width="3.4" stroke-linecap="round"/><text x="28" y="72" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
telefonoEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M44 40v24M44 64l-10 22M44 64l10 22M44 46l18-14M44 46l-14 14" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="64" y="14" width="20" height="36" rx="6" fill="#17365d" stroke="#c9a44a" stroke-width="2.8"/><path d="M96 30q10 10 0 22M108 20q16 16 0 34" fill="none" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/><circle cx="74" cy="42" r="3" fill="#fff6df"/><text x="122" y="84" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
estoyAqui:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M10 82q28-14 52 0t52 0" fill="none" stroke="#bcd6e8" stroke-width="5" stroke-linecap="round"/><path d="M96 8a30 30 0 0130 30c0 22-30 48-30 48S66 60 66 38A30 30 0 0196 8z" fill="#fbe9e4" stroke="#c0392b" stroke-width="3.8" stroke-linejoin="round"/><circle cx="96" cy="38" r="13" fill="#fff" stroke="#c0392b" stroke-width="3.6"/><text x="96" y="44" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text><circle cx="38" cy="32" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M38 45v22M38 67l-11 19M38 67l12 19M38 52l22-20M38 52l-18 12" fill="none" stroke="#17365d" stroke-width="7.4" stroke-linecap="round"/><path d="M62 24q7 6 4 15M70 18q10 9 6 22" fill="none" stroke="#c9a44a" stroke-width="3.8" stroke-linecap="round"/></svg>',
planEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="44" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M34 55v13M34 68l20 6 2 12M34 60l16 8" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="14" y="66" width="46" height="9" rx="4" fill="#bcd6e8" stroke="#17365d" stroke-width="3"/><rect x="66" y="16" width="42" height="58" rx="8" fill="#fff3d6" stroke="#c9a44a" stroke-width="3.6"/><path d="M76 32l5 5 9-10M76 50l5 5 9-10" fill="none" stroke="#2e7d86" stroke-width="3.6" stroke-linecap="round"/><path d="M94 32h8M94 50h8M76 66h26" stroke="#17365d" stroke-width="3.6" stroke-linecap="round"/><circle cx="124" cy="40" r="9" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M124 49v17M124 66l-7 20M124 66l7 20M124 54l-14 6" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/></svg>',
suaveEscena:'<svg viewBox="0 0 140 100"><circle cx="34" cy="42" r="23" fill="#fff6df" stroke="#17365d" stroke-width="3.8"/><circle cx="108" cy="42" r="23" fill="#fff6df" stroke="#2e7d86" stroke-width="3.8"/><circle cx="27" cy="38" r="3" fill="#17365d"/><circle cx="42" cy="38" r="3" fill="#17365d"/><ellipse cx="48" cy="54" rx="5" ry="7" fill="#fff" stroke="#17365d" stroke-width="3"/><path d="M94 40q5 5 10 0M110 40q5 5 10 0" fill="none" stroke="#17365d" stroke-width="3.4" stroke-linecap="round"/><path d="M96 56q12 10 24 0" fill="none" stroke="#17365d" stroke-width="3.8" stroke-linecap="round"/><path d="M59 42a10 10 0 010 14M67 37a17 17 0 010 24M75 32a24 24 0 010 34" fill="none" stroke="#2e7d86" stroke-width="3.8" stroke-linecap="round"/><path d="M10 92q24-18 48 0M84 92q24-18 48 0" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/></svg>',
calmaEscena:'<svg viewBox="0 0 64 56"><circle cx="32" cy="24" r="17" fill="#dcebf7" stroke="#1d4066" stroke-width="2.8"/><path d="M23 23q3 3 6 0M35 23q3 3 6 0M27 31q5 4 10 0" fill="none" stroke="#1d4066" stroke-width="2.4" stroke-linecap="round"/><path d="M32 41l-3 5h6z" fill="#fff" stroke="#c9a44a" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 51q11-5 22 0t22 0" fill="none" stroke="#c9a44a" stroke-width="2.6" stroke-linecap="round"/></svg>',
vozEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="30" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M40 43v21M40 64l-10 22M40 64l10 22M40 50l18-6" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M66 18h52a10 10 0 0110 10v26a10 10 0 01-10 10H88L70 80V64h-4a10 10 0 01-10-10V28a10 10 0 0110-10z" fill="#fff" stroke="#17365d" stroke-width="3.6"/><path d="M72 34q6-6 12 0M72 48q6-6 12 0M96 34q6-6 12 0" fill="none" stroke="#c9a44a" stroke-width="3.6" stroke-linecap="round"/><text x="92" y="52" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
felizEscena:'<svg viewBox="0 0 140 100"><circle cx="70" cy="48" r="36" fill="#fff6df" stroke="#c9a44a" stroke-width="3.8"/><circle cx="56" cy="40" r="4" fill="#17365d"/><circle cx="84" cy="40" r="4" fill="#17365d"/><path d="M52 58q18 18 36 0" fill="none" stroke="#17365d" stroke-width="4.4" stroke-linecap="round"/><circle cx="44" cy="54" r="7" fill="#f6c9b8"/><circle cx="96" cy="54" r="7" fill="#f6c9b8"/><path d="M70 4v8M28 14l6 6M112 14l-6 6" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/></svg>',
tristeEscena:'<svg viewBox="0 0 140 100"><circle cx="70" cy="48" r="36" fill="#e3ecf7" stroke="#17365d" stroke-width="3.8"/><path d="M48 36q8-6 16 0M76 36q8-6 16 0" fill="none" stroke="#17365d" stroke-width="3.6" stroke-linecap="round"/><circle cx="56" cy="44" r="3.6" fill="#17365d"/><circle cx="84" cy="44" r="3.6" fill="#17365d"/><path d="M54 70q16-14 32 0" fill="none" stroke="#17365d" stroke-width="4.2" stroke-linecap="round"/><path d="M48 52q6 10 0 16-6-6 0-16zM92 52q6 10 0 16-6-6 0-16z" fill="#bcd6e8" stroke="#2e7d86" stroke-width="2.6"/></svg>',
enfadadoEscena:'<svg viewBox="0 0 140 100"><circle cx="70" cy="48" r="36" fill="#fbe9e4" stroke="#c0392b" stroke-width="3.8"/><path d="M44 32l20 10M96 32L76 42" stroke="#17365d" stroke-width="4.6" stroke-linecap="round"/><circle cx="56" cy="48" r="3.8" fill="#17365d"/><circle cx="84" cy="48" r="3.8" fill="#17365d"/><path d="M54 72h32" stroke="#17365d" stroke-width="4.4" stroke-linecap="round"/><circle cx="42" cy="60" r="8" fill="#f0a08e"/><circle cx="98" cy="60" r="8" fill="#f0a08e"/><path d="M34 16q6-8 14-6M106 16q-6-8-14-6" fill="none" stroke="#d94f3d" stroke-width="4" stroke-linecap="round"/></svg>',
colegioEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="36" y="30" width="68" height="58" fill="#fff" stroke="#17365d" stroke-width="3.6"/><path d="M28 32L70 10l42 22" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 10V0M70 0l16 5-16 5" fill="#d9a83c" stroke="#a87b1f" stroke-width="2.4" stroke-linejoin="round"/><rect x="60" y="56" width="20" height="32" rx="3" fill="#dcebf7" stroke="#17365d" stroke-width="3"/><rect x="44" y="40" width="12" height="12" fill="#bcd6e8" stroke="#17365d" stroke-width="2.6"/><rect x="84" y="40" width="12" height="12" fill="#bcd6e8" stroke="#17365d" stroke-width="2.6"/><circle cx="24" cy="58" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M24 66v12M24 78l-6 10M24 78l7 10" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round"/><rect x="8" y="62" width="12" height="16" rx="4" fill="#d9a83c" stroke="#a87b1f" stroke-width="2.6"/><circle cx="118" cy="58" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M118 66v12M118 78l-7 10M118 78l6 10" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round"/><rect x="122" y="62" width="12" height="16" rx="4" fill="#2e7d86" stroke="#17365d" stroke-width="2.6"/></svg>',
parqueEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="34" r="25" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.8"/><path d="M36 54v34M36 68l-12-10M36 64l12-12" fill="none" stroke="#8a6d1f" stroke-width="6.4" stroke-linecap="round"/><path d="M78 24v52M122 24v52M78 24h44" stroke="#17365d" stroke-width="5.4" stroke-linecap="round"/><path d="M100 24v26" stroke="#17365d" stroke-width="4"/><rect x="86" y="50" width="28" height="8" rx="4" fill="#d9a83c" stroke="#a87b1f" stroke-width="2.8"/><circle cx="100" cy="38" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M100 46v6" stroke="#17365d" stroke-width="5" stroke-linecap="round"/></svg>',
banoEscena:'<svg viewBox="0 0 140 100"><path d="M8 92h124" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="34" y="12" width="34" height="30" rx="6" fill="#fff" stroke="#17365d" stroke-width="3.6"/><path d="M40 42h52q0 26-26 26H52q-12 0-12-14z" fill="#dceef7" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><ellipse cx="66" cy="44" rx="26" ry="7" fill="#fff" stroke="#2e7d86" stroke-width="3"/><path d="M52 68v20M84 68v20" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="51" cy="24" r="4" fill="#c9a44a"/><path d="M104 30q10 14 0 22-10-8 0-22z" fill="#dceef7" stroke="#2e7d86" stroke-width="3"/><text x="112" y="82" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
descansoEscena:'<svg viewBox="0 0 140 100"><path d="M8 88h124" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="16" y="34" width="14" height="52" rx="6" fill="#bcd6e8" stroke="#17365d" stroke-width="3.4"/><rect x="16" y="62" width="108" height="16" rx="7" fill="#fff" stroke="#17365d" stroke-width="3.4"/><path d="M52 62q36-16 72 0v16H52z" fill="#dceef7" stroke="#2e7d86" stroke-width="3.2"/><circle cx="42" cy="54" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.2"/><path d="M37 55q4 3 8 0" fill="none" stroke="#17365d" stroke-width="2.8" stroke-linecap="round"/><path d="M96 22h16l-16 14h16" fill="none" stroke="#c9a44a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="124" y="20" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
auricularesEscena:'<svg viewBox="0 0 140 100"><circle cx="70" cy="42" r="26" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M58 44q5 5 10 0M74 44q5 5 10 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M60 58q10 8 20 0" fill="none" stroke="#17365d" stroke-width="3.4" stroke-linecap="round"/><path d="M40 46a30 30 0 0160 0" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="30" y="42" width="18" height="30" rx="8" fill="#bcd6e8" stroke="#17365d" stroke-width="3.4"/><rect x="92" y="42" width="18" height="30" rx="8" fill="#bcd6e8" stroke="#17365d" stroke-width="3.4"/><path d="M44 88q26-12 52 0" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><text x="118" y="26" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
abrazoEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><circle cx="88" cy="28" r="12" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M52 40v24M52 64l-10 22M52 64l10 22M88 40v24M88 64l-10 22M88 64l10 22" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M52 46q18 14 36 2M88 46q-18 14-36 2" fill="none" stroke="#2e7d86" stroke-width="6" stroke-linecap="round"/><path d="M70 22s-8-6-8-11a5 5 0 018-3 5 5 0 018 3c0 5-8 11-8 11z" fill="#d9a83c"/><text x="70" y="92" text-anchor="middle" font-size="12" fill="#c9a44a" font-weight="800">∞</text></svg>',
graciasEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M42 40v24M42 64l-10 22M42 64l10 22M42 46l26 8" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="42" r="10" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.2"/><circle cx="76" cy="52" r="8" fill="#fbe9e4" stroke="#c0392b" stroke-width="2.8"/><circle cx="96" cy="52" r="8" fill="#fbe9e4" stroke="#c0392b" stroke-width="2.8"/><path d="M86 58v26" stroke="#3d8b5f" stroke-width="5" stroke-linecap="round"/><circle cx="116" cy="28" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M116 39v25M116 64l-9 22M116 64l9 22M116 46l-18 8" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><text x="70" y="18" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
gustaEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="30" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M60 34q5 5 10 0" fill="none" stroke="#17365d" stroke-width="0"/><path d="M42 43v21M42 64l-10 22M42 64l10 22M42 49l26 10M42 49l22 18" fill="none" stroke="#17365d" stroke-width="7.4" stroke-linecap="round"/><circle cx="92" cy="56" r="26" fill="#dceef7" stroke="#17365d" stroke-width="3.8"/><path d="M70 42q22 14 44 0M70 70q22-14 44 0" fill="none" stroke="#2e7d86" stroke-width="3.4"/><path d="M92 24s-10-8-10-14a6 6 0 0110-4 6 6 0 0110 4c0 6-10 14-10 14z" fill="#d94f3d"/></svg>',
frioEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M66 40v24M66 64l-10 22M66 64l10 22M52 46q14 12 28 2M80 44q-14 14-28 4" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M24 24v28M12 38h24M16 28l16 20M32 28L16 48M112 18v24M102 30h20M105 22l14 16M119 22l-14 16" stroke="#2e7d86" stroke-width="3.6" stroke-linecap="round"/><text x="104" y="78" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
calorEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="30" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M58 42v22M58 64l-10 22M58 64l10 22M58 48l20-12M58 48l-16 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="108" cy="30" r="16" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.6"/><path d="M108 6v8M84 14l6 6M132 14l-6 6M80 30h8M128 30h8" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/><path d="M92 66q6-8 12 0M92 80q6-8 12 0" fill="none" stroke="#d94f3d" stroke-width="3.6" stroke-linecap="round"/><text x="30" y="26" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
cansadoEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="30" y="56" width="58" height="11" rx="5" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><path d="M38 67v19M80 67v19M32 56V36" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="32" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M54 34q4 3 8 0M66 34q4 3 8 0" fill="none" stroke="#17365d" stroke-width="3" stroke-linecap="round"/><ellipse cx="64" cy="42" rx="5" ry="7" fill="#fff" stroke="#17365d" stroke-width="2.8"/><path d="M62 44v12M62 56l24 8 2 22M62 50l16 10" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M104 24h14l-14 12h14" fill="none" stroke="#c9a44a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="122" y="58" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
nerviosoEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="30" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M58 26q6-5 12 0M72 26q6-5 12 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><circle cx="63" cy="33" r="2.8" fill="#17365d"/><circle cx="79" cy="33" r="2.8" fill="#17365d"/><path d="M62 46q8-6 16 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M70 43v21M70 64l-12 22M70 64l12 22M70 50l-22 10M70 50l22 10" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M30 30l6 8-6 8M110 30l-6 8 6 8M26 62l6 8-6 8M114 62l-6 8 6 8" fill="none" stroke="#d94f3d" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><text x="70" y="16" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
esperarEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="12" y="56" width="54" height="11" rx="5" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><path d="M20 67v19M58 67v19" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="42" cy="30" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M42 41v15M42 56l22 8 2 22M42 47l16 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="104" cy="40" r="24" fill="#fff" stroke="#17365d" stroke-width="3.8"/><path d="M104 40V24M104 40l11 8" stroke="#2e7d86" stroke-width="4.4" stroke-linecap="round"/></svg>',
genteEscena:'<svg viewBox="0 0 140 100"><path d="M4 92h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="34" r="11" fill="#fff6df" stroke="#7d93a8" stroke-width="3"/><circle cx="58" cy="28" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><circle cx="90" cy="34" r="11" fill="#fff6df" stroke="#7d93a8" stroke-width="3"/><circle cx="118" cy="28" r="10" fill="#fff6df" stroke="#7d93a8" stroke-width="3"/><path d="M28 45v22M28 67l-8 20M28 67l8 20M58 40v26M58 66l-10 22M58 66l10 22M90 45v22M90 67l-8 20M90 67l8 20M118 38v24M118 62l-8 24M118 62l8 24" fill="none" stroke="#17365d" stroke-width="6.4" stroke-linecap="round"/><text x="70" y="16" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
lucesEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="102" cy="28" r="16" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.8"/><path d="M102 4v8M76 12l6 7M128 12l-6 7M72 28h9M123 28h9M80 50l6-6M124 50l-6-6" stroke="#c9a44a" stroke-width="4.2" stroke-linecap="round"/><circle cx="42" cy="34" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M42 46v20M42 66l-10 20M42 66l10 20M42 50l-14-16M42 50l16-14" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M32 32q4 4 8 0M46 32q4 4 8 0" fill="none" stroke="#17365d" stroke-width="3" stroke-linecap="round"/><text x="70" y="84" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
rinconEscena:'<svg viewBox="0 0 140 100"><path d="M8 90V12h62M132 90V12H92" fill="none" stroke="#bcd6e8" stroke-width="7" stroke-linecap="round"/><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><ellipse cx="58" cy="86" rx="42" ry="7" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3"/><path d="M24 82q-8-34 24-42 30-7 38 20 6 22-20 26H36q-9 0-12-4z" fill="#dceef7" stroke="#2e7d86" stroke-width="3.6" stroke-linejoin="round"/><circle cx="56" cy="32" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M48 34q4 4 8 0M60 34q4 4 8 0M50 44q6 5 12 0" fill="none" stroke="#17365d" stroke-width="3" stroke-linecap="round"/><path d="M56 44v18M56 62l22 7 3 15M56 50l18 10" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 52l22-6 4 20-22 6zM79 49l4 20" fill="#fff" stroke="#17365d" stroke-width="3.2" stroke-linejoin="round"/><path d="M34 58q20 12 42 5l-5 19q-22 4-37-7z" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2" stroke-linejoin="round"/><path d="M116 90V48M104 90h24" stroke="#17365d" stroke-width="5.6" stroke-linecap="round"/><path d="M102 48l7-22h14l7 22z" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.4" stroke-linejoin="round"/><circle cx="116" cy="42" r="5" fill="#c9a44a"/></svg>',
cojinPerfil:'<svg viewBox="0 0 140 100"><rect x="34" y="18" width="72" height="64" rx="20" fill="#fdf3d7" stroke="#c9a44a" stroke-width="4" transform="rotate(-5 70 50)"/><path d="M70 68s-20-13-20-26a11 11 0 0120-5 11 11 0 0120 5c0 13-20 26-20 26z" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.2"/><path d="M20 42q-8 10 0 22M120 42q8 10 0 22" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/></svg>',
musicaEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="30" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M44 42v22M44 64l-10 22M44 64l10 22M44 48l18-8M44 48l-14 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M92 62V24l30-8v38" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="82" cy="66" rx="11" ry="8" fill="#c9a44a" stroke="#a87b1f" stroke-width="3"/><ellipse cx="112" cy="58" rx="11" ry="8" fill="#2e7d86" stroke="#17365d" stroke-width="3"/><text x="70" y="18" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
cuentoEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="30" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><circle cx="106" cy="30" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M34 41v23M34 64l-9 22M34 64l9 22M106 41v23M106 64l-9 22M106 64l9 22" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M70 34C62 26 52 24 42 26v44c10-2 20 0 28 8 8-8 18-10 28-8V26c-10-2-20 0-28 8zM70 34v44" fill="#fff" stroke="#17365d" stroke-width="3.4" stroke-linejoin="round"/><path d="M70 56s-8-6-8-11a5 5 0 018-3 5 5 0 018 3c0 5-8 11-8 11z" fill="#d9a83c"/><text x="70" y="18" text-anchor="middle" font-size="13" fill="#c9a44a" font-weight="800">∞</text></svg>',
toEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><rect x="30" y="62" width="80" height="9" rx="4" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><path d="M40 71v15M100 71v15" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="30" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M48 41v21M48 62l-9 24M48 62l11 22M48 47l24 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M74 42h28v20H74zM88 42v20M74 52h28" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.2"/><circle cx="81" cy="47" r="3.4" fill="#d94f3d"/><circle cx="95" cy="57" r="3.4" fill="#2e7d86"/><text x="118" y="28" text-anchor="middle" font-size="14" fill="#c9a44a" font-weight="800">∞</text></svg>',
lockEscena:'<svg viewBox="0 0 140 100"><rect x="38" y="42" width="64" height="50" rx="12" fill="#17365d" stroke="#c9a44a" stroke-width="3.6"/><path d="M52 42V30a18 18 0 0136 0v12" fill="none" stroke="#17365d" stroke-width="8" stroke-linecap="round"/><circle cx="70" cy="62" r="8" fill="#fff6df"/><path d="M70 66v12" stroke="#fff6df" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="84" r="3.4" fill="#c9a44a"/><circle cx="70" cy="84" r="3.4" fill="#c9a44a"/><circle cx="88" cy="84" r="3.4" fill="#c9a44a"/><text x="118" y="34" text-anchor="middle" font-size="15" fill="#c9a44a" font-weight="800">∞</text></svg>',
sosAyudaEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="34" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M52 47v19M52 66l-11 20M52 66l11 20M52 52L30 32M52 52l22-20" fill="none" stroke="#17365d" stroke-width="7.6" stroke-linecap="round"/><path d="M88 66a22 22 0 0144 0z" fill="#d94f3d" stroke="#a85b2a" stroke-width="3.6"/><rect x="84" y="66" width="52" height="10" rx="5" fill="#a85b2a"/><path d="M110 34V20M92 40l-10-10M128 40l10-10" stroke="#d94f3d" stroke-width="4.6" stroke-linecap="round"/></svg>',
siEscena:'<svg viewBox="0 0 140 100"><circle cx="52" cy="42" r="28" fill="#fff6df" stroke="#2e7d86" stroke-width="3.8"/><path d="M38 40q5 5 10 0M56 40q5 5 10 0" fill="none" stroke="#17365d" stroke-width="3.4" stroke-linecap="round"/><path d="M38 54q14 14 28 0" fill="none" stroke="#17365d" stroke-width="4.2" stroke-linecap="round"/><path d="M52 72v12" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="104" cy="42" r="24" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.8"/><path d="M92 44l9 9 17-20" fill="none" stroke="#2e7d86" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
emocionesCat:'<svg viewBox="0 0 140 100"><circle cx="36" cy="46" r="26" fill="#fff6df" stroke="#c9a44a" stroke-width="3.6"/><circle cx="28" cy="40" r="3" fill="#17365d"/><circle cx="44" cy="40" r="3" fill="#17365d"/><path d="M26 54q10 10 20 0" fill="none" stroke="#17365d" stroke-width="3.8" stroke-linecap="round"/><circle cx="82" cy="34" r="21" fill="#e3ecf7" stroke="#17365d" stroke-width="3.4"/><path d="M72 46q10-8 20 0" fill="none" stroke="#17365d" stroke-width="3.4" stroke-linecap="round"/><path d="M66 36q4 8 0 12-4-4 0-12z" fill="#bcd6e8" stroke="#2e7d86" stroke-width="2.4"/><circle cx="104" cy="70" r="21" fill="#fbe9e4" stroke="#c0392b" stroke-width="3.4"/><path d="M92 60l10 6M116 60l-10 6" stroke="#17365d" stroke-width="3.8" stroke-linecap="round"/><path d="M96 80h16" stroke="#17365d" stroke-width="3.8" stroke-linecap="round"/></svg>',
lugaresCat:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M8 52L34 28l26 24M16 48v36h36V48" fill="#fff" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><rect x="28" y="62" width="12" height="22" fill="#dcebf7" stroke="#17365d" stroke-width="2.8"/><circle cx="86" cy="36" r="20" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.4"/><path d="M86 52v34M86 66l-10-9M86 62l10-10" fill="none" stroke="#8a6d1f" stroke-width="5.4" stroke-linecap="round"/><rect x="108" y="44" width="26" height="40" fill="#fff" stroke="#17365d" stroke-width="3.2"/><path d="M104 46l17-12 17 12" fill="none" stroke="#17365d" stroke-width="4" stroke-linejoin="round"/><rect x="117" y="62" width="9" height="22" fill="#dcebf7" stroke="#17365d" stroke-width="2.6"/></svg>',
personasCat:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="34" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><circle cx="70" cy="26" r="15" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><circle cx="106" cy="34" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M34 47v20M34 67l-9 19M34 67l9 19M70 41v25M70 66l-10 20M70 66l10 20M106 47v20M106 67l-9 19M106 67l9 19M46 52l12 6M94 52l-12 6" fill="none" stroke="#17365d" stroke-width="6.6" stroke-linecap="round"/></svg>',
necesidadesCat:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M14 26h30l-4 52a7 7 0 01-7 7h-8a7 7 0 01-7-7z" fill="#fff" stroke="#17365d" stroke-width="3.4"/><path d="M17 48h24l-3 30a7 7 0 01-7 6h-4a7 7 0 01-7-6z" fill="#bcd6e8"/><circle cx="76" cy="58" r="24" fill="#fff" stroke="#17365d" stroke-width="3.6"/><circle cx="70" cy="52" r="9" fill="#f6c9b8" stroke="#c0392b" stroke-width="2.8"/><path d="M70 43q2-7 9-8" fill="none" stroke="#3d8b5f" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="86" cy="66" rx="10" ry="6" fill="#fdf3d7" stroke="#a87b1f" stroke-width="2.8"/><rect x="106" y="58" width="28" height="24" rx="10" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><path d="M112 58a8 8 0 0116 0" fill="none" stroke="#17365d" stroke-width="4"/></svg>',
calmadoCara:'<svg viewBox="0 0 140 100"><circle cx="70" cy="48" r="36" fill="#eef7fb" stroke="#2e7d86" stroke-width="3.8"/><path d="M48 44q7 6 14 0M78 44q7 6 14 0" fill="none" stroke="#17365d" stroke-width="3.8" stroke-linecap="round"/><path d="M56 62q14 10 28 0" fill="none" stroke="#17365d" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="56" r="6" fill="#f6c9b8"/><circle cx="96" cy="56" r="6" fill="#f6c9b8"/><path d="M30 24q-6 10 0 20M110 24q6 10 0 20" fill="none" stroke="#bcd6e8" stroke-width="4" stroke-linecap="round"/></svg>',
comidaEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="56" r="34" fill="#fff" stroke="#17365d" stroke-width="3.8"/><circle cx="58" cy="48" r="13" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.2"/><path d="M58 35q2-9 11-10" fill="none" stroke="#3d8b5f" stroke-width="4" stroke-linecap="round"/><ellipse cx="84" cy="64" rx="15" ry="9" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.2"/><path d="M76 60l5 5M86 58l5 5" stroke="#a87b1f" stroke-width="2.8" stroke-linecap="round"/><path d="M88 38l14 16-8 4z" fill="#f0a35e" stroke="#c96a2b" stroke-width="3" stroke-linejoin="round"/><path d="M102 38q8-8 14-6M100 44q10-4 14 2" fill="none" stroke="#3d8b5f" stroke-width="3.6" stroke-linecap="round"/></svg>',
mamaEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="28" r="13" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M33 28a13 13 0 0126 0v18h-7V30H40v16h-7z" fill="#17365d"/><path d="M46 41l-14 34h28z" fill="#2e7d86" stroke="#17365d" stroke-width="3.2" stroke-linejoin="round"/><path d="M40 75l-6 12M52 75l6 12M46 48l26 12M46 48l-16 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="94" cy="48" r="10" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M94 58v14M94 72l-8 14M94 72l8 14M94 62L74 58" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/></svg>',
papaEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="28" r="13" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M33 26a13 13 0 0126 0z" fill="#17365d"/><rect x="34" y="41" width="24" height="24" rx="6" fill="#17365d"/><path d="M40 65l-4 22M52 65l4 22M46 48l26 12M46 48l-16 12" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><circle cx="94" cy="48" r="10" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M94 58v14M94 72l-8 14M94 72l8 14M94 62L74 58" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/></svg>',
familiaEscena:'<svg viewBox="0 0 64 56"><circle cx="20" cy="20" r="10" fill="#fff" stroke="#1d4066" stroke-width="2.6"/><circle cx="44" cy="20" r="10" fill="#fff" stroke="#1d4066" stroke-width="2.6"/><path d="M17 19q3 3 6 0M41 19q3 3 6 0M6 48q2-14 14-14t14 14M30 48q2-14 14-14t14 14" fill="none" stroke="#1d4066" stroke-width="2.6" stroke-linecap="round"/><path d="M32 42c-6-5-9-7-9-11a5 5 0 019-3a5 5 0 019 3c0 4-3 6-9 11z" fill="#f7ead0" stroke="#c9a44a" stroke-width="2.4"/></svg>',
tarjetaEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="34" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M30 45v21M30 66l-9 20M30 66l9 20M30 50l26-8" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="56" y="24" width="52" height="38" rx="8" fill="#fff" stroke="#17365d" stroke-width="3.6"/><circle cx="72" cy="40" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M86 34h16M86 46h16M64 56h36" stroke="#c9a44a" stroke-width="3.6" stroke-linecap="round"/><circle cx="124" cy="38" r="9" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M124 47v19M124 66l-7 20M124 66l7 20" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round"/></svg>',
pasaporteEscena:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M70 24C60 14 46 12 32 14v68c14-2 28 0 38 10 10-10 24-12 38-10V14c-14-2-28 0-38 10zM70 24v68" fill="#fff" stroke="#17365d" stroke-width="3.6" stroke-linejoin="round"/><circle cx="52" cy="42" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M38 68q4-14 14-14t14 14" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round"/><path d="M82 38h18M82 52h18M82 66h12" stroke="#c9a44a" stroke-width="3.8" stroke-linecap="round"/></svg>',
ahoraEscena:'<svg viewBox="0 0 140 72"><path d="M4 68h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="17" r="9" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2"/><path d="M20 2v5M5 17h5M9 6l4 4M31 6l-4 4" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><ellipse cx="22" cy="50" rx="18" ry="13" fill="#fff" stroke="#17365d" stroke-width="3.8"/><ellipse cx="22" cy="50" rx="9.5" ry="6.5" fill="none" stroke="#2e7d86" stroke-width="3.2"/><path d="M43 40h11M48 32l8 8-8 8" fill="none" stroke="#c9a44a" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="60" y="14" width="28" height="50" rx="12" fill="#bcd6e8" stroke="#17365d" stroke-width="3.8"/><path d="M67 14a7 7 0 0114 0M60 35h28" fill="none" stroke="#17365d" stroke-width="3.6"/><rect x="66" y="42" width="16" height="15" rx="5" fill="#fff" stroke="#2e7d86" stroke-width="3.2"/><path d="M91 40h11M96 32l8 8-8 8" fill="none" stroke="#c9a44a" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 5a12 12 0 102 22 15 15 0 01-2-22z" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2"/><rect x="104" y="52" width="34" height="14" rx="7" fill="#bcd6e8" stroke="#17365d" stroke-width="3.6"/><path d="M104 52V36" stroke="#17365d" stroke-width="6" stroke-linecap="round"/><circle cx="113" cy="45" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M119 52q8-7 19 0" fill="none" stroke="#2e7d86" stroke-width="4.2" stroke-linecap="round"/></svg>',
dameEspacio:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="26" r="14" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M70 40v24M70 64l-11 22M70 64l11 22M70 47l-22 6M70 47l22 6" fill="none" stroke="#17365d" stroke-width="7.6" stroke-linecap="round"/><ellipse cx="70" cy="88" rx="42" ry="6" fill="none" stroke="#c9a44a" stroke-width="3.2" stroke-dasharray="6 5"/><circle cx="10" cy="44" r="6" fill="#fff6df" stroke="#7d93a8" stroke-width="3.6"/><path d="M10 50v14M10 64l-6 16M10 64l6 16" fill="none" stroke="#7d93a8" stroke-width="4.4" stroke-linecap="round"/><circle cx="130" cy="44" r="6" fill="#fff6df" stroke="#7d93a8" stroke-width="3.6"/><path d="M130 50v14M130 64l6 16M130 64l-6 16" fill="none" stroke="#7d93a8" stroke-width="4.4" stroke-linecap="round"/></svg>',
molestaCat:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="40" r="14" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M58 42q5 5 10 0M74 42q5 5 10 0" fill="none" stroke="#17365d" stroke-width="3.2" stroke-linecap="round"/><path d="M70 54v16M70 70l-10 16M70 70l10 16M70 58L52 44M70 58l18-14" fill="none" stroke="#17365d" stroke-width="7.4" stroke-linecap="round"/><rect x="6" y="30" width="24" height="40" rx="6" fill="#17365d"/><circle cx="18" cy="44" r="6" fill="#c9a44a"/><path d="M38 38a18 18 0 010 28" fill="none" stroke="#d94f3d" stroke-width="4.2" stroke-linecap="round"/><circle cx="114" cy="26" r="15" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.6"/><path d="M114 4v7M92 12l5 6M136 12l-5 6" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/></svg>',
llamarFamilia:'<svg viewBox="0 0 140 100"><path d="M6 90h128" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="32" r="12" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M36 44v20M36 64l-10 22M36 64l10 22M36 50l20-16" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="54" y="16" width="18" height="34" rx="6" fill="#17365d" stroke="#c9a44a" stroke-width="2.8"/><path d="M82 22h44a8 8 0 018 8v24a8 8 0 01-8 8H98l-14 14V62h-2a8 8 0 01-8-8V30a8 8 0 018-8z" fill="#fff" stroke="#17365d" stroke-width="3.2"/><circle cx="96" cy="40" r="7" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><circle cx="116" cy="40" r="7" fill="#fff6df" stroke="#17365d" stroke-width="3.4"/><path d="M96 47v9M116 47v9" stroke="#17365d" stroke-width="4.6" stroke-linecap="round"/></svg>',
tiempoEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="29" r="11" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M30 40q3 16 16 24M38 72l-18 14M46 64l12 20M36 50l22 20" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 86h28q10 0 10-7-12-3-20-9l-8 7q-10 1-10 9z" fill="#bcd6e8" stroke="#17365d" stroke-width="3.4" stroke-linejoin="round"/><path d="M66 16h28M66 84h28M70 16v10l10 14L70 54v30M90 16v10L80 40l10 14v30" fill="none" stroke="#a87b1f" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 25h16l-8 11zM72 75h16l-8-11z" fill="#fdf3d7" stroke="#c9a44a" stroke-width="2.8" stroke-linejoin="round"/><path d="M104 62h30M110 62v24M128 62v24M106 62V42" stroke="#17365d" stroke-width="5.6" stroke-linecap="round"/><circle cx="118" cy="31" r="10" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M118 41v21M118 62l20 7 1 17M118 48l13 13M118 48l-8 13" fill="none" stroke="#17365d" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
cambiosEscena:'<svg viewBox="0 0 140 100"><rect x="4" y="22" width="54" height="70" rx="9" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.2"/><rect x="82" y="22" width="54" height="70" rx="9" fill="#e3ecf7" stroke="#17365d" stroke-width="3.2"/><circle cx="20" cy="39" r="9" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2"/><path d="M20 24v5M7 39h5M10 29l4 4M30 29l-4 4" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><path d="M17 90V56M47 90V56M17 56h30M25 56v17M39 56v17" fill="none" stroke="#17365d" stroke-width="4.4" stroke-linecap="round"/><rect x="21" y="73" width="22" height="7" rx="3.5" fill="#c9a44a"/><circle cx="32" cy="63" r="7.5" fill="#fff6df" stroke="#2e7d86" stroke-width="3.2"/><path d="M32 70v5M32 72l-7-6M32 72l7-6" fill="none" stroke="#17365d" stroke-width="4.6" stroke-linecap="round"/><path d="M92 45q2-13 16-12 5-7 14-2 10 2 7 12 2 9-9 10H97q-8-1-5-8z" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2" stroke-linejoin="round"/><path d="M96 58l-3 7M109 58l-3 7M122 58l-3 7" stroke="#2e7d86" stroke-width="3.6" stroke-linecap="round"/><path d="M91 90V62M127 90V62M91 62h36" fill="none" stroke="#17365d" stroke-width="4.4" stroke-linecap="round"/><rect x="98" y="79" width="22" height="7" rx="3.5" fill="#c9a44a"/><circle cx="109" cy="70" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.2"/><ellipse cx="109" cy="73" rx="3" ry="4" fill="#fff" stroke="#17365d" stroke-width="2.4"/><path d="M109 78v4M109 79l-13-9M109 79l13-9" fill="none" stroke="#17365d" stroke-width="4.8" stroke-linecap="round"/><path d="M58 72h24M74 64l10 8-10 8" fill="none" stroke="#d94f3d" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="70" cy="30" r="26" fill="#fff" stroke="#d94f3d" stroke-width="4.4"/><path d="M70 13a11 11 0 0111 11c0 7 4 10 4 10H55s4-3 4-10a11 11 0 0111-11zM64 39a6 6 0 0012 0" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.4" stroke-linejoin="round"/><path d="M50 50L90 10" stroke="#d94f3d" stroke-width="5.4" stroke-linecap="round"/></svg>',
avisameEscena:'<svg viewBox="0 0 140 100"><rect x="4" y="22" width="54" height="70" rx="9" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.2"/><rect x="82" y="22" width="54" height="70" rx="9" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.2"/><circle cx="25" cy="46" r="10" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M25 56v14M25 70l-12 16M25 70l15 9M25 61l16 8" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="38" y="71" width="16" height="16" rx="3.5" fill="#bcd6e8" stroke="#17365d" stroke-width="3.2"/><rect x="42" y="55" width="15" height="15" rx="3.5" fill="#f6c9b8" stroke="#c0392b" stroke-width="3.2"/><circle cx="104" cy="44" r="10" fill="#fff6df" stroke="#2e7d86" stroke-width="3.4"/><path d="M104 54v14M104 68l19 6 2 14M104 59l15 6" fill="none" stroke="#17365d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M88 72h44M94 72v16M126 72v16" stroke="#17365d" stroke-width="5.2" stroke-linecap="round"/><ellipse cx="117" cy="66" rx="13" ry="7" fill="#fff" stroke="#2e7d86" stroke-width="3.2"/><path d="M58 72h24M74 64l10 8-10 8" fill="none" stroke="#2e7d86" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="70" cy="30" r="26" fill="#fff" stroke="#c9a44a" stroke-width="4.4"/><path d="M70 13a11 11 0 0111 11c0 7 4 10 4 10H55s4-3 4-10a11 11 0 0111-11zM64 39a6 6 0 0012 0" fill="#fdf3d7" stroke="#a87b1f" stroke-width="3.4" stroke-linejoin="round"/><path d="M51 18a17 17 0 00-4 16M89 18a17 17 0 014 16" fill="none" stroke="#c9a44a" stroke-width="4" stroke-linecap="round"/></svg>',
preguntameEscena:'<svg viewBox="0 0 140 100"><path d="M4 90h132" stroke="#c9a44a" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="38" r="11" fill="#fff6df" stroke="#17365d" stroke-width="3.6"/><path d="M28 49v17M28 66l-9 20M28 66l9 20M28 54l24-10" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><rect x="54" y="16" width="38" height="48" rx="9" fill="#e6f0ec" stroke="#2e7d86" stroke-width="3.6"/><path d="M64 42l7 7 13-16" fill="none" stroke="#2e7d86" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="98" y="16" width="38" height="48" rx="9" fill="#fbe9e4" stroke="#c0392b" stroke-width="3.6"/><path d="M108 30l18 18M126 30l-18 18" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/><circle cx="95" cy="78" r="8" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><path d="M95 86v4" stroke="#17365d" stroke-width="5" stroke-linecap="round"/></svg>',
noEscena:'<svg viewBox="0 0 140 100"><circle cx="52" cy="42" r="28" fill="#fff6df" stroke="#c0392b" stroke-width="3.8"/><path d="M36 36q6-5 12 0M56 36q6-5 12 0" fill="none" stroke="#17365d" stroke-width="3.4" stroke-linecap="round"/><circle cx="42" cy="44" r="3" fill="#17365d"/><circle cx="62" cy="44" r="3" fill="#17365d"/><path d="M40 60h24" stroke="#17365d" stroke-width="4.2" stroke-linecap="round"/><path d="M16 30q-7 8 0 16M88 30q7 8 0 16" fill="none" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/><circle cx="112" cy="42" r="22" fill="#fbe9e4" stroke="#c0392b" stroke-width="3.8"/><path d="M102 32l20 20M122 32l-20 20" stroke="#c0392b" stroke-width="7" stroke-linecap="round"/></svg>',
propiaEscena:'<svg viewBox="0 0 140 100"><circle cx="28" cy="38" r="17" fill="#fff6df" stroke="#2e7d86" stroke-width="3.6"/><circle cx="23" cy="36" r="2.8" fill="#17365d"/><circle cx="35" cy="36" r="2.8" fill="#17365d"/><ellipse cx="40" cy="48" rx="5" ry="7" fill="#fff" stroke="#17365d" stroke-width="3"/><path d="M8 92q20-20 42 0" fill="none" stroke="#17365d" stroke-width="7" stroke-linecap="round"/><path d="M50 42a12 12 0 010 16" fill="none" stroke="#2e7d86" stroke-width="3.8" stroke-linecap="round"/><rect x="60" y="10" width="74" height="62" rx="17" fill="#fff" stroke="#17365d" stroke-width="3.8"/><path d="M68 64l-13 15 25-7" fill="#fff" stroke="#17365d" stroke-width="3.4" stroke-linejoin="round"/><path d="M70 30l7-7h12l7 7v12l-7 7H77l-7-7z" fill="#d94f3d" stroke="#8f2f24" stroke-width="3" stroke-linejoin="round"/><rect x="75" y="33" width="16" height="6" rx="3" fill="#fff"/><rect x="104" y="20" width="22" height="38" rx="4" fill="#dceef7" stroke="#17365d" stroke-width="3.4"/><circle cx="110" cy="40" r="3" fill="#c9a44a"/><path d="M74 64a13 13 0 0126 0" fill="none" stroke="#17365d" stroke-width="5" stroke-linecap="round"/><rect x="68" y="60" width="11" height="17" rx="5.5" fill="#bcd6e8" stroke="#17365d" stroke-width="3"/><rect x="95" y="60" width="11" height="17" rx="5.5" fill="#bcd6e8" stroke="#17365d" stroke-width="3"/><path d="M114 62q6-7 12 0M114 71q6-7 12 0" fill="none" stroke="#2e7d86" stroke-width="3.6" stroke-linecap="round"/></svg>',
avance:'<svg viewBox="0 0 110 92"><path d="M55 12l9 20 22 3-16 15 4 22-19-11-19 11 4-22L24 35l22-3z" fill="#fdf3d7" stroke="#c9a44a" stroke-width="3.4" stroke-linejoin="round"/><path d="M55 58c-6-5-9-8-9-12a5 5 0 019-3 5 5 0 019 3c0 4-3 7-9 12z" fill="#d94f3d"/></svg>'
};
const BOC='<svg class="boc" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 010 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const FONDOS=['rgba(255,255,255,.42)','rgba(255,255,255,.42)','rgba(255,255,255,.42)','rgba(255,255,255,.42)']; /* v6 ligero: un solo fondo claro, sin tintes compitiendo */

const EDADES={
 ninos:{es:'Niños',en:'Kids',sub:['Jugar, comunicar y calmar','Play, communicate and calm'],puertas:[
   ['jugar','Jugar','Play','jugar','nav-jugar'],['midia','Mi día','My day','midia','nav-mi-dia'],['encasa','En casa','At home','casa','nav-en-casa'],['compania','Compañía','Company','compania','nav-compania']],
  juegos:[['Papa divertida','Funny Potato','nav-juego-papa-divertida','juegos/ninos/papa-aprobada/index.html'],['Huevos sorpresa','Surprise Eggs','nav-juego-huevos-sorpresa','juegos/huevos-aprobado/index.html#huevos-inicio']]},
 jovenes:{es:'Jóvenes',en:'Teens',sub:['Mi voz también cuenta','My voice counts too'],puertas:[
   ['comunicarme','Comunicarme','Communicate','comunicarme','jovenes-comunicarme'],['rutinas','Rutinas','Routines','rutinas','nav-rutinas'],['encasa','En casa','At home','casa','jovenes-encasa'],['jugar','Jugar','Play','jugar','jovenes-jugar']],
  juegos:[['Hablar y socializar','Talk and Socialize','nav-juego-hablar-socializar','juegos/jovenes-adultos/socializar-aprobado/index.html'],['Cartas','Cards','nav-juego-cartas','juegos/jovenes-adultos/cartas-aprobadas/index.html']]},
 adultos:{es:'Adultos',en:'Adults',sub:['A mi manera, con calma','My way, calmly'],puertas:[
   ['rutinas','Rutinas','Routines','rutinas','nav-rutinas'],['encasa','En casa','At home','casa','nav-en-casa'],['compania','Compañía','Company','compania','nav-compania'],['jugar','Jugar','Play','jugar','nav-jugar']],
  juegos:[['Bloques de colores','Color Blocks','nav-juego-bloques-colores','juegos/jovenes-adultos/index.html#bloques'],['Culebrita','Little Snake','nav-juego-culebrita','juegos/jovenes-adultos/index.html#culebrita']]},
 familia:{es:'Familia',en:'Family',sub:['Todas las familias','All families'],puertas:[
   ['rutinas','Rutinas','Routines','rutinas','nav-rutinas'],['encasa','En casa','At home','casa','nav-en-casa'],['compania','Compañía','Company','compania','nav-compania'],['jugar','Jugar','Play','jugar','nav-jugar']],
  juegos:[['Bloques ∞','Blocks ∞','nav-juego-bloques-infinito','juegos/familia/index.html#bloques'],['Dominó','Dominoes','nav-juego-domino','juegos/domino-aprobado/index.html#domino']]}
};
/* 4 arriba aprobado 2027-01-01: Me duele primero DENTRO de Esencial;
   en Familia, Cuidador en vez de Calma (Calma sigue dentro de Esencial). */
const ESS_BASE=[['esencial','Esencial','Essential','esencial'],['mivoz','Mi voz','My voice','vozEscena']];
function essLista(){return ESS_BASE.concat(edad==='familia'
 ?[['cuidadorimporta','Cuidador','Caregiver','familiaEscena'],['sos','SOS','SOS','sosEscena']]
 :[['calma','Calma','Calm','calmaEscena'],['sos','SOS','SOS','sosEscena']]);}

function cabeceraIngreso(sub,atras){
 return `<div class="top"><button class="atras ${atras?'':'oculto'}" data-atras aria-label="${T('Atrás','Back')}">‹</button><span></span>
 <button class="lang" data-lang aria-label="ES EN"><span class="${lang==='es'?'on':'off'}">ES</span><span class="sep">|</span><span class="${lang==='en'?'on':'off'}">EN</span></button></div>
 <div class="marca-ingreso"><img class="logo-grande" src="logo-okapi.jpg" alt="OKAPIZO"><h1 class="okapizo">okapizo</h1><div class="sub">${sub}</div></div>`;
}
let accesoPanel='',accesoMsg='',patronActual=[],patronPrimero='';
/* Google no se promete: el botón solo aparece si googleEnabled()
   confirma en vivo que el proveedor está activado (true). Mientras
   tanto, PIN y patrón visibles y completos. Si un día se activa,
   aparece solo en ingreso 2 sin tocar nada más. */
let googleDisponible=false,googleComprobando=false;
function comprobarGoogle(){
 if(googleDisponible||googleComprobando)return;
 if(!window.OKConecta||!window.OKConecta.googleEnabled)return;
 googleComprobando=true;
 window.OKConecta.googleEnabled().then(ok=>{
  googleComprobando=false;
  if(ok===true&&!googleDisponible){googleDisponible=true;
   if(pantallaActual==='ingreso2')render(pantallaActual);}
 }).catch(()=>{googleComprobando=false;});
}
function accesoOk(){return !!localStorage.getItem('okapizo-acceso-ok');}
function hashAcceso(s){let h=5381;const x='okapizo-acceso:'+s;for(let i=0;i<x.length;i++)h=((h<<5)+h+x.charCodeAt(i))>>>0;return 'h'+h.toString(36);}
function panelAcceso(){
 if(accesoPanel==='pin'){const hay=!!localStorage.getItem('okapizo-acceso-pin');
  return `<div class="acceso-panel"><p>${hay?T('Escribe tu PIN de 4 dígitos.','Enter your 4-digit PIN.'):T('Crea tu PIN de 4 dígitos y repítelo. Queda solo en este teléfono.','Create your 4-digit PIN and repeat it. It stays only on this phone.')}</p>
  <input id="acceso-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="••••" aria-label="PIN">
  ${hay?'':'<input id="acceso-pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="••••" aria-label="PIN 2">'}
  <button class="acepto activo" data-acceso-pin>${hay?T('Entrar con PIN','Enter with PIN'):T('Guardar PIN y entrar','Save PIN and enter')}</button></div>`;}
 if(accesoPanel==='patron'){const hay=!!localStorage.getItem('okapizo-acceso-patron');
  const guia=hay
   ?T('Desliza el dedo sin levantarlo uniendo tus puntos, como en tu teléfono. Al soltar, entras. También puedes tocar los puntos uno a uno.','Slide your finger without lifting it, joining your dots, like on your phone. When you let go, you enter. You can also tap the dots one by one.')
   :(patronPrimero?T('Repítelo igual, deslizando sin levantar el dedo, para guardarlo.','Repeat it the same way, sliding without lifting your finger, to save it.')
     :T('Crea tu patrón: desliza el dedo sin levantarlo uniendo 4 puntos o más. Al soltar queda listo y te pedimos repetirlo. También puedes tocarlos uno a uno. Queda solo en este teléfono.','Create your pattern: slide your finger without lifting it, joining 4 or more dots. When you let go it is ready and we ask you to repeat it. You can also tap them one by one. It stays only on this phone.'));
  const centros=[16.7,50,83.3];
  const puntos=patronActual.map(k=>centros[k%3]+','+centros[Math.floor(k/3)]).join(' ');
  return `<div class="acceso-panel"><p>${guia}</p>
  <div class="patron" data-patron-zona role="group" aria-label="${T('Patrón de puntos','Dot pattern')}">
   <svg class="patron-linea" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline data-patron-trazo points="${puntos}" /></svg>
   ${[0,1,2,3,4,5,6,7,8].map(k=>`<button type="button" data-punto="${k}" class="${patronActual.includes(k)?'on':''}" aria-pressed="${patronActual.includes(k)}" aria-label="${T('Punto','Dot')} ${k+1}">${patronActual.includes(k)?patronActual.indexOf(k)+1:''}</button>`).join('')}
  </div>
  <div class="acceso-fila"><button class="sos-accion" data-patron-borrar>${T('Borrar','Clear')}</button><button class="sos-accion principal" data-patron-ok ${patronActual.length>=4?'':'hidden'}>${hay?T('Entrar con este patrón','Enter with this pattern'):T('Guardar este patrón','Save this pattern')}</button></div></div>`;}
 return '';
}
function cabecera(titulo,sub,atras,logo){
 return `<div class="top"><button class="atras ${atras?'':'oculto'}" data-atras aria-label="${T('Atrás','Back')}">‹</button>
 ${logo?'<img class="logo" src="logo-okapi.jpg" alt="OKAPIZO">':'<span></span>'}
 <button class="lang" data-lang aria-label="ES EN"><span class="${lang==='es'?'on':'off'}">ES</span><span class="sep">|</span><span class="${lang==='en'?'on':'off'}">EN</span></button></div>
 <div class="inf">∞</div><h1>${titulo}</h1>${sub?`<div class="sub">${sub}</div>`:''}`;
}
function essHTML(mini){
 return `<div class="ess5 ess4">${essLista().map(e=>`<button class="ess ${mini?'mini':''} ${e[0]==='esencial'&&!mini?'dark':''}" data-ir="${e[0]}" data-clip="${({esencial:'nav-esencial',mivoz:'nav-mi-voz',calma:'calma-respira',sos:'nav-sos',cuidadorimporta:'cuidador-intro'})[e[0]]||''}" data-esencial="1" aria-label="${T(e[1],e[2])}">${`<img class="ess-img" src="assets/pictogramas-linea-v18/arriba-${({esencial:'esencial',mivoz:'mivoz',calma:'calma',sos:'sos',cuidadorimporta:'cuidador'})[e[0]]||e[0]}.png" alt="">`}<p>${T(e[1],e[2])}</p></button>`).join('')}</div>`;
}
function pie(paraque){
 return `<div id="leer" role="region"></div>
 <button class="paraque" data-paraque>${T('¿Para qué sirve?','What is it for?')}</button>
 <div class="pills">
  <button class="pill" data-leer><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 6C10 4 7 3.5 4 4v14c3-.5 6 0 8 2 2-2 5-2.5 8-2V4c-3-.5-6 0-8 2zM12 6v14"/></svg><span>${T('Leer','Read')}</span></button>
  <button class="pill" data-escuchar><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 010 8" fill="none" stroke="#d9a83c" stroke-width="2" stroke-linecap="round"/></svg><span>${T('Escuchar','Listen')}</span></button>
  <button class="pill ${silenciado?'activa':''}" data-silenciar><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 9l6 6M22 9l-6 6" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round"/></svg><span>${T('Silenciar','Mute')}</span></button>
 </div>`;
}
/* Bloque D v4 (2027-01-01, ajuste Darwin 23:35/23:37): portadas de
   juegos representativas de lo que hay dentro y puerta Jugar por edad
   (Ninos formas de juego; Jovenes mando de consola generico sin marca;
   Adultos mando sobrio; Familia mando calido con formas). Nada de nino
   pateando un balon: eso prometia futbol. Portadas elite aprobadas
   2026-12-31 tal cual en Huevos/Hablar/Bloques colores/Culebrita/
   Bloques infinito/Domino; Papa y Cartas ilustradas linea OKAPIZO
   porque la elite de Papa no muestra profesiones y la de Cartas era
   mesa de cartas (dentro hay Brisca/Uno). */
const PORTADA_JUEGO={ninos:['papa-divertida.svg','../pictogramas-linea-v9/huevos.svg'],
 jovenes:['../pictogramas-linea-v13/juego-hablar.jpg','../pictogramas-linea-v14/juego-cartas.jpg'],
 adultos:['../pictogramas-linea-v13/juego-bloques.jpg','../pictogramas-linea-v13/juego-culebrita.jpg'],
 familia:['bloques-infinito-v18.svg','../pictogramas-linea-v13/juego-domino.jpg']};
function tarjeta(c,i,esencial){
 const [id,es,en,icono,clip]=c;
 const destino=c[5];
 const portada=(id==='juego0'||id==='juego1')&&PORTADA_JUEGO[edad]
  ?`assets/portadas-juegos/${PORTADA_JUEGO[edad][+id.slice(5)]}`:null;
 const puertaJugar=id==='jugar'&&EDADES[edad]
  ?`assets/pictogramas-linea-v13/jugar-${edad}.jpg`:null;
 const v2=c[7]?null:(portada||puertaJugar||picLineaId(id)||picLineaIcono(icono));
 return `<button class="card${portada?' portada-juego':''}" style="background:${({blanco:'#ffffff',rosa:'#fdeef2',marron:'#f3e4d3'})[id]||FONDOS[i%4]}" ${destino?`data-ir="${destino}" data-clip="${clip||''}"`:`data-fija="${clip||''}" data-nombre="${es}"`}${esencial?' data-esencial="1"':''} aria-label="${T(es,en)}">${c[7]?`<img class="pic foto-propia" src="${c[7]}" alt="">`:(v2?`<img class="pic" src="${v2}" alt="">`:P[icono].replace('<svg','<svg class="pic"'))}<p>${T(es,en)}</p>${c[6]?`<small class="card-sub">${c[6]}</small>`:''}${BOC}</button>`;
}
/* Mi dia editable por usuario: foto real + texto propio por tarjeta,
   SOLO en este telefono, edicion protegida por modo cuidador. */
const MIDIA_BASE=[['ma','Mañana','Morning','midia','nav-manana','pasos:manana'],['co','Comer','Eat','comer','nav-comer-calma','comer'],['ba','Baño','Bath','casa','nav-bano','pasos:bano'],['no','Noche','Night','calma','nav-noche','pasos:noche']];
function midiaEdit(){try{return JSON.parse(localStorage.getItem('okapizo-midia-edit-v1'))||{};}catch(e){return{};}}
function midiaCards(){const e=midiaEdit();return MIDIA_BASE.map(c=>{const x=e[c[0]]||{};return [c[0],x.texto||c[1],x.texto||c[2],c[3],c[4],c[5],null,x.foto||null];});}
function rejilla(cards,esencial){return `<div class="grid2${cards.length>4?' densa':''}">${cards.map((c,i)=>tarjeta(c,i,esencial)).join('')}</div>`;}
/* ===== Integracion Hazla tuya + pictogramas LINEA v3 (2027-01-01) =====
   V2 munequitos rechazado por Darwin: fuera. Misma linea aprobada de
   principio a fin en Ninos/Jovenes/Adultos/Familia: recorte real de la
   lamina aprobada donde el concepto coincide (objetos en las 4 edades;
   persona infantil solo en Ninos; Jovenes claro, Adultos sobrio, Familia cuidador, sin infantilizar) y SVG propio
   linea azul finita + infinito dorado en el resto (propuesta a veredicto
   de Darwin y Mariangel; la etiqueta propuesta vive aqui y en el informe,
   nunca en la UI infantil). Carita generica ambos sexos por edad.
   Intocables: Mi voz arriba tal cual, logo, Me duele variantes, juegos.
   Arriba Esencial/SOS/Cuidador/Calma: mismo concepto/posicion/color
   fuerte, redibujo linea armonizado (ajuste Darwin 23:18, propuesta). */
const PIC_PNG_TODAS=new Set(['casa','colegio','bano','si','no','comer-con-calma','comida','gracias','edad-ninos','edad-jovenes','edad-adultos','edad-familia','hospital','piscina','parque','dentista','peluqueria','transporte','supermercado','farmacia','equinoterapia','logopedia','terapia-ocupacional','psicologia','perro','gato','caballo','vestirse','cepillo','cena','desayuno','sentido-movimiento','sentido-propiocepcion','sentido-gusto','cuerpo','sentido-oido','sentido-olfato','sentido-interocepcion','sentido-tacto','sentido-vista','ayuda','mi-calma','cansado','enfadado','esperar','como-estoy','feliz','comunicarme','miedo','no-entiendo','pausa','triste','calmado']);
const PIC_PNG_INFANTIL=new Set(['agua','abrazo','auriculares','calor','frio','descanso','me-duele','familia','jugar','mama','papa','sonido']);
/* Bloque A v5 (2027-01-02, PROPUESTA hasta el si de Darwin; la etiqueta
   vive en el informe/la lamina, nunca en la UI): Darwin rechazo las
   emociones genericas v4 (muneco que asusto a Jeremias, triste payaso).
   Escenas suaves linea aprobada: pareja ambos generos de edad-{edad}.png
   pequena abajo + simbolo grande claro arriba (sol/corazon, lluvia,
   mano para, peluche, bocadillos, ?, manos ayuda, olas, respiracion,
   luna, reloj, pausa, pulgar, auriculares, corazones). Cero cara grande
   inventada ni muneco generico. Disco crema, halo dorado fino, infinito
   dorado, trazo azul marino remarcado. Mismo concepto y sitio en las
   4 edades; solo cambia la pareja aprobada. */
const PIC_EMOCIONES_V6=new Set(['feliz','triste','enfadado','calmado','nervioso','cansado','miedo','como-estoy','emociones']);
const PIC_ESCENAS_V5=new Set(['feliz','triste','enfadado','miedo','hablar','comunicarme','no-entiendo','ayuda','calmado','mi-calma','cansado','esperar','pausa','como-estoy','nervioso','emociones']);
function picRuta(concepto){
 if(!concepto)return null;
 /* Selector de edad: aun no hay edad elegida; cada tarjeta usa su recorte. */
 const e=EDADES[edad]?edad:(concepto.startsWith('edad-')?concepto.slice(5):'ninos');
 if(concepto.startsWith('edad-'))return `assets/pictogramas-linea-v18/${concepto}.png`; /* v18: edades con color/vida, sin fondo muerto */
 if(concepto==='me-duele'){const av=localStorage.getItem('okapizo-avatar-'+e);const f={nino:'ninos-me-duele',nina:'ninos-nina-me-duele','joven-hombre':'jovenes-me-duele','joven-mujer':'jovenes-mujer-me-duele',hombre:'adultos-me-duele',mujer:'adultos-mujer-me-duele'}[av]||(e+'-me-duele');return `assets/pictogramas-linea-v14/${f}.jpg`;} /* v14 sin anillo ni marca fija */
 /* v9 (Darwin 2027-01-02): pictogramas universales de fundacion redibujados
    propios en linea OKAPIZO, sin circulo/disco dorado; caritas v8 se quedan;
    Respira es GLOBO; Mi voz propia bocadillo infinito/ondas, sin dedo grosero. */
 /* v11 (Darwin 2027-01-02 10:19): el 40% que faltaba, figura casi real
    llevada a dibujo OKAPIZO en todo concepto abstracto/palito/mano rara;
    Si pulgar arriba y No mano real dibujadas, nada Picasso. */
 const PIC_V13=new Set(["abrazo", "ahora-luego-despues", "animales", "arriba-calma", "arriba-cuidador", "arriba-esencial", "arriba-mivoz", "arriba-sos", "avisar", "ayuda", "biblioteca", "botones", "cambios", "casa", "cocina", "cojin", "colegio", "comer-con-calma", "comunicarme", "cuento", "cuesta", "emergencias-112", "espacio", "especialistas", "espejo", "esperar", "familia", "frases", "gato", "gracias", "hablar", "hablar-colegio", "hablar-fiesta", "hablar-hospital", "hablar-restaurante", "hospital", "juego-bloques", "juego-cartas", "juego-culebrita", "juego-domino", "juego-hablar", "jugar-adultos", "jugar-familia", "jugar-jovenes", "jugar-ninos", "logro", "luces", "lugares", "manana", "manos", "medico", "merienda", "meta", "mi-calma", "mi-dia", "mi-pasaporte", "mi-semana", "mi-tarjeta", "necesidades", "no", "no-entiendo", "no-quiero", "no-toques", "pared", "parque", "pausa", "pedir", "perro", "persona-confianza", "personas", "piscina", "plan-crisis", "quiero", "repetir", "rincon", "ruido-blanco", "ruido-marron", "ruido-rosa", "rutinas", "salir", "servir", "si", "solo", "sonido", "telefono", "terapias", "ubicacion"]);
 const PIC_V14=new Set(['abrazo', 'arriba-calma', 'auriculares', 'avisar', 'ayuda', 'calor', 'cambios', 'cena', 'cojin', 'comer-con-calma', 'comida', 'como-estoy', 'compania-abrazo', 'compania-quedate', 'cuerpo', 'cuesta', 'dentista', 'desayuno', 'descanso', 'edad-adultos', 'edad-familia', 'edad-jovenes', 'edad-ninos', 'equinoterapia', 'espacio', 'especialistas', 'espejo', 'esperar', 'familia', 'farmacia', 'frases', 'frio', 'gente', 'gracias', 'hablar', 'hablar-hospital', 'hablar-restaurante', 'juego-cartas', 'jugar', 'logopedia', 'logro', 'luces', 'lugares', 'mama', 'manos', 'medico', 'merienda', 'meta', 'mi-calma', 'mi-dia', 'mi-pasaporte', 'mi-semana', 'mi-tarjeta', 'mochila', 'no-entiendo', 'no-quiero', 'no-toques', 'papa', 'pedir', 'peluqueria', 'persona-confianza', 'personas', 'piscina', 'psicologia', 'quiero', 'rincon', 'sentido-gusto', 'sentido-interocepcion', 'sentido-movimiento', 'sentido-oido', 'sentido-olfato', 'sentido-propiocepcion', 'sentido-tacto', 'sentido-vista', 'solo', 'sonido', 'supermercado', 'terapia-ocupacional', 'terapias', 'transporte', 'yo']);
 const PIC_V16=new Set(['piscina','peluqueria']); if(PIC_V16.has(concepto))return `assets/pictogramas-linea-v16/${concepto}.jpg`; /* v16: piscina sin arcoiris, peluqueria ambos generos, misma gama */
 const PIC_V15=new Set(['peluqueria','transporte','supermercado','farmacia','dentista','salir','cocina','servir','plan-crisis','gracias','arriba-cuidador','cuidador-importa','arriba-esencial','bano','agua']);
 if(PIC_V15.has(concepto))return `assets/pictogramas-linea-v15/${concepto}.jpg`; /* v15: interiores misma gama v14, ambos generos, sin boceto recortado */
 if(PIC_V14.has(concepto))return `assets/pictogramas-linea-v14/${concepto}.jpg`; /* v14 correcciones B: ilustrativo, pareja niño+niña, sin anillo */
 if(PIC_V13.has(concepto))return `assets/pictogramas-linea-v13/${concepto}.jpg`; /* v13 linea OKAPIZO menos anime, Darwin 2027-01-02 */
 const PIC_V11=new Set(["ahora-luego-despues", "avisar", "botones", "cambios", "cocina", "cojin", "cuesta", "espacio", "especialistas", "espejo", "esperar", "frases", "hablar", "hablar-colegio", "hablar-fiesta", "hablar-hospital", "hablar-restaurante", "hospital", "logro", "luces", "manana", "medico", "merienda", "meta", "no", "no-entiendo", "no-toques", "pared", "parque", "pausa", "piscina", "repetir", "rincon", "salir", "servir", "si", "solo", "sonido", "telefono", "ubicacion"]);
 if(PIC_V11.has(concepto))return `assets/pictogramas-linea-v11/${concepto}.svg`;
 const PIC_V10={manos:'manos',pedir:'pedir',quiero:'quiero','comer-con-calma':'comer-con-calma',cuento:'cuento',si:'si',no:'no',ayuda:'ayuda','no-quiero':'no-quiero','no-toques':'no-quiero',gracias:'gracias',personas:'personas','persona-confianza':'personas',gente:'personas',yo:'personas',comunicarme:'comunicarme',familia:'familia',animales:'animales',perro:'perro',gato:'gato',terapias:'terapias','ruido-blanco':'ruido-blanco','ruido-rosa':'ruido-rosa','ruido-marron':'ruido-marron'};
 if(PIC_V10[concepto])return `assets/pictogramas-linea-v10/${PIC_V10[concepto]}.svg`; /* v10 estudio universal */
 const PIC_V9={casa:'casa','mi-dia':'mi-dia',manos:'manos',pedir:'pedir','mi-calma':'globo',personas:'personas',lugares:'lugares',necesidades:'necesidades',terapias:'terapias',animales:'animales',colegio:'colegio',bano:'bano',agua:'agua',comida:'comida','comer-con-calma':'comida',descanso:'dormir',noche:'dormir',si:'si',no:'no','no-quiero':'no-quiero',ayuda:'ayuda',comunicarme:'comunicarme',familia:'familia',parque:'parque',hospital:'hospital',piscina:'piscina',perro:'perro',gato:'gato',biblioteca:'biblioteca',rutinas:'rutinas','mi-semana':'mi-semana',jugar:'jugar-ninos','no-toques':'no-quiero','persona-confianza':'personas',gente:'personas',yo:'personas'};
 if(PIC_V9[concepto]&&(concepto!=='jugar'||e==='ninos'))return `assets/pictogramas-linea-v9/${PIC_V9[concepto]}.svg`;
 if(PIC_EMOCIONES_V6.has(concepto)||concepto==='cuento')return `assets/pictogramas-linea-v8/${concepto}.svg`; /* v8 caritas aceptadas por Darwin */
 if(PIC_ESCENAS_V5.has(concepto))return `assets/pictogramas-linea-v5/${e}-${concepto}.png`;
 const png=PIC_PNG_TODAS.has(concepto)||(PIC_PNG_INFANTIL.has(concepto)&&e==='ninos');
 return `assets/pictogramas-okapizo/${e}/${concepto}.${png?'png':'svg'}`;}
/* id de tarjeta -> concepto linea (mismo concepto aprobado, sin sueltos) */
const PIC_LINEA={meduele:'me-duele',plan:'plan-crisis',tarjeta:'mi-tarjeta',pasaporte:'mi-pasaporte',
 ahora:'ahora-luego-despues',micalma:'mi-calma',emociones:'emociones',lugares:'lugares',
 personas:'personas',necesidades:'necesidades',familia:'familia',frases:'frases',
 comoestoy:'como-estoy',especialistas:'especialistas',si:'si',no:'no',ayuda:'ayuda',
 pd1:'quiero',pd2:'no-quiero',pd3:'ayuda',pd4:'gracias',
 v1:'no-quiero',v2:'pausa',v3:'sonido',v4:'salir',v5:'solo',v6:'espacio',v7:'no-toques',v8:'ayuda',
 e1:'feliz',e2:'triste',e3:'enfadado',e4:'calmado',
 ce1:'feliz',ce2:'cansado',ce3:'nervioso',ce4:'mi-calma',fr1:'ayuda',fr2:'pausa',fr3:'no-entiendo',fr4:'repetir',
 c1:'mi-calma',c2:'pausa',c3:'telefono',c4:'emergencias-112', /* v15: Respiro/Pausa/Relevo/Colapsa ilustrativos, no Comer */
 comer:'comer-con-calma',comerseguros:'comer-con-calma',comermesa:'comida',comermomento:'rutinas',comerparar:'pausa',midia:'mi-dia',misemana:'mi-semana',rutinas:'rutinas',
 comunicarme:'comunicarme',esencial:'esencial',encasa:'casa',compania:'abrazo',jugar:'jugar',
 juego0:'jugar',juego1:'jugar',manos:'manos',cuerpo2:'cuerpo',pedir:'pedir',
 ma1:'botella',ma2:'botones',ma3:'cojin',ma4:'pared',
 to1:'botella',to2:'botones',to3:'mochila',to4:'cocina',
 to:'terapia-ocupacional',fono:'logopedia',mirate:'espejo',sensorial:'sentido-vista',
 mc1:'me-duele',mc2:'bano',mc3:'frio',mc4:'calor',
 f1:'pausa',f2:'no-entiendo',f3:'mi-dia',f4:'comunicarme',
 mi1:'cuerpo',mi2:'comunicarme',mi3:'ayuda',mi4:'logro',
 se1:'auriculares',se2:'pared',se3:'cojin',se4:'rincon',
 r1:'desayuno',r2:'comida',r3:'merienda',r4:'cena',
 meta:'meta',hoy:'mi-dia',a1:'logro',a2:'cuesta',a3:'manana',a4:'logro',
 pp1:'quiero',pp2:'mi-calma',pp3:'sonido',pp4:'ayuda',
 q:'compania-quedate',c:'cuento',a:'compania-abrazo',g:'gracias',
 blanco:'ruido-blanco',rosa:'ruido-rosa',marron:'ruido-marron',
 'edad-ninos':'edad-ninos','edad-jovenes':'edad-jovenes','edad-adultos':'edad-adultos','edad-familia':'edad-familia',
 vista:'sentido-vista',oido:'sentido-oido',tacto:'sentido-tacto',olfato:'sentido-olfato',
 gusto:'sentido-gusto',movimiento:'sentido-movimiento',
 propiocepcion:'sentido-propiocepcion',interocepcion:'sentido-interocepcion',
 biblioteca:'biblioteca',biblugares:'lugares',bibterapias:'terapias',bibanimales:'animales',bibmidia:'mi-dia',
 'bib-hospital':'hospital','bib-piscina':'piscina','bib-parque':'parque','bib-parque2':'parque',
 'bib-dentista':'dentista','bib-peluqueria':'peluqueria','bib-transporte':'transporte',
 'bib-supermercado':'supermercado','bib-farmacia':'farmacia',
 'bib-logopedia':'logopedia','bib-to':'terapia-ocupacional','bib-psicologia':'psicologia',
 'bib-perro':'perro','bib-gato':'gato','bib-casa':'casa'};
/* icono P antiguo (escena/palito) -> mismo concepto en linea aprobada.
   Cubre interiores: pasos, recetas, perfil sensorial, sentidos, personas. */
const ICONO_LINEA={esencial:'esencial',voz:'comunicarme',duele:'me-duele',calma:'mi-calma',sos:'plan-crisis',
 rutinas:'rutinas',casa:'casa',compania:'abrazo',jugar:'jugar',comunicarme:'comunicarme',midia:'mi-dia',
 comer:'comer-con-calma',perfil:'sentido-vista',semana:'mi-semana',hablar:'comunicarme',espejo:'espejo',
 sensorial:'sentido-vista',si:'si',no:'no',ayuda:'ayuda',cara:'feliz',pin:'ubicacion',persona:'yo',
 respira:'mi-calma',sonido:'sonido',reloj:'esperar',tarjeta:'mi-tarjeta',pasaporte:'mi-pasaporte',
 ahora:'ahora-luego-despues',corazon:'abrazo',libro:'cuento',meta:'meta',noToques:'no-toques',
 ayudaEsto:'ayuda',paraEscena:'pausa',pausaEscena:'pausa',ayudaEscena:'ayuda',sosEscena:'emergencias-112',
 espacioEscena:'espacio',noForzar:'no-quiero',comoAyudarme:'ayuda',quieroEsto:'quiero',noQuiero:'no-quiero',
 ruidoEscena:'sonido',salirEscena:'salir',soloEscena:'solo',lavarManos:'manos',botellaEscena:'botella',
 botonesEscena:'botones',mochilaEscena:'mochila',cocinaEscena:'cocina',paredEscena:'pared',
 cojinEscena:'cojin',comerEscena:'comer-con-calma',aguaEscena:'agua',servirEscena:'servir',
 telefonoEscena:'telefono',piscinaEscena:'piscina',estoyAqui:'ubicacion',planEscena:'plan-crisis',suaveEscena:'hablar',
 calmaEscena:'mi-calma',vozEscena:'comunicarme',felizEscena:'feliz',tristeEscena:'triste',
 enfadadoEscena:'enfadado',colegioEscena:'colegio',parqueEscena:'parque',banoEscena:'bano',
 descansoEscena:'descanso',auricularesEscena:'auriculares',abrazoEscena:'abrazo',confianzaEscena:'persona-confianza',graciasEscena:'gracias',
 gustaEscena:'quiero',frioEscena:'frio',calorEscena:'calor',cansadoEscena:'cansado',
 nerviosoEscena:'nervioso',esperarEscena:'esperar',genteEscena:'gente',lucesEscena:'luces',
 rinconEscena:'rincon',musicaEscena:'musica',cuentoEscena:'cuento',toEscena:'terapia-ocupacional',
 lockEscena:'candado',sosAyudaEscena:'ayuda',siEscena:'si',noEscena:'no',emocionesCat:'emociones',
 lugaresCat:'lugares',personasCat:'personas',necesidadesCat:'necesidades',calmadoCara:'calmado',
 comidaEscena:'comida',mamaEscena:'mama',papaEscena:'papa',familiaEscena:'familia',
 tarjetaEscena:'mi-tarjeta',pasaporteEscena:'mi-pasaporte',ahoraEscena:'ahora-luego-despues',
 dameEspacio:'espacio',molestaCat:'sonido',llamarFamilia:'telefono',tiempoEscena:'esperar',
 cambiosEscena:'cambios',avisameEscena:'avisar',preguntameEscena:'no-entiendo',propiaEscena:'no-quiero',
 avance:'logro',cojinPerfil:'cojin'};
function picLineaId(id){return picRuta(PIC_LINEA[id]);}
function picLineaIcono(icono){return picRuta(ICONO_LINEA[icono]);}
function imgLinea(icono,clase){
 const src=picLineaIcono(icono);
 return src?`<img class="${clase||'pic'}" src="${src}" alt="">`
   :(P[icono]?P[icono].replace('<svg',`<svg class="${clase||'pic'}"`):'');}
let htEdadPrev=null;
function htSonar(clip,esencial){
 /* Sin clip grabado todavía: silencio amable (sin ♪ y sin robot). */
 if(!clip||!CLIPS.has(clip))return false;
 return sonar(clip,esencial);}
function htInit(){if(!window.OKHazlaTuya)return;
 htEdadPrev=edad;
 OKHazlaTuya.init({lang,voz,edad:EDADES[edad]?edad:'jovenes',base:'',
  sonar:(clip,esencial)=>htSonar(clip,esencial),
  esCuidador:()=>esCuidador(),silenciado:()=>silenciado});}
function htBotonCuidador(){
 return `<button class="sos-mini" data-ht-cuidador>${T('Modo cuidador · editar fotos, nombres y voces','Caregiver mode · edit photos, names and voices')}</button>`;}
const HT_ZONA='<div id="ht-zona" style="display:flex;flex-direction:column;flex:1;min-height:0"></div>';
function htDefs(nombre){
 const defs=OKHazlaTuya.preset(nombre);
 const nav={'midia-manana':'pasos:manana','midia-comer':'comer','midia-bano':'pasos:bano',
  'midia-noche':'pasos:noche','rutina-midia':'midia','rutina-misemana':'misemana',
  'rutina-comer':'comer'};
 defs.forEach(d=>{
  if(nombre==='lugares'||nombre==='necesidades')d.esencial=true;
  if(nav[d.id])d.alTocar=()=>{ir(nav[d.id]);htSonar(d.clip,false);return false;};});
 if(nombre==='rutinas'){
  const perfil={id:'rutina-perfil',es:'Mi perfil sensorial',en:'My sensory profile',
   concepto:'sentido-vista',clip:'nav-perfil-sensorial',rutina:true,fijoNombre:true,
   alTocar:()=>{ir('perfil');htSonar('nav-perfil-sensorial',false);return false;}};
  /* Mismo orden aprobado por edad que la rejilla anterior:
     Jóvenes Mi día/Mi semana/Comer/Perfil; resto Mi día/Comer/Perfil/Mi semana. */
  if(edad==='jovenes')defs.push(perfil);
  else{const sem=defs.splice(1,1)[0];defs.push(perfil,sem);}}
 return defs;}
function htMontar(nombre,defs,extra){
 const zona=document.getElementById('ht-zona');
 if(!zona||!window.OKHazlaTuya)return;
 OKHazlaTuya.montar(zona,defs||htDefs(nombre),
  {grupo:nombre,alGuardar:()=>render(pantallaActual),...(extra||{})});}
/* Foto inicial de escena Hablar: la webp real ya existente, solo si la
   familia no ha puesto la suya (nunca se pisa una foto familiar). */
function htSembrarHablar(){
 const fotos={'hablar-escena-colegio':'juegos/jovenes-adultos/socializar-aprobado/assets/colegio.webp',
  'hablar-escena-restaurante':'juegos/jovenes-adultos/socializar-aprobado/assets/restaurante.webp'};
 return new Promise(res=>{
  if(!window.indexedDB)return res();
  const rq=indexedDB.open('okapizo-hazla-tuya',1);
  rq.onupgradeneeded=()=>{rq.result.createObjectStore('cartillas',{keyPath:'id'});};
  rq.onerror=()=>res();
  rq.onsuccess=()=>{const db=rq.result;let quedan=Object.keys(fotos).length;
   const fin=()=>{if(--quedan<=0)res();};
   Object.entries(fotos).forEach(([id,foto])=>{
    try{const tx=db.transaction('cartillas','readwrite'),st=tx.objectStore('cartillas');
     const g=st.get(id);
     g.onsuccess=()=>{const c=g.result||{id};
      if(!c.foto){c.foto=foto;st.put(c);}fin();};
     g.onerror=fin;
    }catch(e){fin();}});};});}
function abrirHazlaTuya(){
 if(!window.OKHazlaTuya)return;
 document.querySelectorAll('.ht-velo').forEach(v=>v.remove());
 const v=document.createElement('div');v.className='ht-velo';v.id='ht-bienvenida-velo';
 v.innerHTML=`<div class="ht-hoja" role="dialog" aria-modal="true" aria-label="${T('Hazla tuya','Make it yours')}">${OKHazlaTuya.bienvenidaHTML()}
  <p class="ht-sub">${T('Empieza en Mi día: con tu PIN, la camarita pone la foto real de tu casa y el micrófono graba tu voz. Después, lo mismo en Personas, Lugares y Calma.','Start in My day: with your PIN, the little camera adds a real photo of your home and the microphone records your voice. Then the same in People, Places and Calm.')}</p>
  <div class="ht-fila"><button class="ht-btn" data-ht-entendido>${T('Ahora no','Not now')}</button>
  <button class="ht-btn principal" data-ht-empezar>${T('Empezar en Mi día','Start in My day')}</button></div></div>`;
 document.body.appendChild(v);
 v.addEventListener('click',e=>{if(e.target===v)v.remove();});
 v.querySelector('[data-ht-entendido]').onclick=()=>v.remove();
 v.querySelector('[data-ht-empezar]').onclick=()=>{
  v.remove();
  OKHazlaTuya.pedirPin(()=>{
   cuidador=true;cuidadorHasta=Date.now()+5*60*1000;
   ir('midia');});};}
function htBienvenidaFamilia(){
 if(edad!=='familia'||!window.OKHazlaTuya)return;
 try{if(localStorage.getItem('okapizo-hazla-tuya-vista'))return;
  localStorage.setItem('okapizo-hazla-tuya-vista','1');}catch(e){return;}
 abrirHazlaTuya();}
function htTrasRender(id){
 if(!window.OKHazlaTuya)return;
 if(id==='principal'||id.startsWith('principal:')){
  if(edad!==htEdadPrev)htInit();
  htBienvenidaFamilia();return;}
 if(['midia','ahora','lugares','necesidades','rutinas'].includes(id))htMontar(id);
 else if(id==='comer-mesa'){
  htMontar('comer',htDefs('comer').filter(d=>d.id!=='comer-seguros'),{grupo:''});}
 else if(id==='misemana'){const z=document.getElementById('ht-semana');
  if(z)OKHazlaTuya.montarSemana(z,()=>{});}
 else if(id==='hablar'){const z=document.getElementById('ht-hablar');
  if(z)htSembrarHablar().then(()=>OKHazlaTuya.init({lang,voz,edad}))
   .then(()=>{const z2=document.getElementById('ht-hablar');
    if(z2&&pantallaActual==='hablar')OKHazlaTuya.montarHablar(z2);});}
 else if(id==='piscina'){const z=document.getElementById('ht-zona');
  if(z)OKHazlaTuya.montar(z,OKHazlaTuya.preset('piscina'),
   {unaColumna:true,alGuardar:()=>render(pantallaActual)});}
 else if(id==='calma'){const z=document.getElementById('ht-calma-voz');
  if(z)OKHazlaTuya.montar(z,OKHazlaTuya.preset('calmavoz'),{unaColumna:true,alGuardar:()=>render(pantallaActual)});}
 else if(id==='meduele'){const z=document.getElementById('ht-meduele');
  if(z)OKHazlaTuya.montarMeDuele(z,{edad});}
}


let pantallaActual=null;
function ir(id,empujar=true){
 if(empujar&&pantallaActual&&pantallaActual!==id)pila.push(pantallaActual);
 pantallaActual=id;parar();detenerRespira();detenerRespiro60();if(window.OKHazlaTuya)OKHazlaTuya.parar();document.querySelectorAll('.ht-velo').forEach(v=>v.remove());render(id);
 window.scrollTo(0,0);
}
function atras(){if(pantallaActual==='ingreso2'){ir('ingreso',false);return;}if(pantallaActual==='ingreso3'){ir('ingreso2',false);return;}if(pantallaActual==='principal'||(pantallaActual||'').startsWith('principal:')){pila.length=0;ir('ingreso3',false);return;}const p=pila.pop();if(p)ir(p,false);else ir('ingreso',false);}

const PARAQUE={
 principal:['Aquí empieza todo: Esencial, Mi voz, Calma o Cuidador y SOS a un toque, y cuatro puertas para el día a día. Me duele está primero dentro de Esencial.','Everything starts here: Essential, My voice, Calm or Caregiver and SOS in one tap, and four doors for everyday life. It hurts is first inside Essential.'],
 cuidrespiro:['Un minuto real de cuenta atrás tranquila. Empieza, pausa o para sin sobresalto. Quédate cerca si te necesita: salir un momento no es abandonar.','A real one-minute calm countdown. Start, pause or stop gently. Stay nearby if they need you: stepping away for a moment is not abandoning.'],
 cuidpausa:['Pausa segura en tres pasos que puedes marcar: asegura, aléjate un paso sin abandonar, respira y decide. Nunca encerrar ni dejar solo a quien no puede estar solo.','A safe pause in three steps you can tick off: make it safe, step away without abandoning, breathe and decide. Never lock in or leave alone someone who cannot be alone.'],
 cuidrelevo:['Pedir relevo a un toque: guarda solo un teléfono en este teléfono y un mensaje ya escrito. OKAPIZO no envía nada por ti; tu teléfono abre la llamada o el mensaje y tú confirmas.','Ask for relief in one tap: save just one phone number on this phone and a ready-written message. OKAPIZO sends nothing for you; your phone opens the call or message and you confirm.'],
 cuidcolapsa:['Cuando todo colapsa: distancia segura, seguridad primero y pedir ayuda ya. El número de emergencias es editable. OKAPIZO no llama por ti ni promete rescate.','When everything collapses: safe distance, safety first and ask for help now. The emergency number is editable. OKAPIZO does not call for you or promise rescue.'],
 cuidadorimporta:['Respiro de un minuto, pausa segura paso a paso, pedir relevo a un toque y qué hacer cuando todo colapsa. Sin culpa: pedir relevo es cuidar.','A one-minute breather, a step-by-step safe pause, asking for relief in one tap, and what to do when everything collapses. No guilt: asking for relief is caring.'],
 esencial:['Tu Plan de crisis se ve primero, sin buscar. Debajo, Mi tarjeta para enseñar ya, Mi pasaporte y Ahora, Luego, Después.','Your crisis plan shows first. Below: My card, My passport and Now, Next, Later.'],
 mivoz:['Toca y suena. Sí, No y Ayuda siempre arriba; debajo Emociones, Lugares, Personas y Necesidades, y tu voz propia: no quiero, para, quiero salir.','Tap and it speaks. Yes, No and Help always on top, and your own voice: I do not want to, stop, I want to go out.'],
 propia:['Frases para poner límites con calma: no quiero, para, hay ruido, quiero salir, quiero estar solo, necesito espacio, no me toques y ayuda con esto. Suenan siempre, también en silencio, porque son tu voz.','Phrases to set limits calmly. They always speak, even when muted, because they are your voice.'],
 meta:['Una meta pequeña y con calma, sin castigos. Se guarda en este teléfono y puedes cambiarla cuando quieras.','A small, calm goal, without punishment. Saved on this phone.'],
 hoy:['Marca lo que lograste hoy o si te costó. Sin castigos: tu avance se guarda solo en este teléfono.','Mark what you achieved today or if it was hard. Without punishment.'],
 cuidador:['Solo quien conoce el PIN puede editar fotos, nombres, especialistas y el perfil. Es una protección sencilla en este teléfono, no una seguridad absoluta: cuida también el teléfono.','Only who knows the PIN can edit photos, names, specialists and the profile. Simple protection, not absolute security.'],
 editar:['La foto y el nombre se quedan solo en este teléfono; nada se sube. El nombre editado se ve en pantalla y la voz dice la frase genérica cálida, sin voz robot.','The photo and name stay only on this phone; nothing is uploaded. The edited name shows on screen and the voice says the warm generic phrase, with no robot voice.'],
 personas:['Mamá, papá, mi familia y mi persona de confianza, con su foto y su nombre reales si el cuidador los pone. Toca una cartilla y suena; la cámara y el lápiz solo editan en modo cuidador.','Mom, dad, my family and my trusted person, with their real photo and name. Tap a card and it speaks.'],
 especialistas:['Terapia ocupacional, psicología, logopedia y médico, con foto, nombre y especialidad reales si el cuidador los pone.','Occupational therapy, psychology, speech therapy and doctor, with real photo, name and specialty.'],
 meduele:['Toca donde duele y suena el nombre de esa parte. Sin puntos que confundan.','Tap where it hurts and it says that part.'],
 calma:['La voz de tu familia está aquí: mamá, papá o quien te cuida la graba en modo cuidador y suena cuando no estén, para sentir que no estás solo. Primero, Cuidador también importa: respiro de un minuto, pausa segura y pedir relevo antes de explotar. Después, elige 1, 5 o 10 minutos y toca Respira conmigo: una voz respira contigo. Silenciar lo detiene al instante.','First, Caregiver, you matter too: a one-minute breather, a safe pause and asking for relief before you explode. Then choose 1, 5 or 10 minutes and tap Breathe with me. Mute stops it right away.'],
 sos:['Necesito ayuda ahora, llamar a mi familia, Estoy aquí con tu ubicación solo si das permiso, Emergencias con confirmación, tu plan y tu tarjeta. OKAPIZO no llama por ti ni avisa a nadie.','I need help now, call my family, I am here with your location only if you allow it, Emergencies with confirmation, your plan and your card. OKAPIZO does not call for you.'],
 sosayuda:['Frase grande para enseñar ya. Tócala y suena otra vez, en tu voz elegida.','Big phrase to show right away. Tap it and it speaks again.'],
 sosguardar:['El número se guarda solo en este teléfono. No se sube a ningún sitio.','The number is saved only on this phone. It is not uploaded anywhere.'],
 sosestoy:['Tu ubicación solo aparece si das permiso al navegador. Se muestra aquí; compartirla lo decides tú. OKAPIZO no la envía a ningún servidor.','Your location only appears if you allow it. It shows here; sharing it is your choice.'],
 sosemergencias:['Revisa que el número sea el de tu país. OKAPIZO no marca por ti: tú confirmas y tu teléfono llama.','Check the number is right for your country. You confirm and your phone calls.'],
 rutinas:['Mi día, comer con calma, mi perfil sensorial y mi semana, en la misma casa en cada edad.','My day, eating calmly, my sensory profile and my week.'],
 perfil:['Tus ocho sentidos: vista, oído, tacto, olfato, gusto, movimiento, presión de tu cuerpo y señales de dentro. Toca uno, escucha qué ayuda y escoge bien, me abruma o busco más. Se guarda solo en este teléfono. OKAPIZO acompaña. No sustituye el trabajo real ni a un profesional.','Your eight senses: sight, hearing, touch, smell, taste, movement, body pressure and signals from inside. Tap one, hear what helps and choose fine, it overwhelms me or I seek more. Saved only on this phone. OKAPIZO supports you. It does not replace real work or a professional.'],
 recetas:['Elige tu momento: desayuno, comida, merienda o cena. Tres pasos y Puedo parar. Sin forzar.','Choose your mealtime: breakfast, lunch, snack or dinner. Three steps and I can stop. Without forcing.'],
 plan:['Háblame suave, dame espacio, mi calma y llama a mi persona. Para enseñar a quien esté contigo.','Speak softly, give me space, my calm and call my person.'],
 comer:['Cuatro cartillas: Mis alimentos seguros, En la mesa, Mi momento y Puedo parar. Sin forzar, sin dieta y sin recetas. Seguridad: alergias conocidas, trozos seguros y nunca comer solo si hay riesgo de atragantamiento. Si come muy pocos alimentos, pierde peso o tiene arcadas frecuentes, pide ayuda a pediatría o logopedia.','Four cards: My safe foods, At the table, My mealtime and I can stop. Without forcing, no diet, no recipes. Safety: known allergies, safe pieces, and never eat alone if there is a choking risk. If they eat very few foods, lose weight or gag often, ask a paediatrician or speech therapist.'],
 'comer-mesa':['Toca y suena: Quiero agua, Un poquito, Ya no quiero, Gracias.','Tap and it speaks: I want water, A little bit, No more, Thank you.'],
 'comer-momento':['Elige tu momento: desayuno, comida, merienda o cena. Tres pasos y Puedo parar. Sin forzar.','Choose your mealtime: breakfast, lunch, snack or dinner. Three steps and I can stop. Without forcing.'],
 'comer-seguros':['Tu comida conocida, siempre presente, con tu foto. La pone el cuidador con PIN y queda solo en este teléfono.','Your familiar food, always there, with your photo. The caregiver adds it with the PIN and it stays only on this phone.'],
 encasa:['Ejemplos prácticos en casa, sin comprar nada y sin promesas terapéuticas.','Practical examples at home, without buying anything.'],
 jugar:['Juegos con calma, sin vidas ni reloj. Así se juega, paso a paso.','Calm games, no lives or timers.'],
 compania:['Frases de compañía de un toque: quédate conmigo, un cuento, un abrazo, gracias.','One-tap company phrases.'],
 comunicarme:['Familia, frases rápidas, cómo estoy y especialistas.','Family, quick phrases, how I am and specialists.'],
 midia:['La rutina del día paso a paso: mañana, comer, baño y noche.','The day routine step by step.'],
 misemana:['Meta, hoy y mi avance, sin castigos.','Goal, today and my progress, without punishment.'],
 conecta:['Conecta: mensajes con tu familia, con respeto. Solo mensajes y compartir fotos, vídeos o archivos; sin llamadas. Nunca se pide clave al ingresar: se prepara en 3 pasos: tu nombre, invitar y hablar. Los menores necesitan autorización de su familia.','Conecta: respectful messages with your family. Messages only, plus sharing photos, videos or files; no calls. No key is ever asked when you enter: it is set up in 3 steps: your name, invite and talk. Minors need family permission.'],
 emociones:['Emociones sirve para decir cómo te sientes sin tener que explicarlo: feliz, triste, enfadado o calmado. Hoy: toca la cara que se parece a lo que sientes y suena en tu voz; si no es ninguna, en Mi voz tienes más frases.','Feelings is for saying how you feel without having to explain it: happy, sad, angry or calm. Today: tap the face that matches what you feel and it speaks in your voice; if none fits, My voice has more phrases.'],
 manos:['Mis manos sirve para practicar con las manos en casa, paso a paso: abrir la botella, botones, apretar un cojín y empujar la pared. Hoy: elige una, toca cada paso y hazlo con el objeto de verdad, a tu ritmo y sin dolor.','My hands is for practising with your hands at home, step by step: open the bottle, buttons, squeeze a cushion and push the wall. Today: choose one, tap each step and do it with the real object, at your pace and without pain.'],
 micuerpo:['Mi cuerpo sirve para pedir lo que tu cuerpo necesita ya: me duele, necesito baño, tengo frío o tengo calor. Hoy: toca lo que te pasa y suena en tu voz, también en silencio. Si duele fuerte o no pasa, enséñaselo a un adulto o a tu médico.','My body is for asking what your body needs right now: it hurts, I need the bathroom, I am cold or I am hot. Today: tap what is happening and it speaks in your voice, even when muted. If it hurts a lot or does not pass, show it to an adult or your doctor.'],
 pedir:['Pedir y elegir sirve para decidir tú: quiero esto, no quiero, ayuda y gracias. Hoy: toca tu respuesta en el momento de elegir y suena en tu voz, sin que nadie responda por ti.','Ask and choose is for deciding yourself: I want this, I do not want, help and thank you. Today: tap your answer at the moment of choosing and it speaks in your voice, with nobody answering for you.'],
 comoestoy:['Cómo estoy sirve para decir tu estado en una frase: estoy bien, estoy cansado, estoy nervioso o necesito calma. Hoy: tócalo cuando te pregunten o cuando lo necesites, y suena en tu voz. Si necesitas calma ya, Calma sigue arriba a un toque.','How I am is for saying your state in one phrase: I am well, I am tired, I am nervous or I need calm. Today: tap it when you are asked or when you need it, and it speaks in your voice. If you need calm now, Calm stays on top in one tap.'],
 sensorial:['Sensorial sirve para bajar la activación con el cuerpo: auriculares, empujar la pared, apretar un cojín y mi rincón tranquilo, cada uno en tres pasos. Hoy: elige lo que te ayuda y hazlo antes de que el ruido o la gente te abrumen, sin esperar a la crisis.','Sensory is for lowering activation with the body: headphones, push the wall, squeeze a cushion and my quiet corner, each in three steps. Today: choose what helps you and do it before noise or crowds overwhelm you, without waiting for crisis.'],
 hablar:['Hablar y socializar sirve para practicar qué decir en cada lugar antes de estar allí: elige el sitio, mira la escena y toca las frases. Hoy: practica en casa el lugar de esta semana; la foto real del sitio la pone el cuidador con su PIN.','Talk and socialize is for practising what to say in each place before you are there: choose the place, look at the scene and tap the phrases. Today: practise this week place at home; the caregiver adds the real photo of the place with their PIN.'],
 mirate:['Mírate con calma sirve para reconocer tu cuerpo y tus gestos frente al espejo, sin prisa y sin que nadie te corrija: tocar, mirar y nombrar. Hoy: mírate un momento, toca una parte de tu cuerpo y escucha su nombre; si no quieres espejo hoy, está bien, se para.','Look at yourself calmly is for recognising your body and your gestures in the mirror, without hurry and with nobody correcting you: touch, look and name. Today: look at yourself for a moment, tap a part of your body and hear its name; if you do not want the mirror today, that is fine, you stop.'],
 generica:['Esta pantalla no tiene contenido propio. Vuelve atrás con la flecha y elige una puerta: Esencial, Mi voz, Calma o Cuidador y SOS siguen arriba a un toque.','This screen has no content of its own. Go back with the arrow and choose a door: Essential, My voice, Calm or Caregiver and SOS stay on top in one tap.'],
 generico:['Toca una cartilla: si abre, entras; si es fija, suena. OKAPIZO acompaña. No sustituye el trabajo real ni a un profesional.','Tap a card: if it opens, you enter; if it is fixed, it speaks. OKAPIZO is here with you.']
};
/* Bloque E v4: contexto vivo para el modulo especialistas/En casa. */
const ESPCTX={T,esc,tarjeta,rejilla,fijas,persona,imgLinea,BOC,botonCuidador,
 SVG_CAM,SVG_LAPIZ,get edad(){return edad;},get lang(){return lang;},
 get SENTIDOS(){return SENTIDOS;}};
function textoLeer(id){
 /* Bloque F v4: para que sirve especifico + que hago hoy (utilidad.js). */
 if(window.OKUtilidad&&OKUtilidad.paraque[id])return T(OKUtilidad.paraque[id][0],OKUtilidad.paraque[id][1]);
 if(id==='ingreso')return T('Bienvenida. Nuestra misión, nuestra visión y nuestros objetivos como familia TEA, juntos. Para ingresar a nuestra familia, acepta nuestros términos y condiciones: marca las cinco casillas. La política de privacidad va por separado, para leerla o escucharla con calma. OKAPIZO acompaña, no diagnostica ni sustituye profesionales.','Welcome. Our mission, our vision and our goals as an autism family, together. To join our family, accept our terms and conditions: tick the five boxes. The privacy policy is separate, to read or listen to calmly. OKAPIZO supports you; it does not diagnose or replace professionals.');
 if(id==='ingreso2')return googleDisponible
   ?T('¿Cómo entrar? Google, PIN o patrón, una sola vez; después entras directo, sin clave otra vez. Para utilizar OKAPIZO Conecta, marca Permitir avisos. Entra, tu familia te espera.','How to enter? Google, PIN or pattern, just once; after that you enter directly, with no key again. To use OKAPIZO Conecta, tap Allow notifications. Come in, your family is waiting for you.')
   :T('¿Cómo entrar? PIN o patrón, una sola vez; después entras directo, sin clave otra vez. El patrón se dibuja deslizando el dedo sin levantarlo, como en tu teléfono, o tocando los puntos uno a uno. Para utilizar OKAPIZO Conecta, marca Permitir avisos. Entra, tu familia te espera.','How to enter? PIN or pattern, just once; after that you enter directly, with no key again. The pattern is drawn by sliding your finger without lifting it, like on your phone, or by tapping the dots one by one. To use OKAPIZO Conecta, tap Allow notifications. Come in, your family is waiting for you.');
 if(id==='ingreso3')return T('Tu voz primero: mujer u hombre, para toda la aplicación. Después, ¿cómo quieres ingresar? Niños, Jóvenes, Adultos o Familia.','Your voice first: woman or man, for the whole app. Then, how do you want to enter? Children, Youth, Adults or Family.');
 if(id.startsWith('conecta'))id='conecta';
 if(id.startsWith('perfilsec:'))id='perfil';
 if(id.startsWith('sentido:')){const sd=SENTIDOS[id.slice(8)];if(sd)return T(sd.guia[0],sd.guia[1])+' '+T('OKAPIZO acompaña. No sustituye el trabajo real ni a un profesional.','OKAPIZO supports you. It does not replace real work or a professional.');}
 if(id.startsWith('receta:')){const r={
   desayuno:['Desayuno tranquilo en tres pasos: preparo el desayuno, como despacio y lo hice. Tu alimento seguro siempre presente; probar poquito solo si quieres. Puedo parar. Está bien. Sin forzar.','Calm breakfast in three steps: I make breakfast, I eat slowly and I did it. Your safe food always there; taste a little only if you want. I can stop. It is okay. Without forcing.'],
   comida:['Comida en familia en tres pasos: nos sentamos juntos, comemos con calma y gracias. Tu plato y tu alimento seguro como los necesitas; puedes parar, está bien.','Family lunch in three steps: we sit together, we eat calmly and thank you. Your plate and your safe food as you need them; you can stop, it is okay.'],
   merienda:['Merienda suave en tres pasos: elijo mi merienda, como despacio y lo hice. Elige entre dos opciones conocidas y bebe agua a tu ritmo. Puedo parar. Está bien.','Gentle snack in three steps: I choose my snack, I eat slowly and I did it. Choose between two familiar options and drink water at your pace. I can stop. It is okay.'],
   cena:['Cena tranquila en tres pasos: cena tranquila, como despacio y a descansar. Cena conocida, sin forzar, y después baja el ritmo para dormir.','Calm dinner in three steps: calm dinner, I eat slowly and time to rest. A familiar dinner, without forcing, then slow down to sleep.']}[id.slice(7)];
  if(r)return T(r[0],r[1]);}
 if(window.OKEspecialistas){const x=OKEspecialistas.texto(id,ESPCTX);if(x)return x;}
 const p=PARAQUE[id];
 if(!p){(window.__okapizoParaqueSinTexto=window.__okapizoParaqueSinTexto||new Set()).add(id);
  return T(PARAQUE.generico[0],PARAQUE.generico[1]);}
 return T(p[0],p[1]);
}
function clipEscuchar(id){
 if(window.OKEspecialistas){const x=OKEspecialistas.clipEscuchar(id);if(x)return x;}
 if(id.startsWith('conecta'))return'conecta';
 if(id==='principal'&&edad==='jovenes')return'jovenes-escuchar';
 if(id==='mivoz')return'mivoz-escuchar';
 if(id==='hablar')return'nav-juego-hablar-socializar';
 if(id.startsWith('comer-'))return'escuchar-comer';
 if(id==='cuidadorimporta')return'cuidador-intro';
 if(id==='hablar')return'nav-juego-hablar-socializar';
 if(id.startsWith('cuid'))return ({cuidador:'escuchar-cuidador',cuidrespiro:'cuidador-respiro-60',cuidpausa:'cuidador-pausa-segura',cuidrelevo:'cuidador-pedir-relevo',cuidcolapsa:'cuidador-cuando-colapsa'})[id];
 if(id==='ingreso2')return'ingreso2-como-entrar';
 if(id==='ingreso3')return'ingreso3-tu-voz-espacio';
 if(id==='ingreso')return'bienvenida-corregida';
 if(id.startsWith('sentido:'))return'perfil-sentido-'+id.slice(8);
 if(id.startsWith('perfilsec:'))return'escuchar-perfil';
 if(id.startsWith('receta:'))return'escuchar-pasos:'+id.slice(7);
 if(id.startsWith('pasos:'))return 'escuchar-pasos:'+id.slice(6);
 if(id.startsWith('juego:'))return 'escuchar-juego:'+id.slice(6);
 if(id.startsWith('sos')&&id!=='sos')return'escuchar-sos';
 return 'escuchar-'+id;
}
function clipParaque(id){
 /* Un solo guion: el texto de Leer (textoLeer) es el guion exacto del
    clip paraque-* de ESA pantalla. Nunca se sustituye por el clip de
    otra función (antes Conecta sonaba «conecta», el perfil sonaba
    «paraque-perfil» y Cuidador sonaba el clip de la herramienta): si
    el clip específico aún no está grabado, sonarGuion deja silencio
    amable, el texto queda en pantalla y el clip queda registrado en
    faltantes para grabarlo con este guion en las 4 voces. */
 if(id==='bibterapias')return'paraque-bibterapias';
 if(window.OKEspecialistas){const x=OKEspecialistas.clipParaque(id);if(x)return x;}
 if(id.startsWith('sentido:'))return'paraque-sentido-'+id.slice(8);
 if(id.startsWith('receta:'))return'paraque-receta:'+id.slice(7);
 if(id.startsWith('pasos:'))return 'paraque-pasos:'+id.slice(6);
 if(id.startsWith('juego:'))return 'paraque-juego:'+id.slice(6);
 return 'paraque-'+id;
}

/* ===== Cuidador tambien importa: herramienta real (parte 2) =====
   Respiro 60 con cuenta atras real, pausa/colapso 1-2-3 marcables,
   relevo a un toque con telefono local editable y mensaje preescrito.
   Todo vive solo en este telefono; OKAPIZO no llama ni envia por ti
   ni promete respuesta o rescate. Tono sin culpa. */
const respiro60={activo:false,restan:60,fin:0,timer:null,hecho:false};
function pintarRespiro60(){
 const num=$('#cuid-num'),anillo=$('#cuid-anillo'),frase=$('#cuid-frase'),btn=$('[data-cuid-respiro]');
 if(num)num.textContent=Math.ceil(respiro60.restan);
 if(anillo){const c=2*Math.PI*84;anillo.style.strokeDasharray=c;anillo.style.strokeDashoffset=c*(1-respiro60.restan/60);}
 if(frase)frase.textContent=respiro60.hecho?T('Ya está. Vuelve a tu ritmo, sin prisa.','Done. Come back at your own pace, no hurry.')
  :respiro60.activo?(respiro60.restan>40?T('Inhala suave… suelta el aire despacio.','Breathe in gently… let the air out slowly.')
   :respiro60.restan>20?T('Hombros abajo. Agua si puedes.','Shoulders down. Water if you can.')
   :T('Ya casi. Estás haciendo lo que puedes.','Almost there. You are doing what you can.'))
  :T('Un minuto para ti. Cerca, sin abandonar.','One minute for you. Nearby, without abandoning.');
 if(btn)btn.textContent=respiro60.activo?T('Pausar','Pause'):(respiro60.restan<60&&!respiro60.hecho?T('Seguir','Continue'):T('Empezar mi minuto','Start my minute'));
}
function detenerRespiro60(){if(respiro60.timer){clearInterval(respiro60.timer);respiro60.timer=null;}respiro60.activo=false;}
function alternarRespiro60(){
 if(respiro60.activo){respiro60.restan=Math.max(0,(respiro60.fin-Date.now())/1000);detenerRespiro60();pintarRespiro60();return;}
 if(respiro60.hecho||respiro60.restan<=0){respiro60.restan=60;respiro60.hecho=false;}
 respiro60.activo=true;respiro60.fin=Date.now()+respiro60.restan*1000;
 if(!silenciado)sonar('cuidador-respiro-60',true);
 respiro60.timer=setInterval(()=>{
  respiro60.restan=Math.max(0,(respiro60.fin-Date.now())/1000);
  if(respiro60.restan<=0){detenerRespiro60();respiro60.hecho=true;pintarRespiro60();
   if(!silenciado)sonar('como-calma',true);return;}
  pintarRespiro60();},200);
 pintarRespiro60();
}
function pararRespiro60(){detenerRespiro60();parar();respiro60.restan=60;respiro60.hecho=false;pintarRespiro60();
 const m=$('#cuid-msg');if(m)m.textContent=T('Parado, sin sobresalto. Cuando quieras, otra vez.','Stopped, gently. Again whenever you like.');}
const cuidHechos={pausa:new Set(),colapsa:new Set()};
let cuidMensaje='';
function pasosCuidador(clave,lista){
 return `<div class="cuid-pasos">${lista.map((p,i)=>`<button class="cuid-paso ${cuidHechos[clave].has(i)?'hecho':''}" data-cuid-paso="${clave}:${i}" aria-pressed="${cuidHechos[clave].has(i)}"><b>${cuidHechos[clave].has(i)?'✓':i+1}</b><span><strong>${T(p[0],p[1])}</strong><small>${T(p[2],p[3])}</small></span></button>`).join('')}</div>
 <p class="sos-nota" role="status">${cuidHechos[clave].size>=3?T('Tres pasos hechos. Estás cansado, no eres mal padre ni mala madre.','Three steps done. You are tired; that does not make you a bad parent.'):T('Toca cada paso al hacerlo. Sin prisa, sin culpa.','Tap each step as you do it. No hurry, no guilt.')}</p>`;
}
function mensajeRelevo(){return localStorage.getItem('okapizo-relevo-mensaje')||T('Hola, necesito relevo ahora, por favor. Estoy muy cansado y necesito que alguien se quede un rato. ¿Puedes venir o llamarme? Gracias.','Hi, I need relief now, please. I am very tired and need someone to stay for a while. Can you come or call me? Thank you.');}
function telLimpio(t){return normalizarTelefono(t);}

/* ===== Avisos e instalacion (v17, Darwin 2027-01-02) =====
   Causa del «activar permiso no me permite»: si Chrome ya bloqueo los
   avisos de este sitio (permiso denegado una vez o aviso cerrado varias
   veces), Notification.requestPermission() NO vuelve a preguntar: se
   resuelve 'denied' en silencio y tocar el boton parece no hacer nada.
   Por eso aqui el estado se nombra tal cual, sin mandar a ajustes, y
   siempre queda reintento de un toque. Instalar OKAPIZO como app da un
   permiso propio del telefono: ahi puede volver a preguntar. */
function esInstalada(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}catch(e){return false;}}
function estadoAvisos(){
 if(!window.isSecureContext)return 'inseguro';
 if(window.top!==window.self)return 'iframe';
 if(!('Notification' in window))return 'unsupported';
 return Notification.permission; /* granted | denied | default */
}
function mensajeAvisos(estado){
 if(estado==='granted')return T('✓ Avisos permitidos en este teléfono. El aviso de Conecta fuera de la app se está comprobando entre dos móviles; aún no se da por seguro.','✓ Notifications allowed on this phone. The Conecta notification outside the app is being checked between two phones; it is not guaranteed yet.');
 if(estado==='denied')return T('Avisos bloqueados por Chrome: puedes entrar igual. Al abrir la app instalada, toca «Activar avisos» otra vez.','Notifications blocked by Chrome: you can still enter. In the installed app, tap “Allow notifications” again.');
 if(estado==='iframe')return T('Estás viendo OKAPIZO dentro de otra página, y ahí el teléfono no deja pedir el permiso. Ábrela directa en Chrome, o instálala como app, y toca «Activar avisos» otra vez. Puedes seguir igual sin avisos.','You are seeing OKAPIZO inside another page, where the phone does not allow asking for permission. Open it directly in Chrome, or install it as an app, and tap “Allow notifications” again. You can continue without notifications too.');
 if(estado==='inseguro')return T('Esta dirección no es segura (no es https) y el teléfono no permite avisos aquí. Entra por la dirección oficial de OKAPIZO. Puedes seguir igual sin avisos.','This address is not secure (not https) and the phone does not allow notifications here. Use the official OKAPIZO address. You can continue without notifications too.');
 if(estado==='unsupported')return T('Este navegador no permite avisos aquí. Abre OKAPIZO en Chrome o instálala como app y toca «Activar avisos» otra vez. Puedes seguir igual sin avisos.','This browser does not allow notifications here. Open OKAPIZO in Chrome or install it as an app and tap “Allow notifications” again. You can continue without notifications too.');
 return T('Todavía no se activó. Cuando quieras, toca «Activar avisos» otra vez y elige «Permitir» en el aviso del teléfono. Sin avisos también puedes entrar: solo hacen falta para el aviso de Conecta fuera de la app.','Not turned on yet. Whenever you like, tap “Allow notifications” again and choose “Allow” in the phone prompt. You can also enter without notifications: they are only needed for the Conecta notification outside the app.');
}
async function pedirAvisos(){
 const antes=estadoAvisos();
 if(antes!=='default')return antes; /* denied: Chrome no repregunta; granted: ya esta */
 let r;
 try{r=await Notification.requestPermission();}catch(e){return estadoAvisos();}
 if('serviceWorker' in navigator)await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
 if(r==='granted'){try{localStorage.setItem('okapizo-avisos','1');}catch(e){}
  try{if(window.OKConecta&&await window.OKConecta.session())await window.OKConecta.subscribePush();}catch(e){}}
 return r;
}
function mensajeInstalar(estado){
 if(estado==='instalada')return T('✓ OKAPIZO ya está instalada en este teléfono: ábrela desde su insignia, como cualquier app.','✓ OKAPIZO is already installed on this phone: open it from its logo, like any app.');
 if(estado==='aceptada')return T('✓ Instalando OKAPIZO. En unos segundos verás su insignia en tu pantalla, como cualquier app.','✓ Installing OKAPIZO. In a few seconds you will see its logo on your screen, like any app.');
 if(estado==='rechazada')return T('No se instaló esta vez, sin problema. Cuando quieras, toca «Instalar» otra vez.','Not installed this time, no problem. Tap “Install” again whenever you like.');
 if(estado==='lista')return T('Toca «Instalar» y confirma. Queda en tu pantalla con su insignia.','Tap “Install” and confirm. It stays on your screen with its badge.');
 return T('Si «Instalar» todavía no abre nada: toca los tres puntos ⋮ arriba en Chrome y luego «Instalar aplicación». Es un solo toque más y queda como app en tu pantalla.','If “Install” does not open anything yet: tap the three dots ⋮ at the top of Chrome, then “Install app”. One more tap and it stays as an app on your screen.');
}
async function instalarOKAPIZO(){
 if(esInstalada())return 'instalada';
 const ev=window.__okInstalar;
 if(!ev)return 'sin-prompt';
 window.__okInstalar=null;
 try{ev.prompt();const c=await ev.userChoice;return c&&c.outcome==='accepted'?'aceptada':'rechazada';}
 catch(e){return 'sin-prompt';}
}
window.OKAvisos={pedir:pedirAvisos,mensaje:mensajeAvisos,estado:estadoAvisos,
 instalar:instalarOKAPIZO,mensajeInstalar:mensajeInstalar,instalada:esInstalada};
addEventListener('okapizo-instalable',()=>{const m=document.getElementById('instalar-msg')||document.getElementById('cn-instalar-msg');
 if(m&&!esInstalada())m.textContent=mensajeInstalar('lista');});
addEventListener('okapizo-instalada',()=>{const m=document.getElementById('instalar-msg')||document.getElementById('cn-instalar-msg');
 if(m)m.textContent=mensajeInstalar('instalada');});
try{if(navigator.permissions&&navigator.permissions.query)
 navigator.permissions.query({name:'notifications'}).then(p=>{p.onchange=()=>{
  const m=document.getElementById('avisos-msg');if(m)m.textContent=mensajeAvisos(estadoAvisos());};}).catch(()=>{});}catch(e){}

function render(id){
 const app=$('#app');let h='';
 const E=EDADES[edad];
 if(id==='ingreso'||id==='ingreso2'||id==='ingreso3'){
  const paso=id==='ingreso'?1:(id==='ingreso2'?2:3);
  const progreso=`<div class="progreso" aria-label="${paso} / 3">${[1,2,3].map(n=>`<span class="${n<=paso?'on':''}"></span>`).join('')}</div>`;
  if(id==='ingreso'){
   const casillas=[
    T('Acompaña, no sustituye profesionales','It supports you; it does not replace professionals'),
    T('Sin diagnósticos ni promesas terapéuticas','No diagnoses or therapeutic promises'),
    T('Mis datos y fotos quedan en mi teléfono','My data and photos stay on my phone'),
    T('Conecta: mensajes con respeto; menores con autorización de su familia','Conecta: respectful messages; minors with family permission'),
    T('Acepto los términos y condiciones de OKAPIZO','I accept the OKAPIZO terms and conditions')];
   h=cabeceraIngreso(T('Cada corazón tiene su voz. OKAPIZO te ayuda a escucharla.','Every heart has a voice. OKAPIZO helps you hear it.'),false)+`<button class="promesa" data-fija="bienvenida-corregida">∞ ${T('Tu voz en 1 toque · sin etiquetas','Your voice in 1 tap · no labels')}</button>`+progreso
    +`<div class="expandibles">
      <details><summary>${T('Bienvenida · Misión · Visión · Objetivo','Welcome · Mission · Vision · Goal')} <span>›</span></summary>
       <p>${T('Esta es nuestra principal misión: que cada corazón sea escuchado. Nuestra visión como equipo es una familia grande donde nadie se queda fuera. Nuestros objetivos como familia TEA son acompañar cada día, con calma y sin etiquetas.','This is our main mission: that every heart is heard. Our vision as a team is one big family where no one is left out. Our goals as an autism family are to support you every day, calmly and without labels.')}</p>
       <button class="sos-accion" data-fija="bienvenida-corregida">${T('Escuchar bienvenida','Listen to the welcome')}</button></details>
      <details id="terminos-det"><summary>${T('Términos y condiciones','Terms and conditions')} <span>›</span></summary>
       <p class="subrayado-dorado">${T('Para ingresar a nuestra familia, acepta nuestros términos y condiciones','To join our family, accept our terms and conditions')}</p>
       ${casillas.map((c,i)=>`<label class="casilla"><input type="checkbox" data-casilla="${i}"> <span>${c}</span></label>`).join('')}
       <button class="sos-accion" data-fija="terminos-actualizado">${T('Escuchar términos','Listen to the terms')}</button></details>
      <details><summary>${T('Política de privacidad','Privacy policy')} <span>›</span></summary>
       <p>${T('Tu foto, tu nombre y tus marcas viven solo en tu teléfono. Conecta es mensajería entre usuarios de la app, con respeto; los menores necesitan autorización de su padre, madre o representante. Solo mensajes y compartir imágenes, vídeos o documentos.','Your photo, name and marks live only on your phone. Conecta is messaging between app users, with respect; minors need permission from a parent or guardian. Messages only, plus sharing images, videos or documents.')}</p>
       <button class="sos-accion" data-fija="privacidad-actualizada">${T('Escuchar privacidad','Listen to privacy')}</button></details>
     </div>
     <button class="acepto" data-acepto>${T('Acepto y continúo','I accept and continue')}</button>`
    +pie();
  }else if(id==='ingreso2'){
   comprobarGoogle();
   const metodo=localStorage.getItem('okapizo-metodo')||'';
   const metodos=[...(googleDisponible?[['google','Google','Google']]:[]),['pin','PIN','PIN'],['patron','Patrón','Pattern']];
   h=cabeceraIngreso(T('Ya casi. Esto es solo una vez.','Almost there. This is just once.'),true)+progreso
    +`<div class="ingreso2-scroll"><div class="tarjeta-ingreso"><h2><b>1</b> ${T('¿Cómo entrar?','How to enter?')}</h2>
      <div class="metodos">${metodos.map(m=>`<button class="metodo ${metodo===m[0]?'on':''}" data-metodo="${m[0]}">${T(m[1],m[2])}${localStorage.getItem('okapizo-acceso-ok')===m[0]?' ✓':''}</button>`).join('')}</div>
      ${panelAcceso()}
      <p class="sos-nota" id="acceso-msg" role="status">${accesoMsg}</p></div>`
    +`<div class="tarjeta-ingreso"><h2><b>2</b> ${T('Permitir avisos','Allow notifications')}</h2>
      <div class="avisos-fila"><img src="icon-192.png" alt=""><p>${T('Para utilizar OKAPIZO Conecta, marca Activar avisos.','To use OKAPIZO Conecta, tap Allow notifications.')}</p>
      <button class="permitir" data-avisos>${T('Activar avisos','Allow notifications')}</button></div>
      <p class="sos-nota" id="avisos-msg" role="status">${estadoAvisos()==='granted'?mensajeAvisos('granted'):estadoAvisos()==='denied'?mensajeAvisos('denied'):T('Opcional para entrar. Solo hace falta para el aviso de Conecta fuera de la app.','Optional to enter. Only needed for the Conecta notification outside the app.')}</p></div>`
    +`<div class="tarjeta-ingreso"><h2><b>3</b> ${T('Instalar OKAPIZO en tu teléfono','Install OKAPIZO on your phone')}</h2>
      <div class="avisos-fila"><img src="icon-192.png" alt=""><p>${T('Queda como app en tu pantalla. No es solo verla en Chrome.','It stays as an app on your screen. Not just viewing it in Chrome.')}</p>
      <button class="permitir" data-instalar>${T('Instalar','Install')}</button></div>
      <p class="sos-nota" id="instalar-msg" role="status">${mensajeInstalar(esInstalada()?'instalada':(window.__okInstalar?'lista':'sin-prompt'))}</p></div></div>
      <button class="acepto activo" data-continuar>${T('Continuar','Continue')}</button>
      <div class="entra-pequena">${T('Entra, tu familia te espera','Come in, your family is waiting for you')}</div>`
    +pie();
  }else{
   h=cabeceraIngreso(T('¿Cómo quieres ingresar?','How do you want to enter?'),true)+progreso+`<div class="sub" style="margin:2px 0 0">${T('Tu voz','Your voice')}</div>`
    +`<div class="ingreso-voz"><button data-voz="mujer" class="${voz==='mujer'?'on':''}">${T('Voz de mujer','Woman voice')}</button><button data-voz="hombre" class="${voz==='hombre'?'on':''}">${T('Voz de hombre','Man voice')}</button></div>`
    +`<div class="promesa-suave">${T('Toca tu espacio: suena y entras','Tap your space: it speaks and you enter')}</div>`+rejilla(Object.keys(EDADES).map(k=>['edad-'+k,EDADES[k].es,EDADES[k].en,'persona','ingreso-'+(k==='familia'?'familias':k),'principal:'+k]))
    +pie();
  }
 }else if(id==='principal'||id.startsWith('principal:')){
  if(id.startsWith('principal:')){edad=id.split(':')[1];localStorage.setItem('okapizo-edad',edad);localStorage.setItem('okapizo-configurado','1');}
  const e=EDADES[edad];
  h=cabecera(T(e.es,e.en),T(e.sub[0],e.sub[1]),true)+essHTML(false)
   +`<div class="doors">${e.puertas.map((p,i)=>tarjeta([p[0],p[1],p[2],p[3],p[4],p[0]],i)).join('')}</div>`
   +`<div class="fila-ancha"><button class="card-ancha" data-ir="biblioteca" data-clip="nav-biblioteca"><span>${T('Biblioteca','Library')}</span>${BOC}</button><button class="card-ancha hazla-tuya" data-hazla-tuya aria-label="${T('Hazla tuya: foto real, nombre y tu voz, solo en este teléfono','Make it yours: real photo, name and your voice, only on this phone')}"><span><b class="hazla-inf">∞</b> ${T('Hazla tuya','Make it yours')}<small>${T('Foto · nombre · tu voz','Photo · name · your voice')}</small></span></button></div>`
   +(edad==='ninos'?'':`<button class="card-ancha" data-ir="conecta" data-clip="conecta"><span>Conecta<small>${T('Mensajes con tu familia','Messages with your family')}</small></span>${BOC}</button>`)
   +pie();
 }else if(id.startsWith('conecta')&&window.OKConectaUI){
  h=window.OKConectaUI.html(id);
 }else if(id.startsWith('juego:')){
  /* Juego real aprobado tal cual, tablero protagonista: solo barra fina
     de vuelta fuera del juego; Leer/Escuchar/Silenciar son los del juego. */
  const S=PANTALLAS[id];
  localStorage.setItem('ok-lang',lang);localStorage.setItem('ok-voice',voz==='hombre'?'padre':'madre');
  h=`<div style="display:flex;align-items:center;gap:10px;height:52px;padding:0 12px;background:#0f2d4d;color:#fff">
   <button data-atras aria-label="${T('Atrás','Back')}" style="width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:#14315e;font-size:26px;font-weight:800;line-height:1">‹</button>
   <b style="font-size:18px">${T(S.t[0],S.t[1])}</b><span style="margin-left:auto;color:#f2c14e;font-weight:800">∞</span></div>
   <iframe title="${T(S.t[0],S.t[1])}" src="${S.url}" style="display:block;width:100%;height:calc(100dvh - 52px);border:0;background:#0f2d4d"></iframe>`;
 }else{
  const S=PANTALLAS[id]||PANTALLAS.generica;
  h=cabecera(T(S.t[0],S.t[1]),S.sub?T(S.sub[0],S.sub[1]):'',true)+essHTML(true)+S.cuerpo()+pie();
 }
 app.innerHTML=h;
 enlazar(id);
 htTrasRender(id);
}
function fijas(lista,esencial){return `<div class="grid2${lista.length>4?' densa':''}">${lista.map((c,i)=>tarjeta(c,i,esencial)).join('')}</div>`;}
function pasos(lista){
 return `<div class="pasos">${lista.map((p,i)=>`<button class="paso" data-fija="paso-${p[0].toLowerCase().replace(/[^a-záéíóúñ]+/g,'-')}"><b>${i+1}</b>${imgLinea(p[2])}<p>${T(p[0],p[1])}</p>${BOC}</button>`).join('')}</div>`;
}
const COMPANIA=[['q','Quédate conmigo','Stay with me','compania','compania-quedate'],['c','Pide un cuento','Ask for a story','cuentoEscena','compania-cuento'],['a','Necesito un abrazo','I need a hug','abrazoEscena','compania-abrazo'],['g','Gracias','Thank you','graciasEscena','compania-gracias']];
const EN_CASA=[['to','Terapia ocupacional','Occupational therapy','toEscena','esp-to','to'],['fono','Fonoaudiología/Logopedia','Speech therapy','hablar','esp-logopedia','fono'],['mirate','Mírate con calma','Look at yourself calmly','espejo','nav-mirate','mirate'],['sensorial','Sensorial','Sensory','sensorial','nav-sensorial','sensorial'],['comer','Comer con calma','Eat calmly','comer','nav-comer-calma','comer']];
const PANTALLAS={
 esencial:{t:['Esencial','Essential'],sub:['Me duele primero, sin buscar','It hurts first, no searching'],cuerpo:()=>
   rejilla([['meduele','Me duele','It hurts','duele','nav-me-duele','meduele'],
   ['plan','Plan de crisis','Crisis plan','planEscena','plan-crisis','plan'],
   ['tarjeta','Mi tarjeta','My card','tarjetaEscena','nav-mi-tarjeta','tarjeta'],
   ['pasaporte','Mi pasaporte','My passport','pasaporteEscena','nav-mi-pasaporte','pasaporte']],true)
   +rejilla([['ahora','Ahora · Luego · Después','Now · Next · Later','ahoraEscena','nav-ahora-luego-despues','ahora'],
   ['micalma','Mi calma','My calm','calmaEscena','calma-respira','calma']],true)},
 cuidadorimporta:{t:['Cuidador también importa','Caregiver, you matter too'],sub:['Estás cansado, no eres mal padre ni mala madre','You are tired; that does not make you a bad parent'],cuerpo:()=>rejilla([
   ['c1','Respiro 60 segundos','60-second breather','calmaEscena','cuidador-respiro-60','cuidrespiro'],
   ['c2','Pausa segura','Safe pause','pausaEscena','cuidador-pausa-segura','cuidpausa'],
   ['c3','Pedir relevo','Ask for relief','llamarFamilia','cuidador-pedir-relevo','cuidrelevo'],
   ['c4','Cuando todo colapsa','When everything collapses','sosAyudaEscena','cuidador-cuando-colapsa','cuidcolapsa']],true)
   +`<p class="sos-nota" style="margin:10px auto 0">${T('Pedir relevo es cuidar. Si hay riesgo de daño, distancia segura y emergencias de tu país ahora. OKAPIZO no llama por ti.','Asking for relief is caring. If there is a risk of harm, keep a safe distance and call your country emergency number now. OKAPIZO does not call for you.')}</p>`},
 cuidrespiro:{t:['Respiro 60 segundos','60-second breather'],sub:['Estás cansado, no eres mal padre ni mala madre','You are tired; that does not make you a bad parent'],cuerpo:()=>`
   <div class="cuid-wrap">
     <div class="cuid-reloj" role="timer" aria-label="${T('Segundos que quedan','Seconds left')}">
       <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="cuid-anillo-fondo" cx="100" cy="100" r="84"/><circle id="cuid-anillo" class="cuid-anillo" cx="100" cy="100" r="84"/></svg>
       <div class="cuid-num" id="cuid-num">60</div>
     </div>
     <p class="cuid-frase" id="cuid-frase" role="status"></p>
     <div class="sos-acciones cuid-acciones">
       <button class="sos-accion principal" data-cuid-respiro>${T('Empezar mi minuto','Start my minute')}</button>
       <button class="sos-accion" data-cuid-parar>${T('Parar con calma','Stop gently')}</button>
     </div>
     <p class="sos-nota">${T('Quédate cerca si te necesita: puerta abierta o a la vista si no puede estar solo. Salir un momento no es abandonar. Nunca lo encierres.','Stay nearby if they need you: door open or in sight if they cannot be alone. Stepping away for a moment is not abandoning. Never lock them in.')}</p>
     <p class="sos-nota" id="cuid-msg" role="status"></p>
   </div>`},
 cuidpausa:{t:['Pausa segura','Safe pause'],sub:['Salir sin abandonar','Step away without abandoning'],cuerpo:()=>`
   <div class="cuid-wrap">
     ${pasosCuidador('pausa',[
       ['1 · Asegura','1 · Make it safe','Tu persona en un sitio seguro, a la vista o con otro adulto. Nunca encerrada ni sola si no puede estar sola.','Your person somewhere safe, in sight or with another adult. Never locked in or alone if they cannot be alone.'],
       ['2 · Aléjate un paso','2 · Step away','Puerta abierta, pasillo o balcón cercano. Sales sin abandonar: sigues cerca.','Door open, hallway or nearby balcony. You step away without abandoning: you stay close.'],
       ['3 · Respira y decide','3 · Breathe and decide','Agua, aire, hombros abajo. Después eliges: seguir, relevo o emergencias.','Water, air, shoulders down. Then you choose: continue, relief or emergencies.']])}
     <div class="sos-acciones cuid-acciones">
       <button class="sos-accion principal" data-ir="cuidrespiro" data-clip="cuidador-respiro-60" data-esencial="1">${T('Respiro 60','60-second breather')}</button>
       <button class="sos-accion" data-ir="cuidrelevo" data-clip="cuidador-pedir-relevo" data-esencial="1">${T('Pedir relevo','Ask for relief')}</button>
     </div>
   </div>`},
 cuidrelevo:{t:['Pedir relevo','Ask for relief'],sub:['Pedir relevo es cuidar','Asking for relief is caring'],cuerpo:()=>{
   const tel=telConfianza(),msg=mensajeRelevo();
   return `<div class="cuid-wrap">
     ${tel?`<a class="sos-accion principal cuid-grande" href="tel:${tel}">${T('Pedir relevo ahora','Ask for relief now')} · ${esc(tel)}</a>`
          :`<p class="sos-nota cuid-aviso">${T('Guarda aquí el teléfono de tu relevo. Solo el número, solo en este teléfono.','Save your relief phone number here. Just the number, just on this phone.')}</p>`}
     <label class="cuid-label" for="cuid-tel">${T('Teléfono de mi relevo','My relief phone number')}</label>
     <input class="cuid-input" id="cuid-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+34 600 000 000" value="${esc(tel)}">
     <label class="cuid-label" for="cuid-texto">${T('Mensaje ya escrito (puedes cambiarlo)','Ready-written message (you can change it)')}</label>
     <textarea class="cuid-input cuid-texto" id="cuid-texto" rows="4">${esc(msg)}</textarea>
     <div class="sos-acciones cuid-acciones">
       <button class="sos-accion" data-cuid-guardar>${T('Guardar en este teléfono','Save on this phone')}</button>
       ${tel?`<a class="sos-accion" href="sms:${tel}?&body=${encodeURIComponent(msg)}">${T('Enviar SMS','Send SMS')}</a>`:''}
     </div>
     <div class="sos-acciones cuid-acciones">
       <button class="sos-accion" data-cuid-compartir>${T('Compartir mensaje','Share message')}</button>
       ${tel?`<button class="sos-mini" data-cuid-borrar>${T('Borrar el número guardado','Delete the saved number')}</button>`:''}
     </div>
     <p class="sos-nota">${T('OKAPIZO no envía nada por ti ni promete que respondan: tu teléfono abre la llamada o el mensaje y tú confirmas.','OKAPIZO sends nothing for you and does not promise an answer: your phone opens the call or message and you confirm.')}</p>
     <p class="sos-nota" id="cuid-msg" role="status">${esc(cuidMensaje)}</p>
   </div>`;}},
 cuidcolapsa:{t:['Cuando todo colapsa','When everything collapses'],sub:['Estás cansado, no eres mal padre ni mala madre','You are tired; that does not make you a bad parent'],cuerpo:()=>{
   const tel=telConfianza(),em=numeroEmergencias();
   return `<div class="cuid-wrap">
     ${pasosCuidador('colapsa',[
       ['1 · Distancia segura','1 · Safe distance','Un paso atrás, manos libres. Baja estímulos: luz, ruido, gente.','One step back, hands free. Lower stimulation: light, noise, people.'],
       ['2 · Seguridad primero','2 · Safety first','Si hay riesgo de daño, no sujetes ni encierres a nadie. Aleja lo peligroso solo si puedes sin riesgo.','If there is a risk of harm, do not hold or lock anyone in. Move dangerous things only if you can do so safely.'],
       ['3 · Pide ayuda ya','3 · Ask for help now','Relevo o emergencias. Pedir ayuda es cuidar, también de ti.','Relief or emergencies. Asking for help is caring, for you too.']])}
     <div class="sos-acciones cuid-acciones">
       ${tel?`<a class="sos-accion principal" href="tel:${tel}">${T('Llamar a mi relevo','Call my relief')}</a>`
            :`<button class="sos-accion principal" data-ir="cuidrelevo" data-clip="cuidador-pedir-relevo" data-esencial="1">${T('Guardar mi relevo','Save my relief')}</button>`}
       <button class="sos-accion peligro" data-ir="sosemergencias" data-esencial="1">${T('Emergencias','Emergencies')} ${esc(em)}</button>
     </div>
     <label class="cuid-label" for="cuid-em">${T('Número de emergencias de tu país (editable)','Your country emergency number (editable)')}</label>
     <div class="sos-acciones cuid-acciones">
       <input class="cuid-input cuid-em" id="cuid-em" type="tel" inputmode="tel" value="${esc(em)}">
       <button class="sos-accion" data-cuid-em-guardar>${T('Guardar','Save')}</button>
     </div>
     <p class="sos-nota">${T('OKAPIZO no llama por ti ni promete rescate: al tocar, tu teléfono marca y tú hablas.','OKAPIZO does not call for you or promise rescue: when you tap, your phone dials and you speak.')}</p>
     <p class="sos-nota" id="cuid-msg" role="status">${esc(cuidMensaje)}</p>
   </div>`;}},
 plan:{t:['Plan de crisis','Crisis plan'],sub:['Para enseñar ya','To show right away'],cuerpo:()=>`<div class="grid2">`
   +tarjeta(['p1','Háblame suave','Speak softly to me','suaveEscena','plan-suave'],0,true)
   +tarjeta(['p2','Dame espacio','Give me space','dameEspacio','plan-espacio'],1,true)
   +tarjeta(['p3','Mi calma','My calm','calmaEscena','plan-calma','calma'],2,true)
   +tarjetaPersona('confianza',3,true)+`</div>`},
 tarjeta:{t:['Mi tarjeta','My card'],sub:['Para enseñar ya','To show right away'],cuerpo:()=>{const tel=telConfianza();
   return tarjetaPersona('yo',0,true,true)
   +`<div class="grid2">`+tarjeta(['t2','Necesito calma','I need calm','calmaEscena','tarjeta-calma'],1,true)
   +tarjeta(['t3','Háblame suave','Speak softly','suaveEscena','tarjeta-suave'],2,true)
   +tarjetaPersona('confianza',3,true)+tarjetaPersona('familia',0,true)+`</div>`
   +(tel?`<a class="sos-accion principal sos-llamar-grande" href="tel:${tel}" data-sos-llamar>${T('Llamar a mi familia','Call my family')} · ${esc(tel)}</a>`
        :`<button class="sos-accion principal sos-llamar-grande" data-ir="sosguardar">${T('Guardar el número de mi familia para llamar desde aquí','Save my family number to call from here')}</button>`);}},
 pasaporte:{t:['Mi pasaporte','My passport'],sub:['Esto soy yo','This is me'],cuerpo:()=>rejilla([
   ['pp1','Lo que me gusta','What I like','gustaEscena','pasaporte-gusta','perfilsec:gusta'],['pp2','Lo que me calma','What calms me','calmaEscena','pasaporte-calma','perfilsec:calma'],
   ['pp3','Lo que me molesta','What bothers me','molestaCat','pasaporte-molesta','perfilsec:molesta'],['pp4','Cómo ayudarme','How to help me','comoAyudarme','pasaporte-ayuda','perfilsec:ayuda']],true)},
 ahora:{t:['Ahora · Luego · Después','Now · Next · Later'],cuerpo:()=>HT_ZONA+htBotonCuidador()},
 mivoz:{t:['Mi voz','My voice'],sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>`
   <div class="fijos">${[['si','Sí','Yes','siEscena','mivoz-si'],['no','No','No','noEscena','mivoz-no'],['ayuda','Ayuda','Help','ayudaEscena','mivoz-ayuda']].map(c=>`<button class="fijo" data-fija="${c[4]}" data-esencial="1">${picLineaId(c[0])?`<img class="pic" src="${picLineaId(c[0])}" alt="">`:imgLinea(c[3])}<p>${T(c[1],c[2])}</p></button>`).join('')}</div>`
   +rejilla([['emociones','Emociones','Feelings','emocionesCat','mivoz-cat-emociones','emociones'],['lugares','Lugares','Places','lugaresCat','mivoz-cat-lugares','lugares'],
     ['personas','Personas','People','personasCat','mivoz-cat-personas','personas'],['necesidades','Necesidades','Needs','necesidadesCat','mivoz-cat-necesidades','necesidades']],true)
   +`<button class="card-ancha" data-ir="propia" data-clip="nav-mi-voz-propia" data-esencial="1"><img class="pic-ancha" src="assets/pictogramas-linea-v9/mi-voz-propia.svg" alt="" style="width:118px;height:118px;object-fit:contain"><span>${T('Mi voz propia','My own voice')}<small>${T('No quiero · Para · Quiero salir','I do not want to · Stop · I want to go out')}</small></span>${BOC}</button>`},
 propia:{t:['Mi voz propia','My own voice'],sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>fijas([
   ['v1','No quiero','I do not want to','noQuiero','propia-no-quiero'],['v2','Para','Stop','paraEscena','propia-para'],
   ['v3','Hay ruido','There is noise','ruidoEscena','propia-ruido'],['v4','Quiero salir','I want to go out','salirEscena','propia-quiero-salir'],
   ['v5','Quiero estar solo','I want to be alone','soloEscena','propia-quiero-solo'],['v6','Necesito espacio','I need space','espacioEscena','propia-espacio'],
   ['v7','No me toques','Do not touch me','noToques','propia-no-me-toques'],['v8','Ayuda con esto','Help me with this','ayudaEsto','propia-ayuda-con-esto']],true)},
 emociones:{t:['Emociones','Feelings'],cuerpo:()=>fijas([['e1','Feliz','Happy','felizEscena','mivoz-emociones-feliz'],['e2','Triste','Sad','tristeEscena','mivoz-emociones-triste'],['e3','Enfadado','Angry','enfadadoEscena','mivoz-emociones-enfadado'],['e4','Calmado','Calm','calmadoCara','mivoz-emociones-calmado']],true)},
 lugares:{t:['Lugares','Places'],cuerpo:()=>HT_ZONA+htBotonCuidador()},
 personas:{t:['Personas','People'],sub:['Mi gente, con su foto','My people, with their photo'],cuerpo:()=>`<div class="grid2">`
   +tarjetaPersona('mama',0,true)+tarjetaPersona('papa',1,true)+tarjetaPersona('familia',2,true)+tarjetaPersona('confianza',3,true)
   +`</div>`+botonCuidador()},
 necesidades:{t:['Necesidades','Needs'],cuerpo:()=>HT_ZONA+htBotonCuidador()},
 meduele:{t:['Me duele','It hurts'],cuerpo:()=>'<div id="ht-meduele" style="display:flex;flex-direction:column;flex:1;min-height:0"></div>'},
 calma:{t:['Calma','Calm'],cuerpo:()=>`<div class="esp-scroll calma-scroll">
   ${edad!=='familia'?`<button class="card-ancha cuidador-en-calma" data-ir="cuidadorimporta" data-clip="cuidador-intro" data-esencial="1" aria-label="${T('Cuidador también importa','Caregiver, you matter too')}"><img class="pic-ancha" src="assets/pictogramas-linea-v15/cuidador-importa.jpg" alt=""><span>${T('Cuidador también importa','Caregiver, you matter too')}<small>${T('Respiro · Pausa segura · Pedir relevo','Breather · Safe pause · Ask for relief')}</small></span>${BOC}</button>`:''}
   <button class="globo-wrap ${respira.activo?'respirando':''}" data-respira aria-label="${T('Respira conmigo','Breathe with me')}">
    <img class="globo" src="assets/pictogramas-linea-v9/globo.svg" alt="">
    <span class="globo-texto">${respira.activo?T('Respirando contigo… toca para parar','Breathing with you… tap to stop'):T('Toca y respira conmigo','Tap and breathe with me')}</span>
   </button>
   <div class="ingreso-voz">${[1,5,10].map(m=>`<button data-min="${m}" class="${respira.min===m?'on':''}" aria-label="${m} min">${m} min</button>`).join('')}</div>
   <div id="ht-calma-voz"></div>
   <p class="esp-nota">${T('Grabada por tu familia para cuando no estén. Modo cuidador: micrófono graba, camarita pone su foto.','Recorded by your family for when they are not there. Caregiver mode: microphone records, camera adds their photo.')}</p>
   <div class="sonidos-fila">${[['blanco','Ruido blanco','White noise','sonido','calma-blanco'],['rosa','Ruido rosa','Pink noise','sonido','calma-rosa'],['marron','Ruido marrón','Brown noise','sonido','calma-marron']].map((c,i)=>tarjeta(c,i+1,true)).join('')}</div></div>`},
 sos:{t:['SOS','SOS'],sub:['Ayuda ahora','Help now'],cuerpo:()=>{
   const tel=telConfianza();
   const conf=persona('confianza');const llamar=tel
     ?`<a class="card" style="background:${FONDOS[1]}" href="tel:${tel}" data-sos-llamar data-esencial="1" aria-label="${T('Llamar a mi familia','Call my family')}">${imgLinea('llamarFamilia')}<p>${conf.nombre?T('Llamar a ','Call ')+esc(conf.nombre):T('Llamar a mi familia','Call my family')}</p>${BOC}</a>`
     :`<button class="card" style="background:${FONDOS[1]}" data-ir="sosguardar" data-esencial="1" aria-label="${T('Llamar a mi familia','Call my family')}">${imgLinea('llamarFamilia')}<p>${T('Llamar a mi familia','Call my family')}</p>${BOC}</button>`;
   return `<div class="grid2 densa sos">
    <button class="card" style="background:${FONDOS[0]}" data-ir="sosayuda" data-clip="sos-ayuda" data-esencial="1" aria-label="${T('Necesito ayuda ahora','I need help now')}">${imgLinea('sosAyudaEscena')}<p>${T('Necesito ayuda ahora','I need help now')}</p>${BOC}</button>
    ${llamar}
    <button class="card" style="background:${FONDOS[2]}" data-ir="sosestoy" data-clip="nav-estoy-aqui" data-esencial="1" aria-label="${T('Estoy aquí','I am here')}">${imgLinea('estoyAqui')}<p>${T('Estoy aquí','I am here')}</p>${BOC}</button>
    <button class="card" style="background:${FONDOS[3]}" data-ir="sosemergencias" data-clip="nav-emergencias" data-esencial="1" aria-label="${T('Emergencias','Emergencies')}">${imgLinea('sosEscena')}<p>${T('Emergencias','Emergencies')} ${numeroEmergencias()}</p>${BOC}</button>
    ${tarjeta(['plan','Plan de crisis','Crisis plan','planEscena','plan-crisis','plan'],0,true)}
    ${tarjeta(['tarjeta','Mi tarjeta','My card','tarjetaEscena','nav-mi-tarjeta','tarjeta'],1,true)}
   </div>
   ${sosMensaje?`<p class="sos-nota" role="status">${sosMensaje}</p>`:''}
   ${tel?`<a class="sos-accion principal sos-llamar-grande" href="tel:${tel}" data-sos-llamar>${T('Llamar ahora a mi familia','Call my family now')} · ${esc(tel)}</a>
   <button class="sos-mini" data-ir="sosguardar">${T('Cambiar mi número de confianza','Change my trusted number')}</button>`:''}`;}},
 sosayuda:{t:['SOS','SOS'],sub:['Para enseñar ya','To show right away'],cuerpo:()=>{
   const tel=telConfianza();
   return `<button class="sos-grande" data-sos-ayuda aria-label="${T('Necesito ayuda ahora','I need help now')}">
     ${imgLinea('sosAyudaEscena')}
     <span>${T('Necesito ayuda ahora','I need help now')}</span>${BOC}</button>
   <div class="sos-acciones">
     ${tel?`<a class="sos-accion principal" href="tel:${tel}" data-sos-llamar>${T('Llamar a mi familia','Call my family')} · ${esc(tel)}</a>`
          :`<button class="sos-accion" data-ir="sosguardar">${T('Guardar mi número','Save my number')}</button>`}
     <button class="sos-accion" data-ir="sosemergencias">${T('Emergencias','Emergencies')} ${numeroEmergencias()}</button>
   </div>`;}},
 sosguardar:{t:['Mi persona de confianza','My trusted person'],sub:['Solo en este teléfono','Only on this phone'],cuerpo:()=>`
   <div class="sos-form">
     ${imgLinea('compania')}
     <label for="sos-tel">${T('Número de mi familia o persona de confianza','My family or trusted person number')}</label>
     <input id="sos-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+34 600 000 000" value="${telConfianza().replace(/"/g,'')}">
     <button class="sos-accion principal" data-sos-guardar>${T('Guardar en este teléfono','Save on this phone')}</button>
     ${telConfianza()?`<button class="sos-mini" data-sos-borrar>${T('Borrar el número guardado','Delete the saved number')}</button>`:''}
     <p class="sos-nota">${T('Si tu familia está en otro país, escribe + y su código de país: por ejemplo +34 600 000 000. Se guarda solo en este teléfono. No se sube a ningún sitio.','If your family is in another country, write + and their country code: for example +34 600 000 000. Saved only on this phone. It is not uploaded anywhere.')}</p>
     <p class="sos-nota" id="sos-msg" role="status">${sosMensaje}</p>
   </div>`},
 sosestoy:{t:['Estoy aquí','I am here'],sub:['Solo con tu permiso','Only with your permission'],cuerpo:()=>{
   const u=sosUbicacion;
   return `<div class="sos-form">
     ${imgLinea('pin')}
     ${u?`<p class="sos-coords">${u.lat.toFixed(6)}, ${u.lon.toFixed(6)}</p>
          <p class="sos-nota">${T('Precisión aproximada','Approximate accuracy')}: ${Math.round(u.acc)} m</p>
          <button class="sos-accion principal" data-sos-compartir>${T('Compartir mi ubicación','Share my location')}</button>
          <a class="sos-accion" href="https://www.google.com/maps?q=${u.lat},${u.lon}" target="_blank" rel="noopener">${T('Ver en el mapa','See on the map')}</a>`
        :`<button class="sos-accion principal" data-sos-ubicar>${T('Mostrar dónde estoy','Show where I am')}</button>`}
     <p class="sos-nota">${T('Solo se muestra aquí. OKAPIZO no lo envía a ningún servidor; compartir lo decides tú.','It only shows here. OKAPIZO does not send it to any server; sharing is your choice.')}</p>
     <p class="sos-nota" id="sos-msg" role="status">${sosMensaje}</p>
   </div>`;}},
 sosemergencias:{t:['Emergencias','Emergencies'],sub:['¿Estás seguro? Solo si es una emergencia','Are you sure? Only if it is an emergency'],cuerpo:()=>`
   <div class="sos-form">
     ${imgLinea('sosEscena')}
     <p class="sos-coords">${numeroEmergencias()}</p>
     <p class="sos-nota">${T('¿Estás seguro? Llama solo si es una emergencia de verdad. Revisa que sea el número de emergencias de tu país: 112 es un ejemplo, cámbialo por el tuyo. OKAPIZO no llama por ti: al confirmar, tu teléfono marca.','Are you sure? Call only if it is a real emergency. Check this is your country emergency number: 112 is an example, change it to yours. OKAPIZO does not call for you: when you confirm, your phone dials.')}</p>
     <a class="sos-accion principal peligro" href="tel:${numeroEmergencias()}" data-sos-emergencia>${T('Sí, es una emergencia, llamar','Yes, it is an emergency, call')} ${numeroEmergencias()}</a>
     <button class="sos-accion" data-ir="sos">${T('No, volver sin llamar','No, go back without calling')}</button>
     <label for="sos-em">${T('Cambiar el número de emergencias','Change the emergency number')}</label>
     <input id="sos-em" type="tel" inputmode="tel" value="${numeroEmergencias()}">
     <button class="sos-accion" data-sos-em-guardar>${T('Guardar número','Save number')}</button>
     <p class="sos-nota" id="sos-msg" role="status">${sosMensaje}</p>
   </div>`},
 compania:{t:['Compañía','Company'],cuerpo:()=>fijas(COMPANIA)},
 encasa:{t:['En casa','At home'],sub:['Especialistas y trabajar en casa hoy','Specialists and working at home today'],cuerpo:()=>edad==='ninos'?rejilla([
   ['manos','Mis manos','My hands','lavarManos','nav-mis-manos','manos'],['cuerpo2','Mi cuerpo','My body','persona','mirate-cuerpo','micuerpo'],
   ['pedir','Pedir y elegir','Ask and choose','hablar','nav-pedir-elegir','pedir'],['comer','Comer con calma','Eat calmly','comer','nav-comer-calma','comer']])
   :(window.OKEspecialistas?OKEspecialistas.hubEncasa(ESPCTX):rejilla(EN_CASA))},
 manos:{t:['Mis manos','My hands'],cuerpo:()=>rejilla([['ma1','Abrir la botella','Open the bottle','botellaEscena','nav-abrir-botella','pasos:botella'],['ma2','Botones','Buttons','botonesEscena','nav-botones','pasos:botones'],['ma3','Apretar un cojín','Squeeze a cushion','cojinEscena','nav-apretar-cojin','pasos:cojin'],['ma4','Empujar la pared','Push the wall','paredEscena','nav-empujar-pared','pasos:pared']])},
 micuerpo:{t:['Mi cuerpo','My body'],cuerpo:()=>fijas([['mc1','Me duele','It hurts','duele','cuerpo-duele'],['mc2','Necesito baño','I need the bathroom','banoEscena','cuerpo-bano'],['mc3','Tengo frío','I am cold','frioEscena','cuerpo-frio'],['mc4','Tengo calor','I am hot','calorEscena','cuerpo-calor']])},
 pedir:{t:['Pedir y elegir','Ask and choose'],cuerpo:()=>fijas([['pd1','Quiero esto','I want this','quieroEsto','pedir-esto'],['pd2','No quiero','I do not want','noQuiero','pedir-no'],['pd3','Ayuda','Help','ayudaEscena','mivoz-ayuda'],['pd4','Gracias','Thank you','graciasEscena','pedir-gracias']])},
 to:{t:['Terapia ocupacional','Occupational therapy'],sub:['Vida diaria, manos y sentidos','Daily life, hands and senses'],cuerpo:()=>OKEspecialistas.pantallaEsp('to',ESPCTX).cuerpo()},
 fono:{t:['Fonoaudiología / Logopedia','Speech and language therapy'],sub:['Comunicación, lenguaje y comer seguro','Communication, language and safe eating'],cuerpo:()=>OKEspecialistas.pantallaEsp('logopedia',ESPCTX).cuerpo()},
 mirate:{t:['Mírate con calma','Look at yourself calmly'],cuerpo:()=>OKEspecialistas.mirate(ESPCTX)},
 sensorial:{t:['Sensorial','Sensory'],cuerpo:()=>rejilla([
   ['se1','Auriculares','Headphones','auricularesEscena','mivoz-necesidades-auriculares','pasos:auriculares'],['se2','Empujar la pared','Push the wall','paredEscena','nav-empujar-pared','pasos:pared'],
   ['se3','Apretar un cojín','Squeeze a cushion','cojinEscena','nav-apretar-cojin','pasos:cojin'],['se4','Mi rincón tranquilo','My quiet corner','rinconEscena','nav-rincon-tranquilo','pasos:rincon']])},
 rutinas:{t:['Rutinas','Routines'],cuerpo:()=>HT_ZONA+htBotonCuidador()},
 midia:{t:['Mi día','My day'],cuerpo:()=>HT_ZONA+htBotonCuidador()},
 midiaeditar:{t:['Editar Mi día','Edit My day'],cuerpo:()=>{const e=midiaEdit();
  return `<div class="midia-editor">${MIDIA_BASE.map(c=>{const x=e[c[0]]||{};return `<div class="midia-fila">
   ${x.foto?`<img class="midia-foto" src="${x.foto}" alt="">`:imgLinea(c[3],'midia-foto')}
   <div class="midia-campos"><label>${T(c[1],c[2])}</label>
   <input data-midia-texto="${c[0]}" maxlength="28" value="${esc(x.texto||'')}" placeholder="${T(c[1],c[2])}">
   <label class="sos-mini midia-subir">${T('Foto propia','Own photo')}<input type="file" accept="image/*" data-midia-foto="${c[0]}" hidden></label>
   ${x.foto||x.texto?`<button class="sos-mini" data-midia-quitar="${c[0]}">${T('Quitar lo mío','Remove mine')}</button>`:''}
   </div></div>`;}).join('')}
   <p class="sos-nota">${T('La foto real de tu casa anticipa el momento mejor que un dibujo y se toca para seguir el paso, no es un álbum. Tu foto y tu texto quedan solo en este teléfono.','A real photo of your home anticipates the moment better than a drawing and is tapped to follow the step; it is not an album. Your photo and text stay only on this phone.')}</p>
   <button class="acepto activo" data-midia-guardar>${T('Guardar y volver a Mi día','Save and back to My day')}</button></div>`;}},
 comer:{t:['Comer con calma','Eat calmly'],cuerpo:()=>rejilla([
   ['comerseguros','Mis alimentos seguros','My safe foods','comer','receta-alimentos-seguros','comer-seguros'],
   ['comermesa','En la mesa','At the table','hablar','nav-comer-calma','comer-mesa'],
   ['comermomento','Mi momento','My mealtime','rutinas','nav-comer-calma','comer-momento'],
   ['comerparar','Puedo parar','I can stop','pausaEscena','comer-parar']])},
 'comer-mesa':{t:['En la mesa','At the table'],cuerpo:()=>HT_ZONA+htBotonCuidador()},
 'comer-momento':{t:['Mi momento','My mealtime'],cuerpo:()=>rejilla([
   ['r1','Desayuno','Breakfast','midia','nav-desayuno-tranquilo','receta:desayuno'],['r2','Comida','Lunch','compania','nav-comida-familia','receta:comida'],
   ['r3','Merienda','Snack','comer','nav-merienda-suave','receta:merienda'],['r4','Cena','Dinner','calma','paso-cena-tranquila','receta:cena']])},
 'comer-seguros':{t:['Mis alimentos seguros','My safe foods'],cuerpo:()=>tarjetaAlimentosSeguros('seguros')+htBotonCuidador()},
 recetas:{t:['Recetas con calma','Calm recipes'],sub:['Puedo parar. Está bien.','I can stop. It is okay.'],cuerpo:()=>rejilla([
   ['r1','Desayuno tranquilo','Calm breakfast','midia','nav-desayuno-tranquilo','receta:desayuno'],['r2','Comida en familia','Family lunch','compania','nav-comida-familia','receta:comida'],
   ['r3','Merienda suave','Gentle snack','comer','nav-merienda-suave','receta:merienda'],['r4','Cena tranquila','Calm dinner','calma','paso-cena-tranquila','receta:cena']])},
 perfil:{t:['Mi perfil sensorial','My sensory profile'],sub:['Solo en este teléfono','Only on this phone'],cuerpo:()=>{
   const g=perfilGuardado();
   const marca={bien:T('Bien ✓','Fine ✓'),'me-abruma':T('Me abruma ✓','Overwhelms me ✓'),'busco-mas':T('Busco más ✓','I seek more ✓')};
   return `<div class="grid2 sentidos">${Object.keys(SENTIDOS).map((k,i)=>{const sd=SENTIDOS[k];
     return tarjeta([k,sd.t[0],sd.t[1],sd.icono,'perfil-sentido-'+k,'sentido:'+k,g.sentidos[k]?marca[g.sentidos[k]]:T(sd.sub[0],sd.sub[1])],i);}).join('')}</div>`
    +`<button class="sos-mini" data-ht-imprimir>${T('Imprimir / guardar PDF de mi perfil','Print / save my profile as PDF')}</button>`
    +botonCuidador();}},
 misemana:{t:['Mi semana','My week'],cuerpo:()=>{const s=semanaGuardada();const m=METAS.find(x=>x[0]===s.meta);
   return rejilla([
   ['meta','Meta de la semana','Goal of the week','meta','semana-meta','meta',m?T(m[1],m[2]):T('Elige tu meta','Choose your goal')],
   ['hoy','Hoy','Today','midia','semana-hoy','hoy',s.dias[hoyClave()]?T('Marcado hoy ✓','Marked today ✓'):T('Sin marcar','Not marked yet')],
   ['avance','Mi avance','My progress','avance','nav-mi-avance','avance'],['calma2','Necesito calma','I need calm','calmaEscena','como-calma','calma']])
   +'<div id="ht-semana"></div>'+htBotonCuidador();}},
 meta:{t:['Meta de la semana','Goal of the week'],sub:['Pequeña y con calma','Small and calm'],cuerpo:()=>{const s=semanaGuardada();
   return `<div class="grid2">${METAS.map((m,i)=>`<button class="card${s.meta===m[0]?' elegida':''}" style="background:${FONDOS[i%4]}" data-meta="${m[0]}" data-clip="${m[4]}" aria-label="${T(m[1],m[2])}">${imgLinea(m[3])}<p>${T(m[1],m[2])}</p>${s.meta===m[0]?'<span class="marca">✓</span>':''}${BOC}</button>`).join('')}</div>`;}},
 hoy:{t:['Hoy','Today'],sub:['Sin castigos','Without punishment'],cuerpo:()=>{const s=semanaGuardada();const m=METAS.find(x=>x[0]===s.meta);const estado=s.dias[hoyClave()];
   return `<div class="resumen"><p class="resumen-meta">${m?T('Mi meta: ','My goal: ')+T(m[1],m[2]):T('Aún sin meta: elígela en Meta de la semana.','No goal yet: choose it in Goal of the week.')}</p>
   <p class="sos-nota">${estado==='logre'?T('Hoy marcaste: lo logré ✓','Today you marked: I did it ✓'):estado==='costo'?T('Hoy marcaste: me costó. Está bien.','Today you marked: it was hard. That is okay.'):T('¿Cómo fue hoy?','How was today?')}</p></div>
   <div class="grid2"><button class="card${estado==='logre'?' elegida':''}" style="background:${FONDOS[0]}" data-hoy="logre" aria-label="${T('Lo logré hoy','I did it today')}">${imgLinea('avance')}<p>${T('Lo logré hoy','I did it today')}</p>${BOC}</button>
   <button class="card${estado==='costo'?' elegida':''}" style="background:${FONDOS[1]}" data-hoy="costo" aria-label="${T('Me costó hoy','It was hard today')}">${imgLinea('cansadoEscena')}<p>${T('Me costó hoy','It was hard today')}</p>${BOC}</button></div>`;}},
 avance:{t:['Mi avance','My progress'],cuerpo:()=>{const s=semanaGuardada();const vals=Object.values(s.dias);
   const logrados=vals.filter(v=>v==='logre').length,costaron=vals.filter(v=>v==='costo').length;
   const m=METAS.find(x=>x[0]===s.meta);
   return `<div class="resumen"><p class="resumen-meta">${m?T('Mi meta: ','My goal: ')+T(m[1],m[2]):T('Aún sin meta elegida.','No goal chosen yet.')}</p>
   <p class="sos-nota">${T('Días que lo logré','Days I did it')}: <b>${logrados}</b> · ${T('Días que me costó','Hard days')}: <b>${costaron}</b></p>
   <p class="sos-nota">${T('Guardado solo en este teléfono.','Saved only on this phone.')}</p></div>`
   +fijas([['a1','Lo que logré','What I achieved','meta','avance-logre'],['a2','Me costó','It was hard','cansadoEscena','avance-costo'],
   ['a3','Seguir mañana','Continue tomorrow','midia','avance-manana'],['a4','Celebrar','Celebrate','avance','avance-celebrar']]);}},
 comunicarme:{t:['Comunicarme','Communicate'],cuerpo:()=>rejilla([
   ['familia','Familia','Family','compania','mivoz-personas-familia','personas'],['frases','Frases rápidas','Quick phrases','hablar','nav-frases-rapidas','frases'],
   ['comoestoy','Cómo estoy','How I am','felizEscena','nav-como-estoy','comoestoy'],['especialistas','Especialistas','Specialists','persona','nav-especialistas','especialistas']])},
 frases:{t:['Frases rápidas','Quick phrases'],cuerpo:()=>fijas([
   ['fr1','Necesito ayuda','I need help','ayudaEscena','frases-ayuda'],['fr2','Necesito un descanso','I need a break','pausaEscena','frases-descanso'],
   ['fr3','No entiendo','I do not understand','hablar','frases-noentiendo'],['fr4','¿Puedes repetir?','Can you repeat?','hablar','frases-repetir']])},
 comoestoy:{t:['Cómo estoy','How I am'],cuerpo:()=>fijas([
   ['ce1','Estoy bien','I am well','felizEscena','como-bien'],['ce2','Estoy cansado','I am tired','cansadoEscena','como-cansado'],
   ['ce3','Estoy nervioso','I am nervous','nerviosoEscena','como-nervioso'],['ce4','Necesito calma','I need calm','calmaEscena','como-calma']])},
 especialistas:{t:['Especialistas','Specialists'],sub:['Quién me ayuda','Who helps me'],cuerpo:()=>OKEspecialistas.hubEspecialistas(ESPCTX)},
 cuidador:{t:['Modo cuidador','Caregiver mode'],sub:['Solo en este teléfono','Only on this phone'],cuerpo:()=>{
   const hay=!!pinGuardado();
   return `<div class="sos-form">${imgLinea('lockEscena')}
   <p class="sos-nota">${hay?T('Escribe tu PIN de 4 dígitos para editar fotos, nombres y el perfil.','Enter your 4-digit PIN to edit photos, names and the profile.')
     :T('Crea un PIN de 4 dígitos para proteger la edición. Guárdalo bien: si se olvida, habrá que borrar los datos de la app en el navegador.','Create a 4-digit PIN to protect editing. Keep it safe.')}</p>
   <label for="pin">${T('PIN de 4 dígitos','4-digit PIN')}</label>
   <input id="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="••••">
   ${hay?'':`<label for="pin2">${T('Repite el PIN','Repeat the PIN')}</label><input id="pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="••••">`}
   <button class="sos-accion principal" data-pin-entrar>${hay?T('Entrar','Enter'):T('Crear PIN y entrar','Create PIN and enter')}</button>
   <p class="sos-nota">${T('Protección sencilla, no seguridad absoluta: cuida también el teléfono. La sesión dura 5 minutos.','Simple protection, not absolute security. The session lasts 5 minutes.')}</p>
   <p class="sos-nota" id="cuidador-msg" role="status">${esc(cuidadorMsg)}</p></div>`;}},
 editar:{t:['Editar persona','Edit person'],sub:['Solo en este teléfono','Only on this phone'],cuerpo:()=>{
   const p=persona(editando||'mama');
   return `<div class="sos-form editar-form">
   ${p.foto?`<img class="foto-grande" src="${p.foto}" alt="">`:imgLinea(p.icono)}
   <p class="resumen-meta">${esc(p.defecto)}</p>
   <label class="sos-accion" for="foto-input">${T('Cambiar foto','Change photo')}</label>
   <input id="foto-input" type="file" accept="image/*" class="oculto-input">
   ${p.foto?`<button class="sos-mini" data-borrar-foto>${T('Borrar foto','Delete photo')}</button>`:''}
   <label for="nombre-input">${T('Nombre','Name')}</label>
   <input id="nombre-input" type="text" maxlength="40" autocomplete="off" value="${esc(p.nombre)}" placeholder="${esc(p.defecto)}">
   <label for="detalle-input">${p.esp?T('Especialidad','Specialty'):T('Detalle (opcional)','Detail (optional)')}</label>
   <input id="detalle-input" type="text" maxlength="60" autocomplete="off" value="${esc(p.detalle)}" placeholder="${p.esp?esc(p.defecto):''}">
   <button class="sos-accion principal" data-guardar-persona>${T('Guardar en este teléfono','Save on this phone')}</button>
   <p class="sos-nota">${T('La foto real sirve para reconocer y anticipar quién viene, no es un álbum: se toca para comunicar. Nada se sube; el nombre se ve en pantalla y la voz dice la frase genérica cálida, sin voz robot.','The real photo is for recognising and anticipating who is coming, it is not an album: it is tapped to communicate. Nothing is uploaded; the name shows on screen and the voice says the warm generic phrase, with no robot voice.')}</p>
   <p class="sos-nota" id="editar-msg" role="status"></p></div>`;}},
 hablar:{t:['Hablar y socializar','Talk and socialize'],sub:['Elige un lugar','Choose a place'],cuerpo:()=>'<div id="ht-hablar" style="display:flex;flex-direction:column;flex:1;min-height:0"></div>'+htBotonCuidador()},
 jugar:{t:['Jugar','Play'],cuerpo:()=>rejilla(EDADES[edad].juegos.map((j,i)=>['juego'+i,j[0],j[1],'jugar',j[2],(edad==='jovenes'&&i===0)?'hablar':'juego:'+i]))},
 biblioteca:{t:['Biblioteca','Library'],sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>rejilla([
   ['biblugares','Lugares','Places','lugaresCat','bib-lugares','biblugares'],
   ['bibterapias','Terapias','Therapies','persona','bib-terapias','bibterapias'],
   ['bibanimales','Animales','Animals','jugar','bib-animales','bibanimales'],
   ['bibmidia','Mi día','My day','midia','nav-mi-dia','midia']])},
 biblugares:{t:['Lugares','Places'],sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>rejilla([
   ['bib-hospital','Hospital','Hospital','persona','bib-hospital'],['bib-piscina','Piscina','Pool','jugar','bib-piscina','piscina'],
   ['bib-parque','Parque','Park','parqueEscena','mivoz-lugares-parque'],['bib-dentista','Dentista','Dentist','persona','bib-dentista']])
   +`<button class="card-ancha" data-ir="biblugares2" data-clip="bib-lugares"><span>${T('Más lugares','More places')}</span>${BOC}</button>`},
 biblugares2:{t:['Más lugares','More places'],sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>rejilla([
   ['bib-peluqueria','Peluquería','Hairdresser','persona','bib-peluqueria'],
   ['bib-transporte','Transporte','Transport','persona','bib-transporte'],
   ['bib-supermercado','Supermercado','Supermarket','persona','bib-supermercado'],
   ['bib-farmacia','Farmacia','Pharmacy','persona','bib-farmacia']])},
 piscina:{t:['Piscina','Pool'],sub:['Anticipar, entrar en calma y salir bien','Anticipate, enter calmly and leave well'],cuerpo:()=>`
   <div class="esp-scroll">
   <div id="ht-zona" style="display:flex;flex-direction:column;flex:0 0 205px;min-height:205px"></div>
   <p class="esp-nota">${T('Hazla tuya: foto real de tu piscina y voz de casa. Toca para oírla; cámara, lápiz y micrófono editan en modo cuidador.','Make it yours: a real photo of your pool and the family voice. Tap to hear it; camera, pencil and microphone edit in caregiver mode.')}</p>
   <section class="esp-sec"><h3><span class="esp-inf">∞</span>${T('En qué puede ayudar','How it can help')}</h3><p>${T('El agua abraza el cuerpo y ayuda a sentirlo; flotar permite moverse sin cargar todo el peso. La evidencia acuática es prometedora, no una promesa: no sustituye terapias ni a tu médico.','Water hugs the body and helps feel it; floating lets you move without bearing all the weight. Aquatic evidence is promising, not a promise: it does not replace therapies or your doctor.')}</p></section>
   <section class="esp-sec"><h3><span class="esp-inf">∞</span>${T('Ir a la piscina, paso 1 · 2 · 3','Going to the pool, steps 1 · 2 · 3')}</h3>
    <div class="esp-paso"><b>1</b><p>${T('En casa: mira la foto, escucha la voz de casa y prepara la mochila en el mismo orden.','At home: look at the photo, listen to the family voice and pack the bag in the same order.')}</p></div>
    <div class="esp-paso"><b>2</b><p>${T('Al llegar: vestuario, ducha y pies en el agua, sin prisa. Mirar también está bien.','On arrival: changing room, shower and feet in the water, no hurry. Watching is okay too.')}</p></div>
    <div class="esp-paso"><b>3</b><p>${T('Entra despacio con un adulto, juega a tu ritmo y sal con la señal acordada: ducha, ropa seca y merienda.','Enter slowly with an adult, play at your pace and leave with the agreed signal: shower, dry clothes and a snack.')}</p></div></section>
   <section class="esp-sec"><h3><span class="esp-inf">∞</span>${T('Qué llevar','What to bring')}</h3><p>${T('Bañador, toalla, chanclas, ropa seca, agua y merienda. Lo mismo, en el mismo orden, cada vez.','Swimsuit, towel, flip-flops, dry clothes, water and a snack. The same, in the same order, every time.')}</p></section>
   <section class="esp-sec alerta"><h3><span class="esp-inf">∞</span>${T('Seguridad, siempre','Safety, always')}</h3><p>${T('Nunca solo, ni en el borde ni con flotador: un adulto mirando todo el tiempo. El ahogamiento puede ser silencioso. Sal si hay frío, miedo o cansancio; si hay epilepsia o problemas de corazón, oídos o piel, pregunta antes a tu médico.','Never alone, not on the edge and not with a float: an adult watching the whole time. Drowning can be silent. Leave if there is cold, fear or tiredness; with epilepsy or heart, ear or skin problems, ask your doctor first.')}</p></section>
   </div>`+htBotonCuidador()},
 bibterapias:{t:['Terapias','Therapies'],sub:['Toca y entra','Tap and enter'],cuerpo:()=>OKEspecialistas.bibTerapias(ESPCTX)},
 bibanimales:{t:['Animales','Animals'],sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>rejilla([
   ['bib-perro','Perro','Dog','jugar','bib-perro'],['bib-gato','Gato','Cat','jugar','bib-gato'],
   ['bib-casa','Casa','Home','casa','mivoz-lugares-casa'],['bib-parque2','Parque','Park','parqueEscena','mivoz-lugares-parque']])},
 generica:{t:['OKAPIZO','OKAPIZO'],cuerpo:()=>fijas(COMPANIA)}
};
const PASOS={
 botella:[['Botella cerrada','Closed bottle','botellaEscena'],['Gira la tapa despacio','Turn the cap slowly','botellaEscena'],['Lo hice, a beber','I did it, drink','aguaEscena']],
 botones:[['Miro el botón','I look at the button','botonesEscena'],['Lo paso despacio','I push it slowly','botonesEscena'],['Lo hice','I did it','avance']],
 mochila:[['Abro la mochila','I open the backpack','mochilaEscena'],['Guardo mis cosas','I put my things in','mochilaEscena'],['La cierro','I close it','avance']],
 cocina:[['Preparo todo','I get everything ready','cocinaEscena'],['Cocino con calma','I cook calmly','cocinaEscena'],['Lo hice','I did it','avance']],
 auriculares:[['Busco mis auriculares','I find my headphones','auricularesEscena'],['Me los pongo','I put them on','auricularesEscena'],['Ya estoy mejor','I feel better','calmaEscena']],
 pared:[['Manos en la pared','Hands on the wall','paredEscena'],['Empujo fuerte','I push hard','paredEscena'],['Suelto y respiro','I let go and breathe','respira']],
 cojin:[['Busco mi cojín','I find my cushion','cojinEscena'],['Lo aprieto','I squeeze it','cojinEscena'],['Suelto despacio','I let go slowly','calmaEscena']],
 rincon:[['Voy a mi rincón','I go to my corner','rinconEscena'],['Me siento','I sit down','rinconEscena'],['Estoy en calma','I am calm','calmaEscena']],
 manana:[['Me despierto','I wake up','midia'],['Me visto','I get dressed','persona'],['Desayuno','Breakfast','comer']],
 bano:[['Me lavo','I wash','lavarManos'],['Me cepillo los dientes','I brush my teeth','espejo'],['Lo hice','I did it','avance']],
 noche:[['Cena tranquila','Calm dinner','comerEscena'],['Me pongo el pijama','I put on pajamas','persona'],['A dormir','Time to sleep','descansoEscena']],
 probar:[['Miro la comida','I look at the food','comerEscena'],['Pruebo poquito','I try a little','comerEscena'],['Está bien','It is okay','felizEscena']],
 desayuno:[['Preparo el desayuno','I make breakfast','midia'],['Como despacio','I eat slowly','comer'],['Lo hice','I did it','avance']],
 comida:[['Nos sentamos juntos','We sit together','compania'],['Comemos con calma','We eat calmly','comerEscena'],['Gracias','Thank you','graciasEscena']],
 merienda:[['Elijo mi merienda','I choose my snack','comerEscena'],['Como despacio','I eat slowly','comerEscena'],['Lo hice','I did it','avance']],
 cena:[['Cena tranquila','Calm dinner','comerEscena'],['Como despacio','I eat slowly','comerEscena'],['A descansar','Time to rest','descansoEscena']]
};
function pantallaPasos(clave){
 const lista=PASOS[clave]||PASOS.botella;
 return {t:[lista[0][0]+' · 1·2·3',lista[0][1]+' · 1·2·3'],cuerpo:()=>pasos(lista)};
}
function pantallaPerfil(clave){
 const s=PERFIL_SECCIONES[clave]||PERFIL_SECCIONES.calma;
 const titulo=edad==='familia'?s.tf:s.t;
 return {t:titulo,sub:['Toca y suena','Tap and it speaks'],cuerpo:()=>{
  const g=perfilGuardado();const sel=g.sel[clave]||[];const texto=g.texto[clave]||'';
  const opciones=`<div class="grid3">${s.opciones.map((o,i)=>`<button class="card opcion${sel.includes(o[0])?' elegida':''}" style="background:${FONDOS[i%4]}" data-perfil-opcion="${o[0]}" data-clip="${o[4]}" aria-pressed="${sel.includes(o[0])}" aria-label="${T(o[1],o[2])}">${imgLinea(o[3])}<p>${T(o[1],o[2])}</p>${sel.includes(o[0])?'<span class="marca">✓</span>':''}${BOC}</button>`).join('')}</div>`;
  const caja=esCuidador()
   ?`<div class="perfil-texto"><label for="perfil-texto">${T('Texto del cuidador (opcional)','Caregiver text (optional)')}</label>
     <textarea id="perfil-texto" maxlength="280" rows="2" placeholder="${T('Escribe aquí con calma…','Write here calmly…')}">${esc(texto)}</textarea>
     <button class="sos-accion principal" data-guardar-perfil-texto>${T('Guardar en este teléfono','Save on this phone')}</button></div>`
   :`<div class="perfil-texto">${texto?`<p class="sos-nota">“${esc(texto)}”</p>`:''}
     <button class="sos-mini" data-cuidador>${T('Modo cuidador para marcar y escribir','Caregiver mode to mark and write')}</button></div>`;
  return opciones+caja;}};
}
function pantallaSentido(clave){
 const sd=SENTIDOS[clave]||SENTIDOS.vista;
 return {t:sd.t,sub:sd.sub,cuerpo:()=>{
  const g=perfilGuardado();const elegido=g.sentidos[clave]||'';const ayudas=g.ayudaSentidos[clave]||[];
  const opciones=`<div class="grid3 sentido-opciones">${SENTIDO_OPCIONES.map((o,i)=>`<button class="card opcion${elegido===o[0]?' elegida':''}" style="background:${FONDOS[i%4]}" data-sentido-opcion="${o[0]}" data-clip="${o[4]}" aria-pressed="${elegido===o[0]}" aria-label="${T(o[1],o[2])}">${imgLinea(o[3])}<p>${T(o[1],o[2])}</p>${elegido===o[0]?'<span class="marca">✓</span>':''}${BOC}</button>`).join('')}</div>`;
  const queAyuda=`<p class="sentido-ayuda-titulo">${T('Qué me ayuda','What helps me')}</p><div class="grid3 sentido-ayudas">${sd.ayuda.map((o,i)=>`<button class="card opcion${ayudas.includes(o[0])?' elegida':''}" style="background:${FONDOS[(i+1)%4]}" data-sentido-ayuda="${o[0]}" data-clip="${o[4]}" aria-pressed="${ayudas.includes(o[0])}" aria-label="${T(o[1],o[2])}">${imgLinea(o[3])}<p>${T(o[1],o[2])}</p>${ayudas.includes(o[0])?'<span class="marca">✓</span>':''}${BOC}</button>`).join('')}</div>`;
  return opciones+queAyuda+`<p class="sos-nota">${T('Guardado solo en este teléfono.','Saved only on this phone.')}</p>`;}};
}
function pantallaReceta(clave){
 const r=RECETAS[clave]||RECETAS.desayuno;
 return {t:r.t,cuerpo:()=>pasosReceta(r.pasos)};
}
function pantallaJuego(i){
 const j=EDADES[edad].juegos[+i]||EDADES[edad].juegos[0];
 return {t:[j[0],j[1]],url:j[3]};
}

/* Silenciar nunca Mi voz/Calma/SOS completo (Darwin): sus categorias,
   cartillas, ruidos, Escuchar y ¿Para qué sirve? suenan aunque este
   silenciado; el resto si se silencia. Decision minutos Calma: suenan
   como Calma esencial por sonar(), igual que los ruidos; ya no se
   saltan el control creando un Audio directo.
   Corrector final C (decision de seguridad, documentada): tambien suenan
   silenciadas Esencial y su subarbol para ensenar ya (Plan de crisis,
   Mi tarjeta y Mi pasaporte: cartillas, Escuchar y ¿Para qué sirve?),
   porque son la voz de la persona ante quien este con ella en una
   crisis; silenciarlas dejaria sin voz justo lo que debe ensenarse.
   Ahora·Luego·Despues suena como cartilla de Esencial, pero sus pasos
   interiores son rutina y si se silencian. */
const PANTALLAS_ESENCIALES=new Set(['mivoz','propia','emociones','lugares','personas','necesidades','calma','sos','sosayuda','sosguardar','sosestoy','sosemergencias','esencial','plan','tarjeta','pasaporte','cuidadorimporta','cuidrespiro','cuidpausa','cuidrelevo','cuidcolapsa']);
const DESTINOS_ESENCIALES=new Set(['esencial','mivoz','meduele','calma','sos','plan','tarjeta','pasaporte','sosayuda','sosguardar','sosestoy','sosemergencias','emociones','lugares','personas','necesidades']);
function esEsencial(pantalla,clip,destino){
 return PANTALLAS_ESENCIALES.has(pantalla)||DESTINOS_ESENCIALES.has(destino)
  ||/^(mivoz|propia|persona|calma|sos|plan|tarjeta|pasaporte)-/.test(clip||'')
  ||/^nav-(esencial|mi-voz|me-duele|sos|mi-tarjeta|mi-pasaporte|estoy-aqui|emergencias)$/.test(clip||'')
  ||clip==='como-calma';
}
function enlazar(id){
 document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{
   const d=b.dataset.ir;
   const esEss=essLista().some(e=>e[0]===d);
   /* Esenciales fijos con voz en las 4 edades (Jovenes reutiliza sus
      jovenes-*; el resto, nav-* salvo Calma, que dice calma-respira). */
   const clipEss=esEss?(edad==='jovenes'?('jovenes-'+({mivoz:'mivoz',meduele:'meduele',calma:'calma',sos:'sos'}[d]||d))
     :({esencial:'nav-esencial',mivoz:'nav-mi-voz',meduele:'nav-me-duele',calma:'calma-respira',sos:'nav-sos',cuidadorimporta:'cuidador-intro'}[d])):null;
   const clip=b.dataset.clip||clipEss;
   const esencial=b.dataset.esencial==='1'||esEsencial(id,clip,d);
   /* Corrector final B: primero ir() (que para el audio anterior y pinta
      la pantalla nueva) y despues sonar el clip de navegacion, para que
      parar() no lo mate al instante. Parar al silenciar o al cambiar de
      audio sigue intacto en sonar()/silenciar. Excepcion: entrar a
      sosayuda ya suena sos-ayuda al pintar; no se duplica. */
   ir(d);
   if(clip&&!(d==='sosayuda'&&clip==='sos-ayuda'))sonar(clip,esencial);});
 /* Llamar marca directo (tel:): ningún clip antes que retrase o tape
    la llamada. Solo se para el audio que estuviera sonando. Vale para
    todos los botones de llamada y para Emergencias ya confirmado. */
 document.querySelectorAll('[data-sos-llamar],[data-sos-emergencia]').forEach(a=>{
  a.onclick=()=>{parar();detenerRespira();};});
 document.querySelectorAll('[data-fija]').forEach(b=>b.onclick=()=>sonar(b.dataset.fija,b.dataset.esencial==='1'||esEsencial(id,b.dataset.fija,null)));
 document.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{localStorage.setItem('okapizo-avatar-'+edad,b.dataset.avatar);render(pantallaActual);});
 document.querySelectorAll('[data-zona]').forEach(z=>z.onclick=()=>{
   document.querySelectorAll('[data-zona]').forEach(x=>x.classList.remove('tocada'));z.classList.add('tocada');
   sonar('meduele-'+z.dataset.zona,true);});
 const at=$('[data-atras]');if(at)at.onclick=atras;
 document.querySelectorAll('[data-ht-cuidador]').forEach(b=>b.onclick=()=>{
  if(window.OKHazlaTuya)OKHazlaTuya.pedirPin(()=>render(pantallaActual));});
 document.querySelectorAll('[data-hazla-tuya]').forEach(b=>b.onclick=()=>abrirHazlaTuya());
 const imp=$('[data-ht-imprimir]');
 if(imp)imp.onclick=()=>{if(window.OKEspecialistas)
  OKEspecialistas.imprimir(perfilGuardado(),{nombre:persona('yo').nombre,ctx:ESPCTX});
  else if(window.OKHazlaTuya)
  OKHazlaTuya.imprimirInforme(perfilGuardado(),{nombre:persona('yo').nombre});};
 const acepto=$('[data-acepto]');
 if(acepto){const cajas=[...document.querySelectorAll('[data-casilla]')];
  const pintar=()=>acepto.classList.toggle('activo',cajas.every(c=>c.checked));
  cajas.forEach(c=>c.onchange=pintar);pintar();
  acepto.onclick=()=>{if(cajas.every(c=>c.checked)){localStorage.setItem('okapizo-terminos','1');ir('ingreso2');}
   else{const d=$('#terminos-det');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'});}};};}
 document.querySelectorAll('[data-metodo]').forEach(b=>b.onclick=async()=>{
  const m=b.dataset.metodo;localStorage.setItem('okapizo-metodo',m);accesoMsg='';patronActual=[];patronPrimero='';
  if(m==='google'){
   accesoPanel='';render(pantallaActual);
   const msg=$('#acceso-msg');if(msg)msg.textContent=T('Abriendo Google…','Opening Google…');
   try{
    if(!window.OKConecta||!window.OKConecta.signInWithGoogle)throw new Error('sin-google');
    await window.OKConecta.signInWithGoogle();
   }catch(e){accesoMsg=(e&&e.code==='google-no-activado')
     ?T('Google todavía no está activado en OKAPIZO. Entra con PIN o patrón: queda guardado solo en este teléfono y no se te pedirá otra vez.','Google is not turned on in OKAPIZO yet. Enter with PIN or pattern: it stays only on this phone and will not be asked again.')
     :T('Google no se pudo abrir aquí. Prueba PIN o patrón, o inténtalo otra vez con internet.','Google could not open here. Try PIN or pattern, or try again with internet.');
    render(pantallaActual);}
   return;}
  accesoPanel=m;render(pantallaActual);});
 const pinBtn=$('[data-acceso-pin]');
 if(pinBtn)pinBtn.onclick=()=>{
  const pin=($('#acceso-pin').value||'').trim();const guardado=localStorage.getItem('okapizo-acceso-pin')||'';
  if(!/^\d{4}$/.test(pin)){accesoMsg=T('El PIN son 4 dígitos.','The PIN is 4 digits.');render(pantallaActual);return;}
  if(!guardado){const pin2=($('#acceso-pin2').value||'').trim();
   if(pin!==pin2){accesoMsg=T('Los dos PIN no coinciden. Inténtalo otra vez con calma.','The two PINs do not match. Try again calmly.');render(pantallaActual);return;}
   localStorage.setItem('okapizo-acceso-pin',hashAcceso(pin));}
  else if(hashAcceso(pin)!==guardado){accesoMsg=T('PIN incorrecto. Inténtalo otra vez con calma.','Wrong PIN. Try again calmly.');render(pantallaActual);return;}
  localStorage.setItem('okapizo-acceso-ok','pin');accesoPanel='';accesoMsg=T('✓ PIN listo. Ya puedes continuar.','✓ PIN ready. You can continue now.');render(pantallaActual);};
 /* Patrón de verdad: deslizar con el dedo (pointer events) dibuja la
    línea en vivo y al soltar entra/guarda sin botón confuso. Tocar los
    puntos uno a uno sigue valiendo como alternativa: entonces aparece
    «Entrar/Guardar este patrón» al llegar a 4. Saltar por encima de un
    punto lo incluye, como en el patrón del teléfono. */
 const confirmarPatron=()=>{
  if(patronActual.length<4){accesoMsg=T('Une 4 puntos o más, deslizando sin levantar el dedo o tocándolos uno a uno.','Join 4 or more dots, sliding without lifting your finger or tapping them one by one.');render(pantallaActual);return;}
  const clave=patronActual.join('-');const guardado=localStorage.getItem('okapizo-acceso-patron')||'';
  if(!guardado&&!patronPrimero){patronPrimero=clave;patronActual=[];accesoMsg=T('Bien. Ahora repítelo igual para guardarlo.','Good. Now repeat it the same way to save it.');render(pantallaActual);return;}
  if(!guardado&&clave!==patronPrimero){patronPrimero='';patronActual=[];accesoMsg=T('No coincidió. Crea tu patrón otra vez con calma.','It did not match. Create your pattern again calmly.');render(pantallaActual);return;}
  if(guardado&&hashAcceso(clave)!==guardado){patronActual=[];accesoMsg=T('Patrón incorrecto. Inténtalo otra vez con calma.','Wrong pattern. Try again calmly.');render(pantallaActual);return;}
  if(!guardado)localStorage.setItem('okapizo-acceso-patron',hashAcceso(clave));
  localStorage.setItem('okapizo-acceso-ok','patron');accesoPanel='';patronActual=[];patronPrimero='';
  accesoMsg=T('✓ Patrón listo. Ya puedes continuar.','✓ Pattern ready. You can continue now.');render(pantallaActual);};
 const zonaPatron=$('[data-patron-zona]');
 if(zonaPatron){
  const centros=[16.7,50,83.3];
  const pintarPatron=(dedo)=>{
   zonaPatron.querySelectorAll('[data-punto]').forEach(b=>{
    const k=+b.dataset.punto,orden=patronActual.indexOf(k);
    b.classList.toggle('on',orden>=0);b.setAttribute('aria-pressed',orden>=0);
    b.textContent=orden>=0?orden+1:'';});
   const trazo=zonaPatron.querySelector('[data-patron-trazo]');
   if(trazo){let pts=patronActual.map(k=>centros[k%3]+','+centros[Math.floor(k/3)]);
    if(dedo&&patronActual.length)pts.push(dedo);
    trazo.setAttribute('points',pts.join(' '));}
   const ok=$('[data-patron-ok]');if(ok)ok.hidden=patronActual.length<4;};
  const anadirPunto=(k)=>{
   if(patronActual.includes(k))return false;
   const ultimo=patronActual[patronActual.length-1];
   if(ultimo!==undefined){
    const x1=ultimo%3,y1=Math.floor(ultimo/3),x2=k%3,y2=Math.floor(k/3);
    if((x1+x2)%2===0&&(y1+y2)%2===0){
     const medio=((y1+y2)/2)*3+(x1+x2)/2;
     if(medio!==ultimo&&medio!==k&&!patronActual.includes(medio))patronActual.push(medio);}}
   patronActual.push(k);return true;};
  const puntoEn=(e)=>{
   let mejor=-1,distancia=1e9;
   zonaPatron.querySelectorAll('[data-punto]').forEach(b=>{
    const r=b.getBoundingClientRect();
    const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    const d=Math.hypot(dx,dy);
    if(d<distancia){distancia=d;mejor=+b.dataset.punto;}
    b.dataset.radio=Math.max(30,r.width*0.8);});
   const b=zonaPatron.querySelector('[data-punto="'+mejor+'"]');
   return distancia<=+(b&&b.dataset.radio||34)?mejor:-1;};
  const dedoEn=(e)=>{const r=zonaPatron.getBoundingClientRect();
   return Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)).toFixed(1)+','
    +Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100)).toFixed(1);};
  let deslizando=false,nuevosEnTrazo=0;
  zonaPatron.addEventListener('pointerdown',e=>{
   e.preventDefault();deslizando=true;nuevosEnTrazo=0;
   try{zonaPatron.setPointerCapture(e.pointerId);}catch(_){}
   const k=puntoEn(e);
   if(k>=0&&anadirPunto(k))nuevosEnTrazo++;
   pintarPatron(dedoEn(e));});
  zonaPatron.addEventListener('pointermove',e=>{
   if(!deslizando)return;
   e.preventDefault();
   const k=puntoEn(e);
   if(k>=0&&anadirPunto(k))nuevosEnTrazo++;
   pintarPatron(dedoEn(e));});
  const soltarPatron=(e)=>{
   if(!deslizando)return;
   deslizando=false;pintarPatron(null);
   /* Deslizar uniendo varios puntos: al soltar se confirma solo.
      Un toque suelto no confirma: se sigue tocando o se usa el botón. */
   if(nuevosEnTrazo>=2&&patronActual.length>=4)confirmarPatron();
   else if(nuevosEnTrazo>=2&&patronActual.length>0&&patronActual.length<4){
    accesoMsg=T('Faltan puntos: une 4 o más. Puedes seguir tocándolos uno a uno o borrar y deslizar otra vez.','More dots needed: join 4 or more. You can keep tapping them one by one or clear and slide again.');
    const m=$('#acceso-msg');if(m)m.textContent=accesoMsg;}};
  zonaPatron.addEventListener('pointerup',soltarPatron);
  zonaPatron.addEventListener('pointercancel',soltarPatron);
  zonaPatron.querySelectorAll('[data-punto]').forEach(b=>b.onclick=e=>{
   /* El click tras deslizar ya añadió el punto por pointer events;
      aquí solo cuenta el toque suelto como alternativa. */
   if(e.detail===0){const k=+b.dataset.punto;if(anadirPunto(k))pintarPatron(null);}});}
 const patBorrar=$('[data-patron-borrar]');
 if(patBorrar)patBorrar.onclick=()=>{patronActual=[];accesoMsg='';render(pantallaActual);};
 const patOk=$('[data-patron-ok]');
 if(patOk)patOk.onclick=confirmarPatron;
 const continuar=$('[data-continuar]');
 if(continuar)continuar.onclick=()=>{
  if(accesoOk()){ir('ingreso3');return;}
  accesoMsg=googleDisponible
   ?T('Primero elige Google, PIN o patrón y complétalo. Después podrás continuar.','First choose Google, PIN or pattern and complete it. Then you can continue.')
   :T('Primero elige PIN o patrón y complétalo. Después podrás continuar.','First choose PIN or pattern and complete it. Then you can continue.');
  render(pantallaActual);};
 const avisos=$('[data-avisos]');
 if(avisos)avisos.onclick=async()=>{const m=$('#avisos-msg');
  /* Un toque, gesto fresco: pedirAvisos nombra el estado real. Si Chrome
     ya bloqueo, no repregunta y el mensaje lo dice sin mandar a ajustes. */
  const r=await pedirAvisos();
  if(m)m.textContent=mensajeAvisos(r);};
 const instalar=$('[data-instalar]');
 if(instalar)instalar.onclick=async()=>{const m=$('#instalar-msg');
  const r=await instalarOKAPIZO();
  if(m)m.textContent=mensajeInstalar(r);};
 const lg=$('[data-lang]');if(lg)lg.onclick=()=>{lang=lang==='es'?'en':'es';localStorage.setItem('okapizo-lang',lang);htInit();render(pantallaActual);if(window.__okapizoPedirEsencial)window.__okapizoPedirEsencial();};
 document.querySelectorAll('[data-voz]').forEach(b=>b.onclick=()=>{voz=b.dataset.voz;localStorage.setItem('okapizo-voz',voz);htInit();sonar('voz-'+voz,true);render(pantallaActual);if(window.__okapizoPedirEsencial)window.__okapizoPedirEsencial();});
 const leer=$('[data-leer]'),panel=$('#leer');
 if(leer)leer.onclick=()=>{panel.textContent=textoLeer(id.startsWith('principal')?'principal':id);panel.classList.toggle('abierto');};
 const esc=$('[data-escuchar]');
 if(esc)esc.onclick=()=>{panel.classList.remove('abierto');const p=id.startsWith('principal')?'principal':id;sonar(clipEscuchar(p),esEsencial(p,null,null));};
 const pq=$('[data-paraque]');
 if(pq)pq.onclick=()=>{const p=id.startsWith('principal')?'principal':id;panel.textContent=textoLeer(p);panel.classList.add('abierto');sonarGuion(clipParaque(p),esEsencial(p,null,null));};
  const resp=$('[data-respira]');
 if(resp)resp.onclick=()=>{if(respira.activo)detenerRespira();else iniciarRespira(respira.min);};
 document.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{
   const m=+b.dataset.min;
   if(respira.activo){iniciarRespira(m);}
   else{respira.min=m;pintarRespira();sonar('calma-'+m+'min',true);}});
 const ayuda=$('[data-sos-ayuda]');
 if(ayuda){ayuda.onclick=()=>sonarEsencial('sos-ayuda','mivoz-ayuda');
   sonarEsencial('sos-ayuda','mivoz-ayuda');}
 const guardar=$('[data-sos-guardar]');
 if(guardar)guardar.onclick=()=>{
   const v=normalizarTelefono($('#sos-tel').value||'');
   if(!v){sosMensaje=mensajeTelefonoInvalido(false);
     const m=$('#sos-msg');if(m)m.textContent=sosMensaje;return;}
   localStorage.setItem(SOS_TEL,v);sosMensaje=T('✓ Número guardado en este teléfono. Ya puedes llamar a tu familia desde aquí o desde Mi tarjeta.','✓ Number saved on this phone. You can now call your family from here or from My card.');ir('sos');};
 const borrar=$('[data-sos-borrar]');
 if(borrar)borrar.onclick=()=>{localStorage.removeItem(SOS_TEL);sosMensaje='';render(pantallaActual);};
 const ubicar=$('[data-sos-ubicar]');
 if(ubicar)ubicar.onclick=()=>{
   sosMensaje=T('Pidiendo permiso al navegador…','Asking the browser for permission…');
   const m=$('#sos-msg');if(m)m.textContent=sosMensaje;
   if(!navigator.geolocation){sosMensaje=T('Este teléfono no puede mostrar la ubicación aquí.','This phone cannot show location here.');render(pantallaActual);return;}
   navigator.geolocation.getCurrentPosition(
     pos=>{sosUbicacion={lat:pos.coords.latitude,lon:pos.coords.longitude,acc:pos.coords.accuracy||0};
       sosMensaje='';render(pantallaActual);},
     ()=>{sosMensaje=T('Sin permiso no se muestra nada. Está bien: puedes llamar a tu familia o a emergencias.','Without permission nothing is shown. That is okay: you can call your family or emergencies.');
       render(pantallaActual);},
     {enableHighAccuracy:true,timeout:15000,maximumAge:60000});};
 const compartir=$('[data-sos-compartir]');
 if(compartir)compartir.onclick=async()=>{
   if(!sosUbicacion)return;
   const texto=T('Estoy aquí: ','I am here: ')+sosUbicacion.lat.toFixed(6)+', '+sosUbicacion.lon.toFixed(6)
     +' https://www.google.com/maps?q='+sosUbicacion.lat+','+sosUbicacion.lon;
   try{
     if(navigator.share){await navigator.share({text:texto});}
     else if(navigator.clipboard){await navigator.clipboard.writeText(texto);
       sosMensaje=T('Ubicación copiada. Pégala donde quieras.','Location copied. Paste it wherever you like.');render(pantallaActual);}
   }catch(e){/* compartir cancelado por la persona: nada se envía */}};
 const emGuardar=$('[data-sos-em-guardar]');
 if(emGuardar)emGuardar.onclick=()=>{
   const v=normalizarTelefono($('#sos-em').value||'',true);
   if(!v){sosMensaje=mensajeTelefonoInvalido(true);
     const m=$('#sos-msg');if(m)m.textContent=sosMensaje;return;}
   localStorage.setItem(SOS_EM,v);sosMensaje=T('Número guardado en este teléfono.','Number saved on this phone.');
   render(pantallaActual);};
 const cuidResp=$('[data-cuid-respiro]');if(cuidResp){pintarRespiro60();cuidResp.onclick=alternarRespiro60;}
 const cuidParar=$('[data-cuid-parar]');if(cuidParar)cuidParar.onclick=pararRespiro60;
 document.querySelectorAll('[data-cuid-paso]').forEach(b=>b.onclick=()=>{
   const [clave,i]=b.dataset.cuidPaso.split(':');const n=+i;
   if(cuidHechos[clave].has(n))cuidHechos[clave].delete(n);else cuidHechos[clave].add(n);
   render(pantallaActual);});
 const cuidGuardar=$('[data-cuid-guardar]');
 if(cuidGuardar)cuidGuardar.onclick=()=>{
   const v=normalizarTelefono($('#cuid-tel').value||'');
   if(!v){cuidMensaje=mensajeTelefonoInvalido(false);
     const m=$('#cuid-msg');if(m)m.textContent=cuidMensaje;return;}
   localStorage.setItem(SOS_TEL,v);
   localStorage.setItem('okapizo-relevo-mensaje',($('#cuid-texto').value||'').trim()||mensajeRelevo());
   cuidMensaje=T('Guardado solo en este teléfono. Ya puedes pedir relevo a un toque.','Saved only on this phone. Now you can ask for relief in one tap.');
   render(pantallaActual);};
 const cuidBorrar=$('[data-cuid-borrar]');
 if(cuidBorrar)cuidBorrar.onclick=()=>{localStorage.removeItem(SOS_TEL);cuidMensaje='';render(pantallaActual);};
 const cuidCompartir=$('[data-cuid-compartir]');
 if(cuidCompartir)cuidCompartir.onclick=async()=>{
   const texto=($('#cuid-texto')?$('#cuid-texto').value:'')||mensajeRelevo();
   try{
     if(navigator.share){await navigator.share({text:texto});}
     else if(navigator.clipboard){await navigator.clipboard.writeText(texto);
       cuidMensaje=T('Mensaje copiado. Pégalo donde quieras.','Message copied. Paste it wherever you like.');render(pantallaActual);}
     else{cuidMensaje=T('Este teléfono no deja compartir desde aquí. Copia el mensaje a mano.','This phone cannot share from here. Copy the message by hand.');render(pantallaActual);}
   }catch(e){/* compartir cancelado: nada se envia */}};
 const cuidEm=$('[data-cuid-em-guardar]');
 if(cuidEm)cuidEm.onclick=()=>{
   const v=normalizarTelefono($('#cuid-em').value||'',true);
   if(!v){cuidMensaje=mensajeTelefonoInvalido(true);
     const m=$('#cuid-msg');if(m)m.textContent=cuidMensaje;return;}
   localStorage.setItem(SOS_EM,v);
   cuidMensaje=T('Número guardado en este teléfono.','Number saved on this phone.');
   render(pantallaActual);};
 document.querySelectorAll('[data-persona]').forEach(b=>b.onclick=()=>{
   const p=persona(b.dataset.persona);
   sonar(clipPersona(p),b.dataset.esencial==='1'||esEsencial(id,clipPersona(p),null));});
 document.querySelectorAll('[data-editar]').forEach(b=>b.onclick=()=>{
   if(esCuidador())irEditar(b.dataset.editar,false);else pedirCuidador('editar:'+b.dataset.editar);});
 document.querySelectorAll('[data-editar-foto]').forEach(b=>b.onclick=()=>{
   if(esCuidador())irEditar(b.dataset.editarFoto,true);else pedirCuidador('editar-foto:'+b.dataset.editarFoto);});
 document.querySelectorAll('[data-foto-alimento]').forEach(b=>b.onclick=()=>{
   if(esCuidador()){abrirFotoAlimento=true;render(pantallaActual);}
   else pedirCuidador('alimento-foto:'+b.dataset.fotoAlimento);});
 document.querySelectorAll('[data-borrar-alimento]').forEach(b=>b.onclick=()=>{
   guardarAlimento(b.dataset.borrarAlimento,'');render(pantallaActual);});
 const alimentoInput=$('#alimento-input');
 if(alimentoInput){
   if(abrirFotoAlimento){abrirFotoAlimento=false;setTimeout(()=>alimentoInput.click(),60);}
   alimentoInput.onchange=()=>{
     const f=alimentoInput.files&&alimentoInput.files[0];if(!f)return;
     const clave=alimentoInput.dataset.clave||pantallaActual.split(':')[1]||'seguros';
     const url=URL.createObjectURL(f);const img=new Image();
     img.onload=()=>{URL.revokeObjectURL(url);
       const max=384,escala=Math.min(1,max/Math.max(img.width,img.height));
       const c=document.createElement('canvas');
       c.width=Math.max(1,Math.round(img.width*escala));c.height=Math.max(1,Math.round(img.height*escala));
       c.getContext('2d').drawImage(img,0,0,c.width,c.height);
       try{guardarAlimento(clave,c.toDataURL('image/jpeg',0.82));render(pantallaActual);}
       catch(e){const m=$('#alimento-msg');if(m)m.textContent=T('No cabe en este teléfono. Prueba con otra foto.','It does not fit on this phone. Try another photo.');}};
     img.onerror=()=>{const m=$('#alimento-msg');if(m)m.textContent=T('Esa foto no se pudo abrir.','That photo could not be opened.');};
     img.src=url;};}
 document.querySelectorAll('[data-cuidador]').forEach(b=>b.onclick=()=>pedirCuidador(pantallaActual));
 document.querySelectorAll('[data-midia-editar]').forEach(b=>b.onclick=()=>{if(esCuidador())ir('midiaeditar');else pedirCuidador('midiaeditar');});
 document.querySelectorAll('[data-midia-guardar]').forEach(b=>b.onclick=()=>{const e=midiaEdit();
  document.querySelectorAll('[data-midia-texto]').forEach(i=>{const k=i.dataset.midiaTexto;e[k]=e[k]||{};const v=i.value.trim();if(v)e[k].texto=v;else delete e[k].texto;});
  localStorage.setItem('okapizo-midia-edit-v1',JSON.stringify(e));ir('midia');});
 document.querySelectorAll('[data-midia-quitar]').forEach(b=>b.onclick=()=>{const e=midiaEdit();delete e[b.dataset.midiaQuitar];localStorage.setItem('okapizo-midia-edit-v1',JSON.stringify(e));render(pantallaActual);});
 document.querySelectorAll('[data-midia-foto]').forEach(inp=>inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;
  const img=new Image();const url=URL.createObjectURL(f);img.onload=()=>{const cv=document.createElement('canvas');const esc2=Math.min(1,640/Math.max(img.width,img.height));cv.width=Math.round(img.width*esc2);cv.height=Math.round(img.height*esc2);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
   const e=midiaEdit();const k=inp.dataset.midiaFoto;e[k]=e[k]||{};e[k].foto=cv.toDataURL('image/jpeg',.82);localStorage.setItem('okapizo-midia-edit-v1',JSON.stringify(e));render(pantallaActual);};img.src=url;});
 document.querySelectorAll('[data-salir-cuidador]').forEach(b=>b.onclick=()=>{cuidador=false;render(pantallaActual);});
 const pinEntrar=$('[data-pin-entrar]');
 if(pinEntrar)pinEntrar.onclick=()=>{
   const pin=($('#pin').value||'').trim();
   const msg=t=>{cuidadorMsg=t;const m=$('#cuidador-msg');if(m)m.textContent=t;};
   if(!/^\d{4}$/.test(pin)){msg(T('El PIN son 4 dígitos.','The PIN is 4 digits.'));return;}
   if(!pinGuardado()){
     const pin2=($('#pin2')||{}).value||'';
     if(pin!==pin2.trim()){msg(T('Los dos PIN no coinciden.','The two PINs do not match.'));return;}
     localStorage.setItem('okapizo-cuidador-pin',hashPin(pin));
   }else if(hashPin(pin)!==pinGuardado()){msg(T('PIN incorrecto. Inténtalo otra vez con calma.','Wrong PIN. Try again calmly.'));return;}
   cuidador=true;cuidadorHasta=Date.now()+5*60*1000;cuidadorMsg='';
   const destino=trasCuidador;trasCuidador=null;
   while(pila.length&&(pila[pila.length-1]===destino||pila[pila.length-1]==='cuidador'))pila.pop();
   if(destino&&destino.startsWith('alimento-foto:')){abrirFotoAlimento=true;ir('receta:'+destino.slice(14),false);}
   else if(destino&&destino.startsWith('editar-foto:'))irEditar(destino.slice(12),true,false);
   else if(destino&&destino.startsWith('editar:'))irEditar(destino.slice(7),false,false);
   else if(destino)ir(destino,false);
   else atras();};
 const fotoInput=$('#foto-input');
 if(fotoInput){
   if(abrirFoto){abrirFoto=false;setTimeout(()=>fotoInput.click(),60);}
   fotoInput.onchange=()=>{
     const f=fotoInput.files&&fotoInput.files[0];if(!f)return;
     const url=URL.createObjectURL(f);const img=new Image();
     img.onload=()=>{URL.revokeObjectURL(url);
       const max=384,escala=Math.min(1,max/Math.max(img.width,img.height));
       const c=document.createElement('canvas');
       c.width=Math.max(1,Math.round(img.width*escala));c.height=Math.max(1,Math.round(img.height*escala));
       c.getContext('2d').drawImage(img,0,0,c.width,c.height);
       try{guardarPersona(editando,{foto:c.toDataURL('image/jpeg',0.82)});render(pantallaActual);}
       catch(e){const m=$('#editar-msg');if(m)m.textContent=T('No cabe en este teléfono. Prueba con otra foto.','It does not fit on this phone. Try another photo.');}};
     img.onerror=()=>{const m=$('#editar-msg');if(m)m.textContent=T('Esa foto no se pudo abrir.','That photo could not be opened.');};
     img.src=url;};}
 const guardarP=$('[data-guardar-persona]');
 if(guardarP)guardarP.onclick=()=>{
   guardarPersona(editando,{nombre:($('#nombre-input').value||'').trim(),detalle:($('#detalle-input').value||'').trim()});
   atras();};
 const borrarFoto=$('[data-borrar-foto]');
 if(borrarFoto)borrarFoto.onclick=()=>{guardarPersona(editando,{foto:''});render(pantallaActual);};
 document.querySelectorAll('[data-perfil-opcion]').forEach(b=>b.onclick=()=>{
   sonar(b.dataset.clip,false);
   if(!esCuidador())return;
   const clave=pantallaActual.split(':')[1];const g=perfilGuardado();
   const sel=new Set(g.sel[clave]||[]);
   if(sel.has(b.dataset.perfilOpcion))sel.delete(b.dataset.perfilOpcion);else sel.add(b.dataset.perfilOpcion);
   g.sel[clave]=[...sel];guardarPerfil(g);
   setTimeout(()=>render(pantallaActual),350);});
 document.querySelectorAll('[data-sentido-opcion]').forEach(b=>b.onclick=()=>{
   sonar(b.dataset.clip,false);
   const clave=pantallaActual.split(':')[1];const g=perfilGuardado();
   if(g.sentidos[clave]===b.dataset.sentidoOpcion)delete g.sentidos[clave];else g.sentidos[clave]=b.dataset.sentidoOpcion;
   guardarPerfil(g);setTimeout(()=>render(pantallaActual),350);});
 document.querySelectorAll('[data-sentido-ayuda]').forEach(b=>b.onclick=()=>{
   sonar(b.dataset.clip,false);
   const clave=pantallaActual.split(':')[1];const g=perfilGuardado();
   const sel=new Set(g.ayudaSentidos[clave]||[]);
   if(sel.has(b.dataset.sentidoAyuda))sel.delete(b.dataset.sentidoAyuda);else sel.add(b.dataset.sentidoAyuda);
   g.ayudaSentidos[clave]=[...sel];guardarPerfil(g);
   setTimeout(()=>render(pantallaActual),350);});
 const guardarTexto=$('[data-guardar-perfil-texto]');
 if(guardarTexto)guardarTexto.onclick=()=>{
   const clave=pantallaActual.split(':')[1];const g=perfilGuardado();
   g.texto[clave]=($('#perfil-texto').value||'').trim();guardarPerfil(g);atras();};
 document.querySelectorAll('[data-meta]').forEach(b=>b.onclick=()=>{
   const s=semanaGuardada();s.meta=b.dataset.meta;guardarSemana(s);
   sonar(b.dataset.clip,false);setTimeout(()=>render(pantallaActual),350);});
 document.querySelectorAll('[data-hoy]').forEach(b=>b.onclick=()=>{
   const s=semanaGuardada();s.dias[hoyClave()]=b.dataset.hoy;guardarSemana(s);
   sonar(b.dataset.hoy==='logre'?'avance-logre':'avance-costo',false);
   setTimeout(()=>render(pantallaActual),350);});
 if(window.OKConectaUI)window.OKConectaUI.enlazar(id);
 const sil=$('[data-silenciar]');
 if(sil)sil.onclick=()=>{silenciado=!silenciado;
   /* Al activar Silenciar se para todo al instante (incluido Respira);
      al desactivarlo no se mata lo esencial que este sonando. */
   if(silenciado){parar();detenerRespira();if(window.OKHazlaTuya)OKHazlaTuya.parar();}
   render(pantallaActual);};
}
/* Rutas dinámicas pasos:/juego: */
const _render=render;
render=function(id){
 if(id.startsWith('esp:')&&window.OKEspecialistas)PANTALLAS[id]=OKEspecialistas.pantallaEsp(id.slice(4),ESPCTX);
 if(id.startsWith('pasos:'))PANTALLAS[id]=pantallaPasos(id.slice(6));
 if(id.startsWith('perfilsec:'))PANTALLAS[id]=pantallaPerfil(id.slice(10));
 if(id.startsWith('sentido:'))PANTALLAS[id]=pantallaSentido(id.slice(8));
 if(id.startsWith('receta:'))PANTALLAS[id]=pantallaReceta(id.slice(7));
 if(id.startsWith('juego:'))PANTALLAS[id]=pantallaJuego(id.slice(6));
 _render(id);
};
/* Estudio miles 2027-01-01: un espacio guardado de una versión vieja
   (p. ej. 'padres') dejaba la pantalla muerta. Nunca pantalla muerta:
   si lo guardado no existe hoy, se vuelve al ingreso con calma. */
if(!EDADES[edad]){edad='';try{localStorage.removeItem('okapizo-edad');localStorage.removeItem('okapizo-configurado');}catch(e){}}
if(lang!=='es'&&lang!=='en')lang='es';
if(voz!=='mujer'&&voz!=='hombre')voz='mujer';
/* Retorno de Google con error: nunca pagina blanca ni JSON; mensaje
   claro en ingreso 2 y URL limpia. */
let retornoError=false;
try{
 const q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.replace(/^#/,''));
 if(q.get('error')||h.get('error')||q.get('error_description')||h.get('error_description')){
  retornoError=true;
  accesoMsg=T('Google no se pudo completar. Entra con PIN o patrón: queda guardado solo en este teléfono.','Google could not be completed. Enter with PIN or pattern: it stays only on this phone.');
  history.replaceState(null,'',location.pathname);
 }
}catch(e){}
htInit();
ir(retornoError?'ingreso2':(localStorage.getItem('okapizo-configurado')&&edad?'principal':'ingreso'),false);
if(localStorage.getItem('okapizo-metodo')==='google'&&window.OKConecta&&window.OKConecta.session){
 window.OKConecta.session().then(s=>{if(s){localStorage.setItem('okapizo-acceso-ok','google');
  if(pantallaActual==='ingreso'||pantallaActual==='ingreso2'){accesoMsg=T('✓ Google listo. Ya puedes continuar.','✓ Google ready. You can continue now.');ir('ingreso2',false);}}}).catch(()=>{});}
/* Sin conexión (paso 11): service worker propio cachea la cáscara y lo
   esencial (SOS/Mi voz/Calma/Esencial) y guarda en el teléfono cada
   audio ya escuchado. No precarga los 157 MB de audios: en un móvil
   modesto eso sería un castigo; lo esencial va primero, siempre. */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 const pedirEsencial=()=>{if(navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage({type:'okapizo-esencial',sufijo:sufijoVoz()});};
 window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{if(reg.update)reg.update().catch(()=>{});pedirEsencial();navigator.serviceWorker.addEventListener('controllerchange',pedirEsencial);}).catch(()=>{});});
 window.__okapizoPedirEsencial=pedirEsencial;
}
