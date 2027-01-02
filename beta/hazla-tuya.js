/* OKAPIZO · Hazla tuya (Bloque B, borrador 2027-01-01)
   Ley editable de toda la app, en módulo reutilizable y sin tocar app.js:
   foto real, texto/frase, nombre/lugar y voz de mamá/papá/cuidador por
   cartilla. Todo vive SOLO en este teléfono (IndexedDB; foto reducida,
   voz grabada con MediaRecorder y reproducible sin internet). La voz
   familiar SUMA: si no hay grabación suena la voz aprobada de siempre.
   Nunca voz robot: aquí no se usa síntesis de voz.
   Editar exige modo cuidador con PIN (el mismo PIN de la app si ya existe:
   localStorage 'okapizo-cuidador-pin', mismo hash que app.js). Sin PIN no
   se ven camarita/lápiz/micrófono: nada que borrar en una crisis.
   Integración: ver BLOQUE-B-PICTOGRAMAS-EDITABLE.md. */
(function(){
"use strict";
const CFG={lang:"es",voz:"mujer",edad:"jovenes",base:"",sonar:null,esCuidador:null,
  alCambiar:null,silenciado:()=>false};
let cuidadorHasta=0;
const T=(es,en)=>CFG.lang==="en"?en:es;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function hashPin(pin){let h=5381;const s="okapizo-cuidador:"+pin;
  for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "h"+h.toString(36);}
function esCuidador(){return (CFG.esCuidador&&CFG.esCuidador())||Date.now()<cuidadorHasta;}

/* ---------- Almacén solo-en-el-teléfono (IndexedDB) ---------- */
let dbP=null;
function db(){if(dbP)return dbP;dbP=new Promise((res,rej)=>{
  if(!window.indexedDB)return rej(new Error("sin IndexedDB"));
  const r=indexedDB.open("okapizo-hazla-tuya",1);
  r.onupgradeneeded=()=>{r.result.createObjectStore("cartillas",{keyPath:"id"});};
  r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});return dbP;}
async function idb(op,arg){const d=await db();return new Promise((res,rej)=>{
  const tx=d.transaction("cartillas",op==="get"||op==="getAll"?"readonly":"readwrite");
  const st=tx.objectStore("cartillas");const rq=st[op](arg);
  rq.onsuccess=()=>res(rq.result);rq.onerror=()=>rej(rq.error);});}
const cache={};
async function cargarTodas(){try{const lista=await Promise.race([idb("getAll"),
  new Promise((_,rej)=>setTimeout(()=>rej(new Error("IndexedDB tarda")),900))]);
  lista.forEach(c=>cache[c.id]=c);}catch(e){
  try{Object.assign(cache,JSON.parse(localStorage.getItem("okapizo-hazla-tuya-v1")||"{}"));}catch(_){}}
  return cache;}
async function guardar(c){c.actualizado=new Date().toISOString();cache[c.id]=c;
  try{await idb("put",c);}catch(e){ /* reserva sin voz: el blob no cabe en localStorage */
    const copia={};Object.values(cache).forEach(x=>{const y={...x};delete y.vozBlob;copia[x.id]=y;});
    try{localStorage.setItem("okapizo-hazla-tuya-v1",JSON.stringify(copia));}catch(_){}}
  if(CFG.alCambiar)CFG.alCambiar(c);}
async function borrar(id){delete cache[id];try{await idb("delete",id);}catch(e){}
  if(CFG.alCambiar)CFG.alCambiar(null);}
const ficha=id=>cache[id]||{id};

/* ---------- Pictogramas del sistema ---------- */
/* Linea v3: recorte aprobado PNG (objetos todas las edades; persona
   infantil solo Ninos) o SVG linea por edad. Mismo mapa que app.js. */
const PIC_PNG_TODAS=new Set(['casa','colegio','bano','si','no','comer-con-calma','comida','gracias','edad-ninos','edad-jovenes','edad-adultos','edad-familia','hospital','piscina','parque','dentista','peluqueria','transporte','supermercado','farmacia','equinoterapia','logopedia','terapia-ocupacional','psicologia','perro','gato','caballo','vestirse','cepillo','cena','desayuno','sentido-movimiento','sentido-propiocepcion','sentido-gusto','cuerpo','sentido-oido','sentido-olfato','sentido-interocepcion','sentido-tacto','sentido-vista','ayuda','mi-calma','cansado','enfadado','esperar','como-estoy','feliz','comunicarme','miedo','no-entiendo','pausa','triste','calmado']);
const PIC_PNG_INFANTIL=new Set(['agua','abrazo','auriculares','calor','frio','descanso','me-duele','familia','jugar','mama','papa','sonido']);
/* Escenas v5 bloque A (propuesta, mismo mapeo que app.js): pareja aprobada
   ambos generos + simbolo grande; emociones en Hazla tuya sin muneco v4. */
const PIC_EMOCIONES_V6=new Set(["feliz","triste","enfadado","calmado","nervioso","cansado","miedo","como-estoy","emociones"]);
  const PIC_ESCENAS_V5=new Set(['feliz','triste','enfadado','miedo','hablar','comunicarme','no-entiendo','ayuda','calmado','mi-calma','cansado','esperar','pausa','como-estoy','nervioso','emociones']);
const picto=(concepto,edad)=>{const e=edad||CFG.edad||"jovenes";
  const PIC_V16=new Set(['piscina','peluqueria']); if(PIC_V16.has(concepto))return CFG.base+"assets/pictogramas-linea-v16/"+concepto+".jpg";
  const PIC_V15=new Set(['peluqueria','transporte','supermercado','farmacia','dentista','salir','cocina','servir','plan-crisis','gracias','arriba-cuidador','cuidador-importa','bano','agua']); if(PIC_V15.has(concepto))return CFG.base+"assets/pictogramas-linea-v15/"+concepto+".jpg";
  const PIC_V14=new Set(['abrazo', 'arriba-calma', 'auriculares', 'avisar', 'ayuda', 'calor', 'cambios', 'cena', 'cojin', 'comer-con-calma', 'comida', 'como-estoy', 'compania-abrazo', 'compania-quedate', 'cuerpo', 'cuesta', 'dentista', 'desayuno', 'descanso', 'edad-adultos', 'edad-familia', 'edad-jovenes', 'edad-ninos', 'equinoterapia', 'espacio', 'especialistas', 'espejo', 'esperar', 'familia', 'farmacia', 'frases', 'frio', 'gente', 'gracias', 'hablar', 'hablar-hospital', 'hablar-restaurante', 'juego-cartas', 'jugar', 'logopedia', 'logro', 'luces', 'lugares', 'mama', 'manos', 'medico', 'merienda', 'meta', 'mi-calma', 'mi-dia', 'mi-pasaporte', 'mi-semana', 'mi-tarjeta', 'mochila', 'no-entiendo', 'no-quiero', 'no-toques', 'papa', 'pedir', 'peluqueria', 'persona-confianza', 'personas', 'piscina', 'psicologia', 'quiero', 'rincon', 'sentido-gusto', 'sentido-interocepcion', 'sentido-movimiento', 'sentido-oido', 'sentido-olfato', 'sentido-propiocepcion', 'sentido-tacto', 'sentido-vista', 'solo', 'sonido', 'supermercado', 'terapia-ocupacional', 'terapias', 'transporte', 'yo']); if(PIC_V14.has(concepto))return CFG.base+"assets/pictogramas-linea-v14/"+concepto+".jpg";
  if(concepto==="me-duele"){const av=localStorage.getItem("okapizo-avatar-"+e);const f={nino:"ninos-me-duele",nina:"ninos-nina-me-duele","joven-hombre":"jovenes-me-duele","joven-mujer":"jovenes-mujer-me-duele",hombre:"adultos-me-duele",mujer:"adultos-mujer-me-duele"}[av]||(e+"-me-duele");return CFG.base+"assets/pictogramas-linea-v14/"+f+".jpg";}
  if(PIC_EMOCIONES_V6.has(concepto))return CFG.base+"assets/pictogramas-linea-v8/"+concepto+".svg"; /* v14: mismas caritas que app.js, sin anillo v6 */
  const PIC_V13=new Set(["abrazo", "ahora-luego-despues", "animales", "arriba-calma", "arriba-cuidador", "arriba-esencial", "arriba-mivoz", "arriba-sos", "avisar", "ayuda", "biblioteca", "botones", "cambios", "casa", "cocina", "cojin", "colegio", "comer-con-calma", "comunicarme", "cuento", "cuesta", "emergencias-112", "espacio", "especialistas", "espejo", "esperar", "familia", "frases", "gato", "gracias", "hablar", "hablar-colegio", "hablar-fiesta", "hablar-hospital", "hablar-restaurante", "hospital", "juego-bloques", "juego-cartas", "juego-culebrita", "juego-domino", "juego-hablar", "jugar-adultos", "jugar-familia", "jugar-jovenes", "jugar-ninos", "logro", "luces", "lugares", "manana", "manos", "medico", "merienda", "meta", "mi-calma", "mi-dia", "mi-pasaporte", "mi-semana", "mi-tarjeta", "necesidades", "no", "no-entiendo", "no-quiero", "no-toques", "pared", "parque", "pausa", "pedir", "perro", "persona-confianza", "personas", "piscina", "plan-crisis", "quiero", "repetir", "rincon", "ruido-blanco", "ruido-marron", "ruido-rosa", "rutinas", "salir", "servir", "si", "solo", "sonido", "telefono", "terapias", "ubicacion"]); if(PIC_V13.has(concepto))return CFG.base+"assets/pictogramas-linea-v13/"+concepto+".jpg"; /* v14: HT no cae a PNG con anillo */
  if(PIC_ESCENAS_V5.has(concepto))return CFG.base+"assets/pictogramas-linea-v5/"+e+"-"+concepto+".png";
  const png=PIC_PNG_TODAS.has(concepto)||(PIC_PNG_INFANTIL.has(concepto)&&e==="ninos");
  return CFG.base+"assets/pictogramas-okapizo/"+e+"/"+concepto+(png?".png":".svg");};
const BOC='<svg class="ht-boc" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 010 8" fill="none" stroke="#c9a44a" stroke-width="2" stroke-linecap="round"/></svg>';
const ICO={
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 lapiz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14.5 6.5l3 3"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>'};

/* ---------- Voz: familiar si existe; si no, la aprobada. Nunca robot. ---------- */
let audioActual=null;
function parar(){if(audioActual){try{audioActual.pause();}catch(e){}audioActual=null;}}
function reproducir(id,clip,esencial){
  const c=ficha(id);
  if(c.vozBlob){parar();audioActual=new Audio(URL.createObjectURL(c.vozBlob));
    audioActual.play().catch(()=>{});return "familiar";}
  if(clip){if(CFG.sonar)return CFG.sonar(clip,!!esencial)?"aprobada":false;
    if(CFG.silenciado()&&!esencial)return false;parar();
    const suf=CFG.lang==="es"?("-es-"+CFG.voz):("-en-"+(CFG.voz==="mujer"?"woman":"man"));
    audioActual=new Audio(CFG.base+"audio/"+clip+suf+".mp3");
    audioActual.play().catch(()=>{});return "aprobada";}
  return false;}

/* ---------- Cartilla editable (ley de toda la app) ----------
   def: {id,es,en,concepto,clip,subEs,subEn,fijoNombre,esencial,alTocar}
   fijoNombre: el nombre OKAPIZO no cambia (Rutinas); la foto va arriba y
   la banda clara de abajo garantiza lectura con foto oscura. */
function tarjetaHTML(def){
  const c=ficha(def.id);
  const nombre=def.fijoNombre?T(def.es,def.en):(c.texto||T(def.es,def.en));
  const sub=c.lugar||(def.subEs?T(def.subEs,def.subEn||def.subEs):"");
  const visual=c.foto?`<img src="${c.foto}" alt="">`
    :`<img class="ht-picto" src="${picto(def.concepto)}" alt="">`;
  return `<div class="ht-card${def.rutina?" ht-rutina":""}" data-ht-card="${esc(def.id)}">
    <button class="ht-main" data-ht-tocar="${esc(def.id)}" aria-label="${esc(nombre)}">
      <span class="ht-visual">${visual}</span>
      <span class="ht-banda"><b>${esc(nombre)}</b>${sub?`<small>${esc(sub)}</small>`:""}${BOC}
      ${c.vozBlob?`<span class="ht-voz-familiar">${esc(c.vozQuien||T("Voz de casa","Family voice"))}</span>`:""}</span>
    </button>
    <button class="ht-editar ht-mic" data-ht-editar="${esc(def.id)}" data-ht-foco="voz" aria-label="${T("Grabar voz de casa en","Record family voice on")} ${esc(nombre)}">${ICO.mic}</button>
    <button class="ht-editar ht-lapiz" data-ht-editar="${esc(def.id)}" data-ht-foco="texto" aria-label="${T("Editar nombre de","Edit name of")} ${esc(nombre)}">${ICO.lapiz}</button>
    <button class="ht-editar ht-cam" data-ht-editar="${esc(def.id)}" data-ht-foco="foto" aria-label="${T("Cambiar foto de","Change photo of")} ${esc(nombre)}">${ICO.cam}</button>
  </div>`;}
const DEFS={};
function montar(el,defs,opts){
  opts=opts||{};defs.forEach(d=>DEFS[d.id]=d);
  const extras=(cache["extra:"+opts.grupo]&&cache["extra:"+opts.grupo].lista)||[];
  extras.forEach(x=>DEFS[x.id]=x);
  el.innerHTML=`<div class="ht-grid${opts.unaColumna?" ht-1":""}${esCuidador()?" ht-cuidador":""}">`
    +defs.map(tarjetaHTML).join("")+extras.map(tarjetaHTML).join("")
    +(opts.grupo?`<button class="ht-card ht-extra" data-ht-extra="${esc(opts.grupo)}"><span>+</span>${T("Añade tu ficha","Add your card")}<small>${T("con tu foto y tu voz","with your photo and voice")}</small></button>`:"")
    +"</div>";
  enlazar(el,opts);return el;}
function enlazar(el,opts){
  el.querySelectorAll("[data-ht-tocar]").forEach(b=>b.onclick=()=>{
    const d=DEFS[b.dataset.htTocar];if(!d)return;
    if(d.alTocar&&d.alTocar(d)!==false)return;
    reproducir(d.id,d.clip,d.esencial);});
  el.querySelectorAll("[data-ht-editar]").forEach(b=>b.onclick=ev=>{
    ev.stopPropagation();pedirPin(()=>abrirEditor(DEFS[b.dataset.htEditar],b.dataset.htFoco,()=>{
      if(opts&&opts.alGuardar)opts.alGuardar();}));});
  const ex=el.querySelector("[data-ht-extra]");
  if(ex)ex.onclick=()=>pedirPin(()=>{
    const id="extra:"+opts.grupo+":"+Date.now();
    const def={id,es:"Mi ficha",en:"My card",concepto:"quiero",clip:"pedir-esto"};
    DEFS[id]=def;abrirEditor(def,"foto",async()=>{
      const g=ficha("extra:"+opts.grupo);g.lista=(g.lista||[]).concat([def]);
      await guardar(g);if(opts.alGuardar)opts.alGuardar();});});}

/* ---------- PIN cuidador (mismo PIN de la app) ---------- */
function velo(html){const v=document.createElement("div");v.className="ht-velo";
  v.innerHTML=`<div class="ht-hoja" role="dialog" aria-modal="true">${html}</div>`;
  v.addEventListener("click",e=>{if(e.target===v)v.remove();});
  document.body.appendChild(v);return v;}
function pedirPin(ok){
  if(esCuidador())return ok();
  const guardado=localStorage.getItem("okapizo-cuidador-pin")||"";
  const v=velo(`<h2>${T("Modo cuidador","Caregiver mode")}</h2>
    <p class="ht-sub">${guardado?T("Escribe tu PIN para editar fotos, nombres y voces. Sin PIN, nada se puede borrar en una crisis.","Enter your PIN to edit photos, names and voices. Without it, nothing can be deleted in a crisis.")
      :T("Crea un PIN de 4 dígitos para proteger la edición. Queda solo en este teléfono.","Create a 4-digit PIN to protect editing. It stays only on this phone.")}</p>
    <div class="ht-pin"><input inputmode="numeric" autocomplete="off" maxlength="4" aria-label="PIN"></div>
    <p class="ht-msg" role="status"></p>
    <div class="ht-fila"><button class="ht-btn" data-x>${T("Volver","Back")}</button>
    <button class="ht-btn principal" data-ok>${guardado?T("Entrar","Enter"):T("Crear PIN","Create PIN")}</button></div>`);
  const inp=v.querySelector("input"),msg=v.querySelector(".ht-msg");inp.focus();
  v.querySelector("[data-x]").onclick=()=>v.remove();
  v.querySelector("[data-ok]").onclick=()=>{
    const pin=inp.value.trim();
    if(!/^\d{4}$/.test(pin)){msg.textContent=T("Son 4 dígitos.","It is 4 digits.");return;}
    if(guardado&&hashPin(pin)!==guardado){msg.textContent=T("Ese PIN no es. Prueba otra vez, con calma.","That PIN is not right. Try again, calmly.");return;}
    if(!guardado)localStorage.setItem("okapizo-cuidador-pin",hashPin(pin));
    cuidadorHasta=Date.now()+5*60*1000;v.remove();ok();};}

/* ---------- Editor: foto, texto, lugar, voz de casa, plantillas ---------- */
const PLANTILLAS=[["Mi casa","My home"],["Mi colegio","My school"],["Mi plato seguro","My safe plate"],
 ["Mi rincón","My quiet corner"],["Mi persona","My person"],["Mi día","My day"]];
function reducirFoto(file){return new Promise((res,rej)=>{
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const max=800,esc2=Math.min(1,max/Math.max(img.width,img.height));
    const cv=document.createElement("canvas");
    cv.width=Math.round(img.width*esc2);cv.height=Math.round(img.height*esc2);
    cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
    URL.revokeObjectURL(url);res(cv.toDataURL("image/jpeg",.82));};
  img.onerror=rej;img.src=url;});}
function abrirEditor(def,foco,alGuardar){
  if(!def)return;const c={...ficha(def.id)};let vozNueva=null,borrarVoz=false;
  const v=velo(`<h2>${T("Hazla tuya","Make it yours")}</h2>
   <p class="ht-sub">${T("La foto real sirve para reconocer y anticipar (quién viene, a dónde van), no es un álbum: se toca para comunicar. La voz de la familia calma e instruye mejor que una voz extraña. Todo queda solo en este teléfono. Nada se sube.","The real photo is for recognising and anticipating (who is coming, where you are going); it is not an album: it is tapped to communicate. The family voice calms and guides better than a stranger voice. Everything stays only on this phone. Nothing is uploaded.")}</p>
   <div class="ht-campo"><label>${T("Foto real","Real photo")}</label>
     <img class="ht-foto-previa" alt="" src="${c.foto||picto(def.concepto)}">
     <div class="ht-fila"><label class="ht-btn suave">${T("Elegir o tomar foto","Choose or take photo")}
       <input type="file" accept="image/*" capture="environment" hidden data-foto></label>
     ${c.foto?`<button class="ht-btn" data-quitar-foto>${T("Quitar mi foto","Remove my photo")}</button>`:""}</div></div>
   <div class="ht-campo"><label>${def.fijoNombre?T("Nombre fijo OKAPIZO (no cambia)","Fixed OKAPIZO name (it does not change)"):T("Nombre o frase","Name or phrase")}</label>
     <input type="text" maxlength="40" data-texto value="${esc(def.fijoNombre?T(def.es,def.en):(c.texto||""))}" placeholder="${esc(T(def.es,def.en))}" ${def.fijoNombre?"disabled":""}>
     <div class="ht-plantillas">${PLANTILLAS.map(p=>`<button data-plantilla="${esc(T(p[0],p[1]))}">${esc(T(p[0],p[1]))}</button>`).join("")}</div></div>
   <div class="ht-campo"><label>${T("Lugar o detalle (opcional)","Place or detail (optional)")}</label>
     <input type="text" maxlength="40" data-lugar value="${esc(c.lugar||"")}" placeholder="${T("Ej.: cocina de la abuela","E.g.: grandma's kitchen")}"></div>
   <div class="ht-campo"><label>${T("Voz de mamá, papá o cuidador","Mom, dad or caregiver voice")}</label>
     <p class="ht-sub" style="text-align:left;margin:0 0 8px">${T("Graba la frase con tu voz: en crisis, oír a mamá, papá o su cuidador calma e instruye mejor que una voz extraña. Suma a la voz aprobada, no la sustituye: si borras la grabación, vuelve la de siempre.","Record the phrase in your voice: in a crisis, hearing mom, dad or their caregiver calms and guides better than a stranger voice. It adds to the approved voice, it does not replace it.")}</p>
     ${def.id==="calma-voz-familia"?`<p class="ht-sub" style="text-align:left;margin:0 0 8px">${T("Di algo así, con tu voz de siempre: «Estoy aquí contigo. No estás solo. Respira conmigo, despacio. Ya pasa. Te quiero».","Say something like this, in your usual voice: “I am here with you. You are not alone. Breathe with me, slowly. It will pass. I love you”.")}</p>`:""}
     <input type="text" maxlength="24" data-quien value="${esc(c.vozQuien||"")}" placeholder="${T("¿Quién habla? Ej.: Voz de mamá","Who is speaking? E.g.: Mom's voice")}">
     <div class="ht-fila"><button class="ht-btn suave" data-grabar>● ${T("Grabar","Record")}</button>
     <button class="ht-btn" data-escuchar-voz ${c.vozBlob?"":"disabled"}>${T("Escuchar","Listen")}</button>
     <button class="ht-btn peligro" data-borrar-voz ${c.vozBlob?"":"disabled"}>${T("Borrar voz","Delete voice")}</button></div>
     <p class="ht-msg" role="status" data-voz-msg>${c.vozBlob?T("Ya hay una voz de casa guardada.","A family voice is already saved."):""}</p></div>
   <div class="ht-fila"><button class="ht-btn" data-x>${T("Volver sin guardar","Back without saving")}</button>
   <button class="ht-btn principal" data-guardar>${T("Guardar","Save")}</button></div>`);
  const $=s=>v.querySelector(s);
  $("[data-foto]").onchange=async e=>{const f=e.target.files[0];if(!f)return;
    c.foto=await reducirFoto(f);$(".ht-foto-previa").src=c.foto;};
  const qf=$("[data-quitar-foto]");if(qf)qf.onclick=()=>{c.foto=null;$(".ht-foto-previa").src=picto(def.concepto);};
  v.querySelectorAll("[data-plantilla]").forEach(b=>b.onclick=()=>{
    if(!def.fijoNombre)$("[data-texto]").value=b.dataset.plantilla;});
  let rec=null,trozos=[],timer=null;
  $("[data-grabar]").onclick=async()=>{
    const btn=$("[data-grabar]"),msg=$("[data-voz-msg]");
    if(rec&&rec.state==="recording"){rec.stop();return;}
    if(!navigator.mediaDevices||!window.MediaRecorder){
      msg.textContent=T("Este teléfono no deja grabar aquí. La voz aprobada sigue sonando.","This phone cannot record here. The approved voice still plays.");return;}
    try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      trozos=[];rec=new MediaRecorder(stream);
      rec.ondataavailable=e=>trozos.push(e.data);
      rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearTimeout(timer);
        vozNueva=new Blob(trozos,{type:rec.mimeType||"audio/webm"});borrarVoz=false;
        btn.innerHTML="● "+T("Grabar otra vez","Record again");btn.classList.remove("ht-grabando");
        $("[data-escuchar-voz]").disabled=false;$("[data-borrar-voz]").disabled=false;
        msg.textContent=T("Grabado. Escúchalo y guarda si te gusta.","Recorded. Listen and save if you like it.");};
      rec.start();btn.innerHTML="■ "+T("Parar","Stop");btn.classList.add("ht-grabando");
      msg.textContent=T("Grabando… habla con calma (máximo 15 segundos).","Recording… speak calmly (15 seconds max).");
      timer=setTimeout(()=>{if(rec.state==="recording")rec.stop();},15000);
    }catch(e){msg.textContent=T("Sin permiso de micrófono no se puede grabar. La voz aprobada sigue sonando.","Without microphone permission we cannot record. The approved voice still plays.");}};
  $("[data-escuchar-voz]").onclick=()=>{const b=vozNueva||c.vozBlob;if(!b)return;
    parar();audioActual=new Audio(URL.createObjectURL(b));audioActual.play().catch(()=>{});};
  $("[data-borrar-voz]").onclick=e=>{const b=e.currentTarget;
    if(b.dataset.confirmar){borrarVoz=true;vozNueva=null;
      $("[data-voz-msg]").textContent=T("Se borrará al guardar. Volverá la voz aprobada.","It will be deleted on save. The approved voice returns.");
      b.disabled=true;$("[data-escuchar-voz]").disabled=true;}
    else{b.dataset.confirmar="1";b.textContent=T("¿Seguro? Toca otra vez","Sure? Tap again");}};
  $("[data-x]").onclick=()=>v.remove();
  $("[data-guardar]").onclick=async()=>{
    if(!def.fijoNombre)c.texto=$("[data-texto]").value.trim()||null;
    c.lugar=$("[data-lugar]").value.trim()||null;
    c.vozQuien=$("[data-quien]").value.trim()||null;
    if(vozNueva)c.vozBlob=vozNueva;if(borrarVoz)delete c.vozBlob;
    await guardar(c);v.remove();if(alGuardar)alGuardar();};
  const destino={foto:$("[data-foto]"),texto:$("[data-texto]"),voz:$("[data-grabar]")}[foco];
  if(destino&&foco!=="foto")destino.focus();}

