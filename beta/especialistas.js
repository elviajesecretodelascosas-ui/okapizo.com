'use strict';
/* Bloque E v4 OKAPIZO (2027-01-01, ajuste Darwin 23:40): especialistas y
   En casa en UNA sola navegacion clara. Cada especialista explica que es,
   para que sirve, cuando buscarlo, que hace en consulta, una herramienta
   practica para hoy en casa 1-2-3 con objetos de casa sin comprar, y la
   senal para buscar ayuda o derivacion. Leer/Escuchar especifico por
   especialista (guiones ES/EN abajo; clips esp-* con las voces aprobadas).
   OKAPIZO acompana: no diagnostica, no promete resultados y no sustituye
   a los profesionales. Modulo propio: app.js solo lleva el hook minimo. */
(function(){
const ESP={
to:{pic:'terapia-ocupacional',persona:'to',clip:'esp-to',
 nombre:['Terapia ocupacional','Occupational therapy'],
 sub:['Vida diaria, manos y sentidos','Daily life, hands and senses'],
 que:['La terapia ocupacional ayuda a hacer la vida diaria: vestirse, comer, escribir, jugar, ir al colegio o trabajar, y a convivir con lo que se siente en el cuerpo, como el ruido, las texturas o el movimiento.',
      'Occupational therapy helps with daily life: dressing, eating, writing, playing, school or work, and coping with what the body feels, such as noise, textures or movement.'],
 sirve:['Sirve para ganar autonomía paso a paso y participar más en casa, en el colegio y en la calle. No es solo hacer ejercicios: adapta la actividad y el entorno para que la persona pueda hacerlo a su manera.',
      'It helps build independence step by step and take part more at home, at school and outside. It is not just exercises: it adapts the activity and the surroundings so the person can do it their way.'],
 ejemplo:['En palabras de casa: si tu hija o tu hijo se frustra con los botones, no tolera la etiqueta de la camiseta o el ruido del colegio le hace taparse los oídos, la terapia ocupacional busca el porqué y adapta el paso para que pueda hacerlo, sin forzar.','In home words: if your daughter or son gets frustrated with buttons, cannot stand a shirt tag or school noise makes them cover their ears, occupational therapy looks for why and adapts the step so they can do it, without forcing.'],
 base:['Con base: trabajar la participación en la vida diaria y adaptar actividad y entorno es el corazón de la terapia ocupacional. Lo sensorial ayuda a algunas personas y la evidencia es mixta: por eso se prueba, se observa y se ajusta con la familia, sin promesas.','With a basis: working on participation in daily life and adapting activity and surroundings is the heart of occupational therapy. Sensory work helps some people and evidence is mixed: that is why it is tried, observed and adjusted with the family, with no promises.'],
cuando:['Busca terapia ocupacional si cuestan los botones, la cremallera, los cubiertos o la escritura; si se tapa los oídos, busca chocar o apretar, evita texturas o comidas, o si las rutinas del día se hacen muy difíciles.',
      'Look for occupational therapy if buttons, zips, cutlery or writing are hard; if they cover their ears, seek crashing or squeezing, avoid textures or foods, or if daily routines become very hard.'],
 consulta:['En consulta observa jugando y haciendo cosas de verdad, pregunta a la familia qué cuesta en casa y prueba actividades. Después hace un plan con metas pequeñas y enseña a la familia cómo practicar sin forzar.',
      'In the session they watch the person playing and doing real things, ask the family what is hard at home and try activities. Then they make a plan with small goals and teach the family how to practise without forcing.'],
 casaTitulo:['Hoy en casa: manos y cuerpo con cosas de casa','Today at home: hands and body with things from home'],
 casa:[['Aprieta un cojín fuerte contando hasta diez, o empuja la pared con las dos manos. Suelta despacio y respira. Repite tres veces, sin dolor.',
        'Squeeze a cushion hard while counting to ten, or push the wall with both hands. Let go slowly and breathe. Repeat three times, with no pain.'],
       ['Pasa pinzas de la ropa de un cuenco a otro, o abre y cierra tapas de botellas y frascos. Primero con una mano, después con la otra.',
        'Move clothes pegs from one bowl to another, or open and close bottle and jar lids. First with one hand, then with the other.'],
       ['Prepara la mochila en orden: uno, abre; dos, guarda tres cosas conocidas; tres, cierra. Celebra lo hecho, aunque sea con ayuda.',
        'Pack the backpack in order: one, open it; two, put in three familiar things; three, close it. Celebrate what was done, even with help.']],
 senal:['Pide ayuda pronto si hay dolor, si deja de hacer cosas que antes hacía, si come tan poco que pierde peso, si se cae mucho o si se hace daño buscando sensaciones. Empieza por pediatría o tu médico y pide derivación.',
      'Ask for help soon if there is pain, if they stop doing things they used to do, if they eat so little they lose weight, if they fall a lot or hurt themselves seeking sensations. Start with a paediatrician or your doctor and ask for a referral.'],
 frase:['Para llevar a la consulta: «Esto es lo que más nos cuesta en casa, y esto es lo que le calma».',
      'To take to the appointment: “This is what is hardest at home, and this is what calms them.”']},
psicologia:{pic:'psicologia',persona:'psicologia',clip:'esp-psicologia',
 nombre:['Psicología','Psychology'],
 sub:['Emociones, conducta y familia','Emotions, behaviour and family'],
 que:['La psicología ayuda a entender las emociones y la conducta: la ansiedad, los miedos, el sueño, los cambios y lo que la conducta está comunicando cuando no hay palabras. No es un castigo ni es solo para cuando todo va mal.',
      'Psychology helps understand emotions and behaviour: anxiety, fears, sleep, changes and what behaviour is communicating when there are no words. It is not a punishment and not only for when everything goes wrong.'],
 sirve:['Sirve para encontrar calma, aprender a pedir ayuda, convivir con otros y cuidar también a la familia. Muchas veces el trabajo es con la familia, no solo con la persona.',
      'It helps find calm, learn to ask for help, be with others and also care for the family. Often the work is with the family, not only with the person.'],
 ejemplo:['En palabras de casa: si cada cambio de planes termina en llanto o crisis, si no duerme o si tú ya no sabes qué hacer, la psicología no busca culpables: busca qué está comunicando esa conducta y qué paso pequeño ayuda a toda la familia.','In home words: if every change of plans ends in tears or a meltdown, if they do not sleep or you no longer know what to do, psychology does not look for blame: it looks for what that behaviour is communicating and what small step helps the whole family.'],
 base:['Con base: entender la función de la conducta, anticipar cambios y enseñar a pedir pausa o ayuda son apoyos con respaldo en autismo. No se promete que la crisis desaparezca: se busca que dure menos, duela menos y la familia sepa qué hacer.','With a basis: understanding the function of behaviour, anticipating changes and teaching how to ask for a pause or help are supported approaches in autism. No one promises meltdowns will disappear: the aim is shorter, less painful, and a family that knows what to do.'],
cuando:['Busca psicología si la ansiedad o las crisis duran mucho, si hay miedo a salir, cambios fuertes de sueño o de conducta, un duelo, o si la familia está agotada y ya no sabe qué hacer.',
      'Look for psychology if anxiety or meltdowns last a long time, if there is fear of going out, big changes in sleep or behaviour, grief, or if the family is exhausted and does not know what to do.'],
 consulta:['En consulta escucha sin juzgar, observa el juego y la forma de comunicarse, y pregunta qué pasa antes y después de los momentos difíciles. Después propone pasos pequeños para casa y para el colegio.',
      'In the session they listen without judging, watch play and communication, and ask what happens before and after hard moments. Then they suggest small steps for home and school.'],
 casaTitulo:['Hoy en casa: mi rincón de calma y cómo estoy','Today at home: my calm corner and how I am'],
 casa:[['Elige un rincón tranquilo con un cojín y una manta. Es un sitio para calmarse, nunca un castigo ni un encierro.',
        'Choose a quiet corner with a cushion and a blanket. It is a place to calm down, never a punishment or a lock-in.'],
       ['Dibuja tres caras en un papel: bien, nervioso y necesito calma. Toca la tuya o señálala con el dedo, sin tener que hablar.',
        'Draw three faces on paper: fine, nervous and I need calm. Tap yours or point to it, without having to speak.'],
       ['Sopla un papelito suave como si fuera una vela, despacio, tres veces. Después elige tu calma: cojín, música suave o un cuento corto.',
        'Blow a soft piece of paper as if it were a candle, slowly, three times. Then choose your calm: cushion, soft music or a short story.']],
 senal:['Busca ayuda urgente si se hace daño, si habla de no querer vivir, si deja de comer o de dormir varios días, o si hay violencia en casa. Si hay riesgo ahora, llama al número de emergencias de tu país.',
      'Seek urgent help if they hurt themselves, talk about not wanting to live, stop eating or sleeping for several days, or if there is violence at home. If there is risk now, call your country emergency number.'],
 frase:['Para llevar a la consulta: «Esto pasa antes de la crisis, y esto es lo que ayuda a que pase».',
      'To take to the appointment: “This happens before the meltdown, and this is what helps it pass.”']},
logopedia:{pic:'logopedia',persona:'logopedia',clip:'esp-logopedia',
 nombre:['Fonoaudiología / Logopedia','Speech and language therapy'],
 sub:['Comunicación, lenguaje y comer seguro','Communication, language and safe eating'],
 que:['La fonoaudiología, también llamada logopedia, trabaja la comunicación: entender, pedir, elegir, decir no, hablar, la voz y también comer y tragar con seguridad. Comunicar no es solo hablar: también es señalar, usar pictogramas o un comunicador.',
      'Speech and language therapy works on communication: understanding, asking, choosing, saying no, speaking, voice and also eating and swallowing safely. Communicating is not only speaking: it is also pointing, using pictures or a communication device.'],
 sirve:['Sirve para que la persona pueda pedir lo que necesita y ser entendida sin frustrarse, en casa, en el colegio y en la calle. La familia aprende cómo esperar, cómo ofrecer opciones y cómo responder a cada intento de comunicar.',
      'It helps the person ask for what they need and be understood without frustration, at home, at school and outside. The family learns how to wait, offer choices and respond to every attempt to communicate.'],
 ejemplo:['En palabras de casa: si tu hija o tu hijo llora porque quiere agua y no puede pedirla, la logopedia le da una forma de pedir hoy: señalar, pictograma, gesto o palabra. Pedir y ser entendido baja la frustración de toda la casa.','In home words: if your daughter or son cries because they want water and cannot ask for it, speech therapy gives them a way to ask today: pointing, a picture, a gesture or a word. Asking and being understood lowers frustration for the whole home.'],
 base:['Con base: la comunicación aumentativa con pictogramas y opciones reales tiene respaldo y no frena el habla; al contrario, da motivos para comunicar. Esperar, ofrecer dos opciones y responder a cada intento es lo que la familia practica en casa.','With a basis: augmentative communication with pictures and real choices is supported and does not hold back speech; it gives reasons to communicate. Waiting, offering two choices and responding to every attempt is what the family practises at home.'],
cuando:['Busca logopedia si hay pocas palabras, si no pide ni elige, si casi no se le entiende, si se frustra al no poder decir, si se atraganta o si come muy pocos alimentos.',
      'Look for speech therapy if there are few words, if they do not ask or choose, if they are hardly understood, if they get frustrated at not being able to say, if they choke or eat very few foods.'],
 consulta:['En consulta juega, escucha y mira cómo entiende y cómo se comunica, con palabras, gestos o pictogramas. Después hace un plan con la familia: qué practicar en la mesa, en el baño y en el juego de cada día.',
      'In the session they play, listen and watch how the person understands and communicates, with words, gestures or pictures. Then they make a plan with the family: what to practise at the table, in the bathroom and in everyday play.'],
 casaTitulo:['Hoy en casa: pedir y elegir en la mesa','Today at home: asking and choosing at the table'],
 casa:[['Pon dos opciones reales delante: por ejemplo, agua o jugo, pan o galleta. Solo dos, para no abrumar.',
        'Put two real choices in front: for example, water or juice, bread or a biscuit. Only two, so as not to overwhelm.'],
       ['Espera cinco segundos mirando con calma, sin responder por la persona. Vale señalar, mirar, tocar el pictograma o decir una palabra.',
        'Wait five seconds, looking calmly, without answering for the person. Pointing, looking, tapping the picture or saying a word all count.'],
       ['Di en voz alta y corta lo que eligió: «Agua. Quieres agua». Dale lo elegido enseguida y celebra: comunicar funciona.',
        'Say out loud, briefly, what they chose: “Water. You want water.” Give it right away and celebrate: communicating works.']],
 senal:['Pide ayuda pronto si tose o se atraganta al comer o beber, si pierde peso, si deja de comunicarse como antes o si no responde a su nombre ni a los sonidos. Empieza por pediatría o tu médico: también hay que revisar la audición.',
      'Ask for help soon if they cough or choke when eating or drinking, lose weight, stop communicating as before or do not respond to their name or to sounds. Start with a paediatrician or your doctor: hearing should also be checked.'],
 frase:['Para llevar a la consulta: «Así pide en casa, y esto es lo que más le frustra».',
      'To take to the appointment: “This is how they ask at home, and this is what frustrates them most.”']},
medico:{pic:'medico',persona:'medico',clip:'esp-medico',
 nombre:['Médico / Pediatría','Doctor / Paediatrics'],
 sub:['Salud del cuerpo y derivaciones','Body health and referrals'],
 que:['El médico, y en niños el pediatra, cuida la salud del cuerpo: crecimiento, sueño, dolor, fiebre, vacunas y revisiones. También es la puerta para derivar a otros especialistas cuando hace falta.',
      'The doctor, and for children the paediatrician, cares for body health: growth, sleep, pain, fever, vaccines and check-ups. They are also the door to referral to other specialists when needed.'],
 sirve:['Sirve para prevenir, revisar y tratar, y para coordinar a los demás especialistas. Un cambio de conducta, de sueño o de apetito a veces es dolor que no se puede decir: el médico ayuda a buscarlo.',
      'It helps prevent, check and treat, and coordinate the other specialists. A change in behaviour, sleep or appetite is sometimes pain that cannot be said: the doctor helps look for it.'],
 ejemplo:['En palabras de casa: si de pronto duerme mal, come menos o está más irritable, antes de pensar en conducta piensa en dolor: oídos, muelas, barriga, estreñimiento. El pediatra o médico busca eso y, si hace falta, deriva a logopedia, terapia ocupacional o psicología.','In home words: if they suddenly sleep badly, eat less or are more irritable, before thinking behaviour think pain: ears, teeth, tummy, constipation. The paediatrician or doctor looks for that and, if needed, refers to speech therapy, occupational therapy or psychology.'],
 base:['Con base: en autismo, un cambio brusco de conducta, sueño o apetito obliga a descartar primero causa médica. La medicina no se practica en casa: en casa se prepara la visita y se lleva la lista.','With a basis: in autism, a sudden change in behaviour, sleep or appetite means ruling out a medical cause first. Medicine is not practised at home: at home you prepare the visit and take the list.'],
cuando:['Busca al médico en las revisiones, con fiebre, dolor, tos que no pasa, cambios de sueño o de apetito, o cuando necesites una derivación a terapia ocupacional, logopedia, psicología u otro especialista.',
      'See the doctor for check-ups, fever, pain, a cough that does not pass, changes in sleep or appetite, or when you need a referral to occupational therapy, speech therapy, psychology or another specialist.'],
 consulta:['En consulta escucha a la familia, mira y explora con calma, mide y pesa, y pregunta por el sueño, la comida y las medicinas. A veces pide análisis o deriva a otro especialista, y lo explica paso a paso.',
      'In the appointment they listen to the family, look and examine calmly, measure and weigh, and ask about sleep, food and medicines. Sometimes they order tests or refer to another specialist, explaining it step by step.'],
 casaTitulo:['En casa solo preparar la visita (la medicina no se practica en casa)','At home, only prepare the visit (medicine is not practised at home)'],
 casa:[['Juega a médicos con un peluche: escuchar el pecho, mirar la boca, poner una tirita. Jugar antes quita miedo después.',
        'Play doctors with a soft toy: listen to the chest, look in the mouth, put on a plaster. Playing before takes away fear later.'],
       ['Prepara el ahora, luego y después con pictogramas: ahora casa, luego médico, después parque o merienda. Lleva Mi tarjeta y Mi pasaporte de Esencial.',
        'Prepare now, next and later with pictures: now home, next doctor, later park or a snack. Take My card and My passport from Essential.'],
       ['Escribe una lista corta para llevar: qué duele o preocupa, desde cuándo, qué medicinas toma y qué le calma.',
        'Write a short list to take: what hurts or worries you, since when, what medicines they take and what calms them.']],
 senal:['Ve a urgencias o llama al número de emergencias de tu país si cuesta respirar, hay una convulsión, deshidratación, fiebre en un bebé pequeño, dolor fuerte o un golpe fuerte en la cabeza. OKAPIZO no llama por ti.',
      'Go to emergency care or call your country emergency number if breathing is hard, there is a seizure, dehydration, fever in a small baby, severe pain or a hard blow to the head. OKAPIZO does not call for you.'],
 frase:['Para llevar a la consulta: «Esto cambió, desde este día, y esto es lo que le calma».',
      'To take to the appointment: “This changed, since this day, and this is what calms them.”']},
equinoterapia:{pic:'equinoterapia',persona:'equinoterapia',clip:'esp-paraque-equinoterapia',
 nombre:['Equinoterapia','Horse therapy'],
 sub:['Con caballos, como complemento','With horses, as a complement'],
 que:['La equinoterapia es una actividad guiada con caballos, con profesionales y caballos tranquilos y entrenados. El movimiento del caballo y el vínculo con el animal pueden motivar y ayudar a la postura, el equilibrio y la atención.',
      'Horse therapy is a guided activity with horses, with professionals and calm, trained horses. The horse movement and the bond with the animal can motivate and help posture, balance and attention.'],
 sirve:['Sirve como complemento, no como sustituto: no reemplaza la terapia ocupacional, la fisioterapia, la logopedia ni la psicología. Cada familia decide con su equipo si encaja y si el centro es seguro.',
      'It works as a complement, not a substitute: it does not replace occupational therapy, physiotherapy, speech therapy or psychology. Each family decides with their team whether it fits and whether the centre is safe.'],
 ejemplo:['En palabras de casa: es una actividad con caballos que a algunas personas les motiva mucho. No es la terapia principal ni hace falta para avanzar: si no hay centro serio o no hay dinero, tu familia no está perdiendo lo esencial.','In home words: it is an activity with horses that motivates some people a lot. It is not the main therapy and it is not needed to progress: if there is no serious centre or no money, your family is not missing the essential.'],
 base:['Con base: la evidencia es limitada y mixta; por eso OKAPIZO la deja como opcional y complemento, nunca como sustituto ni como promesa.','With a basis: evidence is limited and mixed; that is why OKAPIZO keeps it optional and complementary, never a substitute or a promise.'],
cuando:['Piénsala si le gustan los animales, si el equipo que le conoce la recomienda y si hay un centro serio cerca, con casco, profesionales y caballos adecuados. Sin esas condiciones, mejor esperar.',
      'Consider it if they like animals, if the team who knows them recommends it and if there is a serious centre nearby, with helmets, professionals and suitable horses. Without those conditions, better to wait.'],
 consulta:['En la sesión primero se conoce al caballo desde el suelo, se pone el casco y se sube con ayuda. Los ejercicios son suaves, con una persona guiando al caballo y otra acompañando al lado, y se para si hay miedo o malestar.',
      'In the session they first meet the horse from the ground, put on a helmet and get on with help. Exercises are gentle, with one person leading the horse and another walking alongside, and it stops if there is fear or discomfort.'],
 casaTitulo:['En casa: equilibrio y ritmo sin caballo (ideas de familia, no equinoterapia)','At home: balance and rhythm without a horse (family ideas, not horse therapy)'],
 casa:[['Pega una cinta en el suelo y camina sobre la línea despacio, como un equilibrista, con una mano cerca de la pared.',
        'Stick tape on the floor and walk slowly along the line, like a tightrope walker, with one hand near the wall.'],
       ['Balancéate sentado en una silla firme o sobre cojines en el suelo, con un adulto cerca, contando hasta diez. Para si marea.',
        'Rock seated on a firm chair or on cushions on the floor, with an adult nearby, counting to ten. Stop if dizzy.'],
       ['Cepilla un peluche o riega una planta con ritmo lento, nombrando cada paso: primero, después, ya está.',
        'Brush a soft toy or water a plant with a slow rhythm, naming each step: first, then, done.']],
 senal:['No sigas si hay miedo intenso, alergia, dolor de espalda o de cadera, o si el centro no usa casco ni tiene profesionales. Ante la duda, pregunta primero a tu médico.',
      'Do not continue if there is intense fear, allergy, back or hip pain, or if the centre does not use helmets or have professionals. If in doubt, ask your doctor first.'],
 frase:['Para preguntar en el centro: «¿Quién acompaña, qué casco usan y qué pasa si quiere parar?».',
      'To ask at the centre: “Who walks alongside, what helmet do you use and what happens if they want to stop?”']}};
/* Destacados accesibles (Darwin 23:51): equinoterapia/caballo fuera de
   Quien me ayuda y de Biblioteca principal; solo ficha opcional editable
   al final si la familia ya la hace, sin promocionarla. */
const ORDEN=['to','psicologia','logopedia','medico'];
const ORDEN_TODOS=[...ORDEN,'equinoterapia'];
const CLIPS=[];
ORDEN_TODOS.forEach(k=>{CLIPS.push('esp-paraque-'+k,'esp-guia-'+k,'esp-casa-'+k);});
CLIPS.push('encasa-paraque','encasa-guia','especialistas-paraque','especialistas-guia');

function picSrc(ctx,k){
 const edad=(ctx&&ctx.edad)||'familia';
 const V14=['terapia-ocupacional','psicologia','logopedia','equinoterapia','medico'];return V14.includes(ESP[k].pic)?'assets/pictogramas-linea-v14/'+ESP[k].pic+'.jpg':'assets/pictogramas-linea-v13/'+ESP[k].pic+'.jpg';}
function fila(ctx,img,nombre,sub,destino,clip){
 return `<button class="esp-fila" data-ir="${destino}" data-clip="${clip||''}" aria-label="${ctx.esc(nombre)}">`
  +`<img class="pic" src="${img}" alt=""><span class="esp-txt"><b>${ctx.esc(nombre)}</b>`
  +`<small>${ctx.esc(sub)}</small></span>${ctx.BOC}</button>`;}
function filasEspecialistas(ctx){
 const T=ctx.T;
 return ORDEN.map(k=>{const e=ESP[k];
  const p=e.persona?ctx.persona(e.persona):null;
  const nombre=p&&p.nombre?p.nombre:T(e.nombre[0],e.nombre[1]);
  const sub=p&&p.detalle?p.detalle:T(e.sub[0],e.sub[1]);
  return fila(ctx,p&&p.foto?p.foto:picSrc(ctx,k),nombre,sub,'esp:'+k,e.clip||'esp-paraque-'+k);}).join('');}
function filaOpcional(ctx){
  const T=ctx.T;
  return `<button class="sos-mini" data-ir="esp:equinoterapia" data-clip="esp-paraque-equinoterapia">${T('Otra terapia que ya hacemos (opcional y editable)','Another therapy we already do (optional and editable)')}</button>`
   +`<p class="esp-nota">${T('Solo si tu familia ya la hace. No hace falta para usar OKAPIZO.','Only if your family already does it. It is not needed to use OKAPIZO.')}</p>`;}
function hubEncasa(ctx){
 const T=ctx.T,edad=ctx.edad||'familia';
 const pic=n=>{const c=n.replace(/\.(png|svg)$/,'');const V14=['abrazo', 'arriba-calma', 'auriculares', 'avisar', 'ayuda', 'calor', 'cambios', 'cena', 'cojin', 'comer-con-calma', 'comida', 'como-estoy', 'compania-abrazo', 'compania-quedate', 'cuerpo', 'cuesta', 'dentista', 'desayuno', 'descanso', 'edad-adultos', 'edad-familia', 'edad-jovenes', 'edad-ninos', 'equinoterapia', 'espacio', 'especialistas', 'espejo', 'esperar', 'familia', 'farmacia', 'frases', 'frio', 'gente', 'gracias', 'hablar', 'hablar-hospital', 'hablar-restaurante', 'juego-cartas', 'jugar', 'logopedia', 'logro', 'luces', 'lugares', 'mama', 'manos', 'medico', 'merienda', 'meta', 'mi-calma', 'mi-dia', 'mi-pasaporte', 'mi-semana', 'mi-tarjeta', 'mochila', 'no-entiendo', 'no-quiero', 'no-toques', 'papa', 'pedir', 'peluqueria', 'persona-confianza', 'personas', 'piscina', 'psicologia', 'quiero', 'rincon', 'sentido-gusto', 'sentido-interocepcion', 'sentido-movimiento', 'sentido-oido', 'sentido-olfato', 'sentido-propiocepcion', 'sentido-tacto', 'sentido-vista', 'solo', 'sonido', 'supermercado', 'terapia-ocupacional', 'terapias', 'transporte', 'yo'];const V15=['peluqueria','transporte','supermercado','farmacia','dentista','salir','cocina','servir','plan-crisis','gracias'];return V15.includes(c)?'assets/pictogramas-linea-v15/'+c+'.jpg':V14.includes(c)?'assets/pictogramas-linea-v14/'+c+'.jpg':'assets/pictogramas-okapizo/'+edad+'/'+n;};
 return `<div class="esp-scroll">`
  +`<p class="esp-grupo">${T('Quién me ayuda','Who helps me')}<small>${T('Toca un especialista: qué es, para qué sirve y qué hacer hoy en casa','Tap a specialist: what it is, what it is for and what to do today at home')}</small></p>`
  +filasEspecialistas(ctx)
  +`<p class="esp-grupo">${T('Trabajar en casa hoy','Work at home today')}<small>${T('Sin comprar nada, paso a paso','Without buying anything, step by step')}</small></p>`
  +fila(ctx,pic('sentido-vista.png'),T('Sensorial','Sensory'),T('Auriculares, pared, cojín y mi rincón','Headphones, wall, cushion and my corner'),'sensorial','nav-sensorial')
  +fila(ctx,pic('espejo.svg'),T('Mírate con calma','Look at yourself calmly'),T('Mi cuerpo, cómo comunico y lo que me ayuda','My body, how I communicate and what helps me'),'mirate','nav-mirate')
  +fila(ctx,pic('comer-con-calma.png'),T('Comer con calma','Eat calmly'),T('Sin forzar, con alimentos seguros','Without forcing, with safe foods'),'comer','nav-comer-calma')
  +fila(ctx,pic('sentido-oido.png'),T('Mi perfil sensorial','My sensory profile'),T('Mis ocho sentidos y mi informe para imprimir','My eight senses and my printable report'),'perfil','nav-perfil-sensorial')
  +filaOpcional(ctx)
  +`<p class="esp-nota">${T('OKAPIZO acompaña. No diagnostica ni sustituye a los profesionales.','OKAPIZO supports you. It does not diagnose or replace professionals.')}</p></div>`;}
function hubEspecialistas(ctx){
 const T=ctx.T,edad=ctx.edad||'familia';
 return `<div class="esp-scroll">`
  +`<p class="esp-grupo">${T('Quién me ayuda','Who helps me')}<small>${T('Toca un especialista y entra: qué es, para qué sirve, cuándo buscarlo y qué hacer hoy en casa','Tap a specialist and enter: what it is, what it is for, when to look for it and what to do today at home')}</small></p>`
  +filasEspecialistas(ctx)
  +fila(ctx,'assets/pictogramas-linea-v13/casa.jpg',T('Trabajar en casa hoy','Work at home today'),T('Sensorial, mírate, comer con calma y mi perfil','Sensory, look at yourself, eat calmly and my profile'),'encasa','nav-en-casa')
  +ctx.botonCuidador()
  +filaOpcional(ctx)
  +`<p class="esp-nota">${T('Con la foto y el nombre reales de tu especialista, si el cuidador los pone. OKAPIZO acompaña y no sustituye a los profesionales.','With your specialist real photo and name, if the caregiver adds them. OKAPIZO supports you and does not replace professionals.')}</p></div>`;}
function bibTerapias(ctx){
 const T=ctx.T;
 return `<div class="esp-scroll">`
  +`<p class="esp-grupo">${T('Terapias y especialistas','Therapies and specialists')}<small>${T('Toca y entra: qué es cada una y qué hacer hoy en casa','Tap and enter: what each one is and what to do today at home')}</small></p>`
  +filasEspecialistas(ctx)+filaOpcional(ctx)+`</div>`;}
function mirate(ctx){
 const T=ctx.T;
 return ctx.rejilla([
  ['mi1','Mi cuerpo','My body','persona','mirate-cuerpo','micuerpo'],
  ['mi2','Cómo comunico','How I communicate','vozEscena','mirate-comunico','comunicarme'],
  ['mi3','Lo que me ayuda','What helps me','comoAyudarme','mirate-ayuda','perfil'],
  ['mi4','Mi paso de mañana','My step tomorrow','avance','mirate-paso','misemana']]);}
function seccion(ctx,titulo,texto,clase){
 /* v16 Darwin: cuando se quiere leer se lee. Recogido por defecto,
    sin muro de texto ni ruido visual; tocar el titulo lo abre. */
 return `<details class="esp-sec esp-recogible${clase?' '+clase:''}"><summary><span class="esp-inf">∞</span>${ctx.esc(titulo)}<span class="esp-abrir" aria-hidden="true">+</span></summary><p>${ctx.esc(texto)}</p></details>`;}
function pantallaEsp(k,ctx){
 const e=ESP[k]||ESP.to,T=ctx.T;
 return {t:e.nombre,sub:e.sub,cuerpo:()=>{
  const p=e.persona?ctx.persona(e.persona):null;
  const hero=`<div class="esp-hero">`
   +(p&&p.foto?`<img class="foto" src="${p.foto}" alt="">`:`<img class="pic" src="${picSrc(ctx,k)}" alt="">`)
   +`<h2>${ctx.esc(p&&p.nombre?p.nombre:T(e.nombre[0],e.nombre[1]))}</h2>`
   +`<p>${ctx.esc(p&&p.detalle?p.detalle:T(e.sub[0],e.sub[1]))}</p>`
   +(e.persona?`<div class="esp-edit"><button data-editar-foto="${e.persona}">${ctx.SVG_CAM||''}${T('Foto real','Real photo')}</button>`
     +`<button data-editar="${e.persona}">${ctx.SVG_LAPIZ||''}${T('Nombre','Name')}</button></div>`:'')
   +`</div>`;
  const casa=`<section class="esp-sec"><h3><span class="esp-inf">∞</span>${ctx.esc(T(e.casaTitulo[0],e.casaTitulo[1]))}</h3>`
   +e.casa.map((paso,i)=>`<div class="esp-paso"><b>${i+1}</b><p>${ctx.esc(T(paso[0],paso[1]))}</p></div>`).join('')
   +`<button class="esp-escuchar" data-fija="esp-casa-${k}">${ctx.BOC}${T('Escuchar hoy en casa, paso a paso','Listen to today at home, step by step')}</button></section>`;
  let extra='';
  if(k==='to')extra=`<p class="esp-grupo">${T('Practicar en casa','Practise at home')}</p>`
   +ctx.rejilla([['to1','Abrir la botella','Open the bottle','botellaEscena','nav-abrir-botella','pasos:botella'],
    ['to2','Botones y cremallera','Buttons and zipper','botonesEscena','nav-botones-cremallera','pasos:botones'],
    ['to3','Mi mochila','My backpack','mochilaEscena','nav-mi-mochila','pasos:mochila'],
    ['to4','Cocina sencilla','Simple cooking','cocinaEscena','nav-cocina-sencilla','pasos:cocina']]);
  if(k==='logopedia')extra=`<p class="esp-grupo">${T('Frases para usar hoy','Phrases to use today')}</p>`
   +ctx.fijas([['f1','Pedir una pausa','Ask for a pause','pausaEscena','fono-pausa'],
    ['f2','No entiendo, repite','I do not understand, repeat','hablar','fono-repite'],
    ['f3','Contar mi día','Tell my day','midia','fono-dia'],
    ['f4','Conversar sin prisa','Talk without hurry','comunicarme','fono-conversar']]);
  return `<div class="esp-scroll">`+hero
   +seccion(ctx,T('Qué es','What it is'),T(e.que[0],e.que[1]))
   +(e.ejemplo?seccion(ctx,T('En palabras de casa','In home words'),T(e.ejemplo[0],e.ejemplo[1])):'')
   +seccion(ctx,T('Para qué sirve y en qué ayuda','What it is for and how it helps'),T(e.sirve[0],e.sirve[1]))
   +(e.base?seccion(ctx,T('Con base, sin promesas','With a basis, no promises'),T(e.base[0],e.base[1])):'')
   +seccion(ctx,T('Cuándo buscarlo','When to look for it'),T(e.cuando[0],e.cuando[1]))
   +seccion(ctx,T('Qué hace en consulta','What happens in the session'),T(e.consulta[0],e.consulta[1]))
   +casa+extra
   +seccion(ctx,T('Señal para buscar ayuda','Sign to ask for help'),T(e.senal[0],e.senal[1]),'alerta')
   +seccion(ctx,T('Frase para llevar','Phrase to take with you'),T(e.frase[0],e.frase[1]))
   +`<p class="esp-nota">${T('OKAPIZO acompaña. No diagnostica, no promete resultados y no sustituye a los profesionales.','OKAPIZO supports you. It does not diagnose, promise results or replace professionals.')}</p></div>`;}};}
/* Guiones Leer/Escuchar especificos (los mismos que se graban en clips) */
function guionParaque(k,ctx){const e=ESP[k],T=ctx.T;
 return T(e.nombre[0],e.nombre[1])+'. '+T(e.que[0],e.que[1])+' '+(e.ejemplo?T(e.ejemplo[0],e.ejemplo[1])+' ':'')+T(e.sirve[0],e.sirve[1])+' '+(e.base?T(e.base[0],e.base[1]):'');}
function guionGuia(k,ctx){const e=ESP[k],T=ctx.T;
 return guionParaque(k,ctx)+' '+T(e.cuando[0],e.cuando[1])+' '+T(e.consulta[0],e.consulta[1])+' '+T(e.senal[0],e.senal[1]);}
function guionCasa(k,ctx){const e=ESP[k],T=ctx.T;
 return T(e.casaTitulo[0],e.casaTitulo[1])+'. '
  +e.casa.map((p,i)=>T('Paso ','Step ')+(i+1)+'. '+T(p[0],p[1])).join(' ')
  +' '+T('Sin comprar nada y sin forzar. OKAPIZO acompaña y no sustituye a los profesionales.','Without buying anything and without forcing. OKAPIZO supports you and does not replace professionals.');}
const GUIA_ENCASA=['En casa y especialistas, en una sola casa. Primero, quién me ayuda: terapia ocupacional, psicología, fonoaudiología o logopedia, médico. Toca un especialista y te explica qué es, para qué sirve, cuándo buscarlo, qué hace en consulta y qué trabajar hoy en casa, paso a paso, sin comprar nada. Después, trabajar en casa hoy: sensorial, mírate con calma, comer con calma y mi perfil sensorial con su informe para imprimir. OKAPIZO acompaña: no diagnostica ni sustituye a los profesionales.',
 'At home and specialists, in one place. First, who helps me: occupational therapy, psychology, speech therapy, doctor. Tap a specialist and it explains what it is, what it is for, when to look for it, what happens in the session and what to work on today at home, step by step, without buying anything. Then, work at home today: sensory, look at yourself calmly, eat calmly and my sensory profile with its printable report. OKAPIZO supports you: it does not diagnose or replace professionals.'];
const PARAQUE_ENCASA=['En casa sirve para saber quién ayuda en cada cosa y qué puedes hacer hoy, en tu casa, sin comprar nada y sin forzar. Cada especialista se explica por dentro, con su herramienta práctica paso a paso.',
 'At home helps you know who helps with each thing and what you can do today, in your home, without buying anything and without forcing. Each specialist is explained inside, with a practical step-by-step tool.'];
const GUIA_ESPECIALISTAS=['Especialistas: quién me ayuda. Terapia ocupacional para la vida diaria, las manos y los sentidos. Psicología para las emociones, la conducta y la familia. Fonoaudiología o logopedia para comunicar y comer seguro. Médico o pediatría para la salud del cuerpo y las derivaciones. Toca uno y entra: qué es, para qué sirve, cuándo buscarlo, qué hace en consulta y qué hacer hoy en casa.',
 'Specialists: who helps me. Occupational therapy for daily life, hands and senses. Psychology for emotions, behaviour and family. Speech therapy for communicating and safe eating. Doctor or paediatrics for body health and referrals. Tap one and enter: what it is, what it is for, when to look for it, what happens in the session and what to do today at home.'];
const PARAQUE_ESPECIALISTAS=['Especialistas sirve para no confundir quién ayuda en cada cosa: cada uno se explica por dentro, con cuándo buscarlo y una herramienta práctica para hoy en casa. Con su foto y su nombre reales si el cuidador los pone.',
 'Specialists helps you not mix up who helps with each thing: each one is explained inside, with when to look for it and a practical tool for today at home. With their real photo and name if the caregiver adds them.'];
function claveEsp(id){
 if(id==='to')return 'to';
 if(id==='fono')return 'logopedia';
 if(id.startsWith('esp:'))return ESP[id.slice(4)]?id.slice(4):null;
 return null;}
function texto(id,ctx){
 const T=ctx.T,k=claveEsp(id);
 if(k){const e=ESP[k];
  return guionGuia(k,ctx)+' '+guionCasa(k,ctx)+' '+T(e.frase[0],e.frase[1]);}
 if(id==='encasa')return T(GUIA_ENCASA[0],GUIA_ENCASA[1]);
 if(id==='especialistas'||id==='bibterapias')return T(GUIA_ESPECIALISTAS[0],GUIA_ESPECIALISTAS[1]);
 return null;}
function clipEscuchar(id){
 const k=claveEsp(id);if(k)return 'esp-guia-'+k;
 if(id==='encasa')return 'encasa-guia';
 if(id==='especialistas'||id==='bibterapias')return 'especialistas-guia';
 return null;}
function clipParaque(id){
 const k=claveEsp(id);if(k)return 'esp-paraque-'+k;
 if(id==='encasa')return 'encasa-paraque';
 if(id==='especialistas'||id==='bibterapias')return 'especialistas-paraque';
 return null;}

/* Perfil sensorial imprimible con sugerencias segun lo marcado.
   Guia para quien acompana: no es diagnostico y no sustituye profesionales. */
const SUGERENCIAS={
 vista:{afecta:['La luz fuerte o muchos objetos a la vista pueden cansar y dar ganas de salir.','Strong light or many objects in sight can tire and make them want to leave.'],
  abruma:['Baja la luz o usa luz cálida, gorra o lentes de sol fuera, rincón con pocos objetos y avisa antes de entrar a un sitio muy luminoso. No fuerces el contacto visual.','Lower the light or use warm light, a cap or sunglasses outside, a corner with few objects, and warn before entering a very bright place. Do not force eye contact.'],
  busco:['Ofrece mirar cosas que le gustan con calma: una linterna suave en la pared, colores o un cuento con imágenes grandes, siempre pudiendo parar.','Offer looking at things they like calmly: a soft torch on the wall, colours or a story with big pictures, always able to stop.'],
  bien:['Mantén la luz como está y avisa si va a cambiar mucho, por ejemplo al salir a la calle.','Keep the light as it is and warn if it will change a lot, for example when going outside.'],
  senal:['Si se frota mucho los ojos, se acerca demasiado o deja de mirar como antes, pide revisión de la vista.','If they rub their eyes a lot, get very close or stop looking as before, ask for an eye check.']},
 oido:{afecta:['Los ruidos fuertes o inesperados pueden doler, asustar o provocar una crisis.','Loud or unexpected noises can hurt, frighten or trigger a meltdown.'],
  abruma:['Auriculares que reducen el ruido, avisa antes de un ruido fuerte, baja la tele al hablar, una voz cada vez y unos minutos en un sitio silencioso. No grites para que escuche.','Noise-reducing headphones, warn before a loud noise, lower the TV when speaking, one voice at a time and a few minutes somewhere quiet. Do not shout to be heard.'],
  busco:['Ofrece música o sonidos que le gustan a volumen suave, con pausa cuando quiera. Que pueda elegir y parar.','Offer music or sounds they like at a soft volume, with a pause whenever they want. Let them choose and stop.'],
  bien:['Mantén una voz cada vez al hablar y avisa de los ruidos fuertes que vengan.','Keep one voice at a time when speaking and warn about loud noises coming.'],
  senal:['Si no responde a su nombre o a los sonidos, o se tapa los oídos con dolor, pide revisión de audición y oídos.','If they do not respond to their name or to sounds, or cover their ears in pain, ask for a hearing and ear check.']},
 tacto:{afecta:['Etiquetas, costuras, abrazos impuestos o manos sucias pueden resultar insoportables.','Tags, seams, imposed hugs or dirty hands can feel unbearable.'],
  abruma:['Ropa suave sin etiquetas, avisa antes de tocar, ofrece el abrazo y no lo impongas, toalla cerca para secarse las manos y un objeto táctil conocido.','Soft clothes without tags, warn before touching, offer a hug and do not impose it, a towel nearby to dry hands and a familiar tactile object.'],
  busco:['Ofrece texturas seguras para tocar y apretar: cojín, pelota suave, masa o agua tibia, con tiempo y sin prisa.','Offer safe textures to touch and squeeze: cushion, soft ball, dough or warm water, with time and no hurry.'],
  bien:['Pregunta antes de tocar y respeta el no, aunque antes dijera sí.','Ask before touching and respect no, even if they said yes before.'],
  senal:['Si se rasca hasta hacerse daño o rechaza toda la ropa, coméntalo con su médico.','If they scratch until they hurt themselves or reject all clothing, mention it to their doctor.']},
 olfato:{afecta:['Olores de cocina, perfumes o productos de limpieza pueden dar náuseas o ganas de salir.','Cooking smells, perfumes or cleaning products can cause nausea or a need to leave.'],
  abruma:['Ventila antes, productos sin fragancia, sentarse lejos de la cocina, un olor conocido y seguro como ancla y avisar antes de entrar. No obligues a oler ni a probar.','Air the room first, fragrance-free products, sit away from the kitchen, a familiar safe scent as an anchor and warn before entering. Do not force smelling or tasting.'],
  busco:['Ofrece oler cosas conocidas y seguras que le gusten, un momento corto y pudiendo parar.','Offer smelling familiar, safe things they like, for a short moment and able to stop.'],
  bien:['Avisa si va a haber un olor fuerte, como al cocinar o limpiar.','Warn if there will be a strong smell, such as when cooking or cleaning.'],
  senal:['Si los olores le impiden comer o salir de casa, pide ayuda a su médico o a terapia ocupacional.','If smells stop them eating or leaving home, ask their doctor or occupational therapy for help.']},
 gusto:{afecta:['Sabores y texturas nuevas pueden dar arcadas o mucho rechazo; comer puede ser lo más difícil del día.','New flavours and textures can cause gagging or strong rejection; eating can be the hardest part of the day.'],
  abruma:['Plato con compartimentos, alimento seguro siempre presente, cambios mínimos y anunciados, probar solo si quiere y agua a mano. Sin forzar nunca. Puedo parar. Está bien.','A divided plate, a safe food always there, tiny announced changes, tasting only if they want and water nearby. Never force. I can stop. It is okay.'],
  busco:['Ofrece probar poquito de algo nuevo junto a su alimento seguro, sin obligación de tragar ni de repetir.','Offer tasting a little of something new next to their safe food, with no obligation to swallow or repeat.'],
  bien:['Mantén sus alimentos seguros y anuncia cualquier cambio en el plato.','Keep their safe foods and announce any change on the plate.'],
  senal:['Si come muy pocos alimentos, pierde peso o tiene arcadas frecuentes, pide ayuda a pediatría o logopedia.','If they eat very few foods, lose weight or gag often, ask a paediatrician or speech therapist for help.']},
 movimiento:{afecta:['Estar quieto mucho rato o moverse sin parar puede ser su forma de regularse, no mala conducta.','Being still for a long time or moving non-stop can be their way of regulating, not bad behaviour.'],
  abruma:['Reduce giros y viajes largos sin pausa, avisa antes de moverse y ofrece un sitio seguro y quieto para descansar.','Reduce spinning and long trips without a break, warn before moving and offer a safe, still place to rest.'],
  busco:['Pausas de movimiento programadas: balanceo permitido porque regula, columpio o caminar, y un sitio seguro para moverse en casa. No prohibas el balanceo sin alternativa.','Planned movement breaks: allowing rocking because it regulates, a swing or walking, and a safe place to move at home. Do not ban rocking with no alternative.'],
  bien:['Mantén sus pausas de movimiento en la rutina, aunque parezca tranquilo.','Keep their movement breaks in the routine, even if they seem calm.'],
  senal:['Si se cae mucho, se marea a menudo o se hace daño moviéndose, coméntalo con su médico.','If they fall a lot, often feel dizzy or hurt themselves moving, mention it to their doctor.']},
 propiocepcion:{afecta:['Necesitar presión fuerte en el cuerpo es común: chocar, apretar o cargar peso puede calmar.','Needing strong pressure on the body is common: crashing, squeezing or carrying weight can calm.'],
  abruma:['Ofrece presión suave y elegida: apretar un cojín, empujar la pared diez segundos o un abrazo fuerte solo si lo pide. Nunca inmovilizar para calmar.','Offer gentle, chosen pressure: squeezing a cushion, pushing the wall for ten seconds or a firm hug only if asked for. Never hold them still to calm them.'],
  busco:['Trabajo pesado seguro según la edad: cargar la compra ligera, empujar una silla, apretar una pelota. Manta con peso solo si la busca y con supervisión.','Safe heavy work for their age: carrying light shopping, pushing a chair, squeezing a ball. A weighted blanket only if sought and supervised.'],
  bien:['Deja a mano su cojín o pelota para apretar cuando lo necesite.','Keep their cushion or ball nearby to squeeze when needed.'],
  senal:['Si se golpea o choca hasta hacerse daño, pide ayuda a terapia ocupacional y a su médico.','If they hit or crash until they hurt themselves, ask occupational therapy and their doctor for help.']},
 interocepcion:{afecta:['Puede no notar hambre, sed, baño, cansancio o dolor hasta que es demasiado: no es que no quiera avisar.','They may not notice hunger, thirst, toilet, tiredness or pain until it is too much: it is not that they do not want to tell you.'],
  abruma:['Horarios visuales de agua, baño y comida aunque no pida; pregunta con pictogramas si es agua, baño o duele; Me duele a un toque en Esencial; ropa por capas y pausa antes del cansancio.','Visual times for water, toilet and food even if not asked; ask with pictures whether it is water, toilet or pain; It hurts one tap away in Essential; layers of clothing and a break before tiredness.'],
  busco:['Ofrece agua, baño y descanso en momentos fijos del día, con pictogramas, sin esperar a que lo pida.','Offer water, toilet and rest at fixed times of day, with pictures, without waiting to be asked.'],
  bien:['Mantén los horarios visuales: ayudan aunque parezca que ya se acuerda.','Keep the visual times: they help even if it seems they already remember.'],
  senal:['No esperes a que avise del dolor para revisar: ante un cambio de conducta, piensa primero en dolor, hambre, sed o baño, y consulta a su médico si no pasa.','Do not wait for a pain report to check: with a behaviour change, think first of pain, hunger, thirst or toilet, and see their doctor if it does not pass.']}};
function informeHTML(perfil,opts){
 opts=opts||{};perfil=perfil||{};
 const ctx=opts.ctx,T=ctx.T,esc=ctx.esc,SENTIDOS=ctx.SENTIDOS;
 const sentidos=perfil.sentidos||{},ayuda=perfil.ayudaSentidos||{};
 const marcaTxt=v=>({'bien':T('Bien','Fine'),'me-abruma':T('Me abruma','It overwhelms me'),
  'busco-mas':T('Busco más','I seek more')}[v]||T('Sin marcar','Not marked'));
 const claves=Object.keys(SENTIDOS);
 const lista=v=>claves.filter(k=>sentidos[k]===v).map(k=>T(SENTIDOS[k].t[0],SENTIDOS[k].t[1]));
 const fecha=new Date().toLocaleDateString(ctx.lang==='en'?'en-GB':'es-ES',
  {day:'numeric',month:'long',year:'numeric'});
 const acciones=[];
 claves.forEach(k=>{const v=sentidos[k];
  if(v==='me-abruma'||v==='busco-mas')acciones.push(T(SENTIDOS[k].t[0],SENTIDOS[k].t[1])+': '
   +T(SUGERENCIAS[k][v==='me-abruma'?'abruma':'busco'][0],SUGERENCIAS[k][v==='me-abruma'?'abruma':'busco'][1]));});
 const ayudasDe=k=>(ayuda[k]||[]).map(id=>{
  const o=(SENTIDOS[k].ayuda||[]).find(a=>a[0]===id);
  return o?T(o[1],o[2]):id;}).join(', ');
 const filas=claves.map(k=>{const sd=SENTIDOS[k],v=sentidos[k]||'',sg=SUGERENCIAS[k];
  const queHacer=v==='me-abruma'?T(sg.abruma[0],sg.abruma[1])
   :v==='busco-mas'?T(sg.busco[0],sg.busco[1])
   :v==='bien'?T(sg.bien[0],sg.bien[1])
   :T('Sin marcar todavía: obsérvalo unos días y pregúntale con pictogramas. Marcarlo ayuda a quien le acompaña.','Not marked yet: observe for a few days and ask with pictures. Marking it helps whoever supports them.');
  return `<tr><td><b>${esc(T(sd.t[0],sd.t[1]))}</b><br>${esc(T(sg.afecta[0],sg.afecta[1]))}</td>`
   +`<td>${esc(marcaTxt(v))}${ayudasDe(k)?'<br>'+esc(T('Ayuda marcada: ','Marked help: ')+ayudasDe(k)):''}</td>`
   +`<td>${esc(queHacer)}<br><i>${esc(T('Señal: ','Sign: ')+T(sg.senal[0],sg.senal[1]))}</i></td></tr>`;}).join('');
 return `<div class="esp-inf">∞</div><h1>${T('Mi perfil sensorial','My sensory profile')}</h1>`
  +`<p class="centro">${opts.nombre?esc(opts.nombre)+' · ':''}${fecha}</p>`
  +`<p>${T('Esto fue lo que marcaste en OKAPIZO, con sugerencias de qué hacer según cada marca. Es una guía para quien acompaña, no un diagnóstico: OKAPIZO acompaña y no sustituye a los profesionales. Si algo preocupa, llévalo a tu médico, a terapia ocupacional o a logopedia.','This is what you marked in OKAPIZO, with suggestions for what to do for each mark. It is a guide for whoever supports them, not a diagnosis: OKAPIZO supports you and does not replace professionals. If something worries you, take it to your doctor, occupational therapy or speech therapy.')}</p>`
  +`<h2>${T('Resumen','Summary')}</h2><table>`
  +`<tr><th>${T('Qué me abruma','What overwhelms me')}</th><td>${esc(lista('me-abruma').join(', ')||T('Nada marcado','Nothing marked'))}</td></tr>`
  +`<tr><th>${T('Qué busco','What I seek')}</th><td>${esc(lista('busco-mas').join(', ')||T('Nada marcado','Nothing marked'))}</td></tr>`
  +`<tr><th>${T('Qué está bien','What is fine')}</th><td>${esc(lista('bien').join(', ')||T('Nada marcado','Nothing marked'))}</td></tr></table>`
  +`<h2>${T('Qué hacer esta semana','What to do this week')}</h2>`
  +(acciones.length?`<ul>${acciones.slice(0,4).map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`
    :`<p>${T('Todavía no hay marcas de «me abruma» ni de «busco más». Marca los ocho sentidos en Mi perfil sensorial y este informe te dará las sugerencias.','There are no “it overwhelms me” or “I seek more” marks yet. Mark the eight senses in My sensory profile and this report will give you the suggestions.')}</p>`)
  +`<h2>${T('Los ocho sentidos, uno a uno','The eight senses, one by one')}</h2>`
  +`<table><tr><th>${T('Sentido y qué afecta','Sense and what it affects')}</th><th>${T('Esto marcaste','You marked')}</th><th>${T('Qué hacer','What to do')}</th></tr>${filas}</table>`
  +`<p class="esp-firma">∞ OKAPIZO · okapizo.com<br>${T('Cada corazón tiene su voz. OKAPIZO te ayuda a escucharla.','Every heart has its voice. OKAPIZO helps you hear it.')}</p>`;}
function imprimir(perfil,opts){
 let n=document.getElementById('esp-informe');
 if(!n){n=document.createElement('section');n.id='esp-informe';document.body.appendChild(n);}
 n.innerHTML=informeHTML(perfil,opts);window.print();}
window.OKEspecialistas={ESP,ORDEN,CLIPS,hubEncasa,hubEspecialistas,bibTerapias,
 mirate,pantallaEsp,texto,clipEscuchar,clipParaque,guionParaque,guionGuia,
 guionCasa,informeHTML,imprimir,
 guiones:{encasaGuia:GUIA_ENCASA,encasaParaque:PARAQUE_ENCASA,
  especialistasGuia:GUIA_ESPECIALISTAS,especialistasParaque:PARAQUE_ESPECIALISTAS}};
})();