/* ---------- Presets por pantalla (ley editable aplicada) ---------- */
const PRESETS={
 midia:[["midia-manana","Mañana","Morning","mi-dia","nav-manana"],
        ["midia-comer","Comer","Eat","comer-con-calma","nav-comer-calma"],
        ["midia-bano","Baño","Bath","bano","nav-bano"],
        ["midia-noche","Noche","Night","descanso","nav-noche"]],
 ahora:[["ahora-ahora","Ahora","Now","mi-dia","paso-ahora"],
        ["ahora-luego","Luego","Next","rutinas","paso-luego"],
        ["ahora-despues","Después","Later","descanso","paso-después"]],
 calmavoz:[["calma-voz-familia","La voz de mi familia","My family voice","abrazo","calma-voz-familia","No estás solo: toca y escucha a tu familia","You are not alone: tap and listen to your family"]],
 piscina:[["lugar-piscina","Mi piscina","My pool","piscina","bib-piscina"]],
 lugares:[["lugar-casa","Casa","Home","casa","mivoz-lugares-casa"],
        ["lugar-colegio","Colegio","School","colegio","mivoz-lugares-colegio"],
        ["lugar-parque","Parque","Park","parque","mivoz-lugares-parque"],
        ["lugar-bano","Baño","Bathroom","bano","mivoz-lugares-bano"]],
 necesidades:[["nec-agua","Agua","Water","agua","mivoz-necesidades-agua"],
        ["nec-comida","Comida","Food","comida","mivoz-necesidades-comida"],
        ["nec-descanso","Descanso","Rest","descanso","mivoz-necesidades-descanso"],
        ["nec-auriculares","Auriculares","Headphones","auriculares","mivoz-necesidades-auriculares"]],
 rutinas:[["rutina-midia","Mi día","My day","mi-dia","nav-mi-dia"],
        ["rutina-misemana","Mi semana","My week","mi-semana","nav-mi-semana"],
        ["rutina-comer","Comer con calma","Eat calmly","comer-con-calma","nav-comer-calma"]],
 comunicarme:[["com-familia","Familia","Family","familia","mivoz-personas-familia"],
        ["com-frases","Frases rápidas","Quick phrases","frases","nav-frases-rapidas"],
        ["com-comoestoy","Cómo estoy","How I am","como-estoy","nav-como-estoy"],
        ["com-especialistas","Especialistas","Specialists","especialistas","nav-especialistas"]],
 esencial:[["esc-meduele","Me duele","It hurts","me-duele","cuerpo-duele"],
        ["esc-plan","Plan de crisis","Crisis plan","plan-crisis","plan-crisis"],
        ["esc-tarjeta","Mi tarjeta","My card","mi-tarjeta","tarjeta-soy"],
        ["esc-pasaporte","Mi pasaporte","My passport","mi-pasaporte","pasaporte-ayuda"],
        ["esc-ahora","Ahora · Luego · Después","Now · Next · Later","ahora-luego-despues","nav-ahora-luego-despues"],
        ["esc-calma","Mi calma","My calm","mi-calma","calma-respira"]],
 comer:[["comer-agua","Quiero agua","I want water","agua","comer-agua"],
        ["comer-poquito","Un poquito","A little bit","comer-con-calma","comer-poquito"],
        ["comer-nomas","Ya no quiero","No more","no-quiero","comer-nomas"],
        ["comer-gracias","Gracias","Thank you","gracias","comer-gracias"],
        ["comer-seguros","Mis alimentos seguros","My safe foods","comer-con-calma","receta-alimentos-seguros"]],
};
function preset(nombre){return (PRESETS[nombre]||[]).map(a=>({id:a[0],es:a[1],en:a[2],
  concepto:a[3],clip:a[4],subEs:a[5],subEn:a[6],rutina:nombre==="rutinas",fijoNombre:nombre==="rutinas",
  esencial:nombre==="esencial"}));}
function semanaHTML(hoy){const dias=T("Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo",
    "Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday").split("|");
  const cortos=T("Lun|Mar|Mié|Jue|Vie|Sáb|Dom","Mon|Tue|Wed|Thu|Fri|Sat|Sun").split("|");
  const idx=(hoy==null?(new Date().getDay()+6)%7:hoy);
  return `<div class="ht-semana" role="list" aria-label="${T("Mi semana, de lunes a domingo","My week, Monday to Sunday")}">`
   +dias.map((d,i)=>{const c=ficha("semana-"+i);
     return `<button class="ht-dia${i===idx?" hoy":""}" data-ht-dia="${i}" aria-label="${d}">${cortos[i]}${c.texto?`<small>${esc(c.texto)}</small>`:""}</button>`;}).join("")+"</div>";}
function montarSemana(el,alGuardar){el.innerHTML=semanaHTML();
  el.querySelectorAll("[data-ht-dia]").forEach(b=>b.onclick=()=>{
    const i=b.dataset.htDia,def={id:"semana-"+i,es:"Mi semana",en:"My week",
      concepto:"mi-semana",clip:"nav-mi-semana",fijoNombre:true};
    DEFS[def.id]=def;
    if(esCuidador())abrirEditor(def,"texto",()=>{montarSemana(el,alGuardar);if(alGuardar)alGuardar();});
    else reproducir(def.id,def.clip);});}

/* ---------- Hablar y socializar: 4 lugares, 1 escena, 3 respuestas ---------- */
const HABLAR={
 colegio:{es:"Colegio",en:"School",concepto:"hablar-colegio",clipEscena:"hablar-colegio-escena",
   respuestas:[["hablar-colegio-1","Hola, soy yo","Hello, it's me","frases-ayuda","personas"],
     ["hablar-colegio-2","No entiendo","I don't understand","frases-noentiendo","frases"],
     ["hablar-colegio-3","Necesito un descanso","I need a break","frases-descanso","descanso"]]},
 restaurante:{es:"Restaurante",en:"Restaurant",concepto:"hablar-restaurante",clipEscena:"hablar-restaurante-escena",
   respuestas:[["hablar-rest-1","Quiero agua","I want water","comer-agua","agua"],
     ["hablar-rest-2","Ya no quiero","No more","comer-nomas","no-quiero"],
     ["hablar-rest-3","Gracias","Thank you","comer-gracias","gracias"]]},
 hospital:{es:"Hospital",en:"Hospital",concepto:"hablar-hospital",clipEscena:"hablar-hospital-escena",
   respuestas:[["hablar-hosp-1","Me duele","It hurts","cuerpo-duele","me-duele"],
     ["hablar-hosp-2","Necesito ayuda","I need help","mivoz-ayuda","ayuda"],
     ["hablar-hosp-3","Necesito calma","I need calm","como-calma","mi-calma"]]},
 fiesta:{es:"Fiesta",en:"Party",concepto:"hablar-fiesta",clipEscena:"hablar-fiesta-escena",
   respuestas:[["hablar-fiesta-1","Estoy bien","I am well","como-bien","feliz"],
     ["hablar-fiesta-2","Hay mucho ruido","It is too loud","propia-ruido","auriculares"],
     ["hablar-fiesta-3","Quiero salir","I want to go out","propia-quiero-salir","no-quiero"]]}};
function montarHablar(el,opts){opts=opts||{};
  const defs=Object.keys(HABLAR).map(k=>({id:"hablar-lugar-"+k,es:HABLAR[k].es,en:HABLAR[k].en,
    concepto:HABLAR[k].concepto,clip:k==="colegio"?"mivoz-lugares-colegio":null,
    alTocar:()=>{montarEscena(el,k,opts);return false;}}));
  montar(el,defs,{grupo:"hablar",alGuardar:()=>montarHablar(el,opts)});}
function montarEscena(el,lugar,opts){opts=opts||{};const L=HABLAR[lugar];
  const escena={id:"hablar-escena-"+lugar,es:L.es,en:L.en,concepto:L.concepto,clip:L.clipEscena};
  DEFS[escena.id]=escena;const c=ficha(escena.id);
  el.innerHTML=`<div class="ht-escena${esCuidador()?" ht-cuidador":""}">
      <button class="ht-salir" data-ht-salir>‹ ${T("Salir","Leave")}</button>
      <img class="${c.foto?"":"ht-picto"}" src="${c.foto||picto(L.concepto)}" alt="${esc(T(L.es,L.en))}">
      <button class="ht-editar ht-cam" data-ht-escena-foto aria-label="${T("Foto propia de este lugar","Your photo of this place")}">${ICO.cam}</button>
    </div><div data-ht-respuestas></div>`;
  el.querySelector("[data-ht-salir]").onclick=()=>montarHablar(el,opts);
  const cam=el.querySelector("[data-ht-escena-foto]");
  cam.onclick=()=>pedirPin(()=>abrirEditor(escena,"foto",()=>montarEscena(el,lugar,opts)));
  const resp=L.respuestas.map(a=>({id:a[0],es:a[1],en:a[2],concepto:a[4]||L.concepto,clip:a[3]}));
  const caja=el.querySelector("[data-ht-respuestas]");
  montar(caja,resp,{alGuardar:()=>montarEscena(el,lugar,opts)});
  caja.querySelector(".ht-grid").style.gridTemplateColumns="repeat(3,minmax(0,1fr))";
  caja.querySelectorAll(".ht-card").forEach(x=>x.style.minHeight="118px");}

/* ---------- Calma: sol y olas, la voz guía ---------- */
function montarCalma(el,opts){opts=opts||{};let activo=true,min=opts.min||1,fin=null;
  el.innerHTML=`<button class="ht-globo-wrap" data-ht-globo aria-label="${T("Respira conmigo","Breathe with me")}">
      <img class="ht-globo" src=""+CFG.base+"assets/pictogramas-linea-v14/arriba-calma.jpg" alt="">
      <span class="ht-globo-texto" data-ht-guia>${T("Inhala…","Breathe in…")}</span>
      <span class="ht-globo-guia">${T("Sol y olas: sigue la voz con tu respiración. Toca para parar.","Sun and waves: follow the voice with your breathing. Tap to stop.")}</span>
    </button>
    <div class="ht-fila" style="margin-top:10px">${[1,5,10].map(m=>
      `<button class="ht-btn${m===min?" principal":""}" data-ht-min="${m}">${m} min</button>`).join("")}</div>`;
  const wrap=el.querySelector("[data-ht-globo]"),guia=el.querySelector("[data-ht-guia]");
  const ciclo=setInterval(()=>{if(!activo||!document.body.contains(wrap)){clearInterval(ciclo);return;}
    const t=(Date.now()/1000)%8;guia.textContent=t<4?T("Inhala…","Breathe in…"):T("Exhala…","Breathe out…");},400);
  function arrancar(){activo=true;wrap.classList.remove("pausado");
    clearTimeout(fin);fin=setTimeout(()=>{activo=false;wrap.classList.add("pausado");
      guia.textContent=T("Ya estás en calma. Ya pasó.","You are calm now. It has passed.");
      reproducir("calma-globo","como-calma",true);},min*60*1000);}
  wrap.onclick=()=>{if(activo){activo=false;wrap.classList.add("pausado");clearTimeout(fin);
      guia.textContent=T("En pausa. Toca para seguir respirando.","Paused. Tap to keep breathing.");}
    else arrancar();};
  el.querySelectorAll("[data-ht-min]").forEach(b=>b.onclick=()=>{
    min=+b.dataset.htMin;el.querySelectorAll("[data-ht-min]").forEach(x=>
      x.classList.toggle("principal",+x.dataset.htMin===min));arrancar();});
  arrancar();return{parar:()=>{activo=false;clearTimeout(fin);clearInterval(ciclo);}};}

/* ---------- Me duele (única excepción de género) ---------- */
const AVATARES={ninos:[["nino","Niño","Boy"],["nina","Niña","Girl"]],
 jovenes:[["joven-hombre","Joven","Young man"],["joven-mujer","Joven","Young woman"]],
 adultos:[["hombre","Papá","Dad"],["mujer","Mamá","Mom"]],
 familia:[["mujer","Mamá","Mom"],["hombre","Papá","Dad"],["nino","Niño","Boy"],["nina","Niña","Girl"]]};
/* Zonas invisibles y precisas; la de la ingle, mucho más sutil. */
const ZONAS=[["cabeza",50,16],["ojos",50,21],["nariz",50,25],["boca",50,29],
 ["garganta",50,34],["pecho",50,43],["barriga",50,55],["brazo",30,51],["brazo2",70,51],
 ["ingle",50,63,1],["pierna",43,78],["pierna2",57,78],["pie",43,93],["pie2",57,93]];
function montarMeDuele(el,opts){opts=opts||{};const edad=opts.edad||CFG.edad;
  const lista=AVATARES[edad]||AVATARES.ninos;
  const elegido=localStorage.getItem("okapizo-avatar-"+edad)||lista[0][0];
  el.innerHTML=`<div class="ht-avatares">${lista.map(v=>
      `<button class="${v[0]===elegido?"on":""}" data-ht-avatar="${v[0]}">${T(v[1],v[2])}</button>`).join("")}</div>
    <div class="ht-cuerpo"><img src="${CFG.base}assets/avatar-${elegido}-cuerpo.webp" alt="${T("Mi cuerpo","My body")}">
    ${ZONAS.map(z=>`<button class="ht-zona${z[3]?" ht-sutil":""}" data-ht-zona="${z[0]}" style="left:${z[1]}%;top:${z[2]}%" aria-label="${z[0]}"></button>`).join("")}</div>`;
  el.querySelectorAll("[data-ht-avatar]").forEach(b=>b.onclick=()=>{
    localStorage.setItem("okapizo-avatar-"+edad,b.dataset.htAvatar);montarMeDuele(el,opts);});
  const tocarZona=b=>{el.querySelectorAll(".ht-zona").forEach(x=>x.classList.remove("tocada"));
    b.classList.add("tocada");
    reproducir("meduele-"+b.dataset.htZona,"meduele-"+b.dataset.htZona,true);};
  el.querySelectorAll("[data-ht-zona]").forEach(b=>b.onclick=()=>tocarZona(b));
  /* Integración 2027-01-01: las zonas finas se solapan (ojos interceptaba
     el toque en cabeza). El dedo manda a la zona más cercana al toque. */
  const cuerpo=el.querySelector(".ht-cuerpo");
  if(cuerpo)cuerpo.addEventListener("click",e=>{
    if(e.detail===0)return; /* teclado: ya lo hizo el botón */
    const r=cuerpo.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
    let mejor=null,dist=1e9;
    ZONAS.forEach(z=>{const d=(z[1]-x)*(z[1]-x)+(z[2]-y)*(z[2]-y);
      if(d<dist){dist=d;mejor=z[0];}});
    const b=el.querySelector('[data-ht-zona="'+mejor+'"]');
    if(b)tocarZona(b);});}

/* ---------- Barra única marina + bienvenida + comer seguro ---------- */
function barraHTML(){return `<nav class="ht-barra" aria-label="${T("Leer, escuchar o silenciar","Read, listen or mute")}">
  <button data-ht-leer><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 6C10 4 7 3.5 4 4v14c3-.5 6 0 8 2 2-2 5-2.5 8-2V4c-3-.5-6 0-8 2zM12 6v14"/></svg>${T("Leer","Read")}</button>
  <button data-ht-escuchar><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 010 8" fill="none" stroke="#d9a83c" stroke-width="2" stroke-linecap="round"/></svg>${T("Escuchar","Listen")}</button>
  <button data-ht-silenciar><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 9l6 6M22 9l-6 6" stroke="#e88a76" stroke-width="2.2" stroke-linecap="round"/></svg>${T("Silenciar","Mute")}</button></nav>`;}
function bienvenidaHTML(){return `<section class="ht-bienvenida"><div class="ht-inf">∞</div>
  <h2>${T("Hazla tuya en menos de un minuto","Make it yours in under a minute")}</h2>
  <ol class="ht-pasos"><li>1 · ${T("Foto real de su gente y su casa","A real photo of their people and home")}</li>
  <li>2 · ${T("Su nombre, con tus palabras","Their name, in your words")}</li>
  <li>3 · ${T("Tu voz grabada, para calmar cuando no estés","Your recorded voice, to calm when you are not there")}</li></ol>
  <p>${T("Solo con tu PIN y solo en este teléfono. Nada se sube. No es un álbum: cada foto se toca para comunicar.","Only with your PIN and only on this phone. Nothing is uploaded. It is not an album: every photo is tapped to communicate.")}</p></section>`;}
function seguridadComerHTML(){return `<div class="ht-seguridad"><b>${T("Comer con calma, sin forzar.","Eat calmly, without forcing.")}</b>
  ${T("Sin recetas de riesgo: alimentos conocidos y seguros, siempre presentes, con su foto. Puedo parar. Está bien. Seguridad: alergias conocidas, trozos seguros y nunca comer solo si hay riesgo de atragantamiento. Si come muy pocos alimentos, pierde peso o tiene arcadas frecuentes, pide ayuda a pediatría o logopedia. OKAPIZO acompaña; no sustituye profesionales.","No risky recipes: known, safe foods, always there, with their photo. I can stop. It is okay. Safety: known allergies, safe pieces, and never eat alone if there is a choking risk. If they eat very few foods, lose weight or gag often, ask a paediatrician or speech therapist. OKAPIZO supports you; it does not replace professionals.")}</div>`;}

/* ---------- Informe sensorial imprimible (perfil 8 sentidos) ---------- */
const SENTIDOS=[["vista","Vista","Sight","Luz suave, menos brillo, lentes de sol si ayuda.","Soft light, less glare, sunglasses if it helps."],
 ["oido","Oído","Hearing","Auriculares que reducen el ruido, avisar antes de un ruido fuerte, una voz cada vez.","Noise-reducing headphones, warn before loud noise, one voice at a time."],
 ["tacto","Tacto","Touch","Ropa suave sin etiquetas, avisar antes de tocar, elegir la textura.","Soft clothes without tags, warn before touching, choose the texture."],
 ["olfato","Olfato","Smell","Lejos de olores fuertes, un olor conocido que calma.","Away from strong smells, a familiar calming scent."],
 ["gusto","Gusto","Taste","Alimento seguro siempre presente, probar poquito sin forzar.","Safe food always there, taste a little without forcing."],
 ["movimiento","Movimiento","Movement","Balanceo, columpio o pausa de quietud según el día.","Rocking, swing or a still pause, depending on the day."],
 ["propiocepcion","Presión de mi cuerpo","Body pressure","Empujar la pared, apretar un cojín, cargar algo pesado y seguro.","Push the wall, squeeze a cushion, carry something heavy and safe."],
 ["interocepcion","Señales de dentro","Signals from inside","Preguntar con cartillas: hambre, sed, baño, dolor. No esperar a la crisis.","Ask with cards: hunger, thirst, toilet, pain. Do not wait for crisis."]];
function informeHTML(perfil,opts){opts=opts||{};perfil=perfil||{};
  const sentidos=perfil.sentidos||{},ayuda=perfil.ayudaSentidos||{};
  const marca=v=>({"bien":T("Bien","Fine"),"me-abruma":T("Me abruma","It overwhelms me"),
    "busco-mas":T("Busco más","I seek more")}[v]||T("Sin marcar","Not marked"));
  const lista=v=>SENTIDOS.filter(s=>sentidos[s[0]]===v).map(s=>T(s[1],s[2]));
  const fecha=new Date().toLocaleDateString(CFG.lang==="en"?"en-GB":"es-ES",
    {day:"numeric",month:"long",year:"numeric"});
  return `<div class="ht-inf">∞</div><h1>${T("Mi perfil sensorial","My sensory profile")}</h1>
   <p style="text-align:center">${opts.nombre?esc(opts.nombre)+" · ":""}${fecha}</p>
   <p>${T("Esto fue lo que marcaste en OKAPIZO. Es una guía para quien acompaña, no un diagnóstico: OKAPIZO acompaña y no sustituye a los profesionales.","This is what you marked in OKAPIZO. It is a guide for whoever supports them, not a diagnosis: OKAPIZO supports you and does not replace professionals.")}</p>
   <h2>${T("Resumen","Summary")}</h2><table>
    <tr><th>${T("Qué me abruma","What overwhelms me")}</th><td>${esc(lista("me-abruma").join(", ")||T("Nada marcado","Nothing marked"))}</td></tr>
    <tr><th>${T("Qué busco","What I seek")}</th><td>${esc(lista("busco-mas").join(", ")||T("Nada marcado","Nothing marked"))}</td></tr>
    <tr><th>${T("Qué está bien","What is fine")}</th><td>${esc(lista("bien").join(", ")||T("Nada marcado","Nothing marked"))}</td></tr></table>
   <h2>${T("Los ocho sentidos, uno a uno","The eight senses, one by one")}</h2>
   <table><tr><th>${T("Sentido","Sense")}</th><th>${T("Esto marcaste","You marked")}</th><th>${T("Qué ayuda","What helps")}</th></tr>
   ${SENTIDOS.map(s=>`<tr><td><b>${T(s[1],s[2])}</b></td><td>${marca(sentidos[s[0]])}</td>
     <td>${esc(ayuda[s[0]]||T(s[3],s[4]))}</td></tr>`).join("")}</table>
   <p class="ht-firma">∞ OKAPIZO · okapizo.com<br>${T("Cada corazón tiene su voz. OKAPIZO te ayuda a escucharla.","Every heart has its voice. OKAPIZO helps you hear it.")}</p>`;}
function imprimirInforme(perfil,opts){
  let n=document.getElementById("ht-informe");
  if(!n){n=document.createElement("section");n.id="ht-informe";document.body.appendChild(n);}
  n.innerHTML=informeHTML(perfil,opts);window.print();}

/* ---------- API pública ---------- */
window.OKHazlaTuya={
  init(opts){Object.assign(CFG,opts||{});return cargarTodas();},
  cargarTodas,picto,tarjetaHTML,montar,preset,montarSemana,semanaHTML,
  montarHablar,montarEscena,montarCalma,montarMeDuele,barraHTML,bienvenidaHTML,
  seguridadComerHTML,informeHTML,imprimirInforme,abrirEditor,pedirPin,esCuidador,
  reproducir,parar,ficha,borrar,PRESETS,HABLAR,ZONAS,SENTIDOS,
  clipsQueFaltan:["hablar-colegio-escena","hablar-restaurante-escena",
    "hablar-hospital-escena","hablar-fiesta-escena","hazla-tuya-bienvenida",
    "meduele-ojos","meduele-nariz","meduele-boca","meduele-garganta",
    "meduele-ingle","meduele-pie","meduele-pie2"]};
})();
