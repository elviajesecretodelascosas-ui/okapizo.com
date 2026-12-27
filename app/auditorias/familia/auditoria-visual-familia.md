# OKAPIZO · Auditoría visual élite — Familia / Padres / legal / bienvenida

**Estado:** soluciones preparadas por Cuqui, listas para que Chus suba/integre. **Sin publicar.** Nada se cierra sin versión nueva >v350, evidencia y ojo/oído de Mariangel en móvil real, una corrección cada vez.

**Conteo:** 48 problemas visuales/de alcance enumerados. Verificados v350: 43. Con matiz/a reverificar: 5 (interior Padres/Familia/Conecta no abierto por PIN en v350; no se inventan hallazgos). Sin adivinar PIN.

## Criterios élite aplicados (orden Mariangel 2026-12-27 19:22–19:36 CET)
- Sin imágenes entrepuestas ni repetidas; logo okapi único, sin logos viejos, residuos ni páginas viejas entrepuestas; página limpia al entrar.
- Cada pictograma/imagen corresponde a su significado (Calma no lleva imagen de otra cosa); imágenes ayudan según necesidad de cada persona.
- Letras en armonía, sin ruido visual; al abrir limpio y al hacer clic aparece la información completa; misma tipografía (Inter) en todo.
- Avatares del borrador aceptado: padres bonitos, familia armoniosa; nada palitos/diminutos/infantilizados.
- Familia no mezclada con niños ni Conecta 18+ sin señalizar; legal legible y equivalente ES/EN; misión lectura fácil y por qué un okapi.
- En inglés todo suena en inglés nativo mujer/hombre ya seleccionadas, excepto audiolibros EN aún no subidos; nada robótico, nada suena solo, Escuchar siempre visible con Parar, sin solapes ni cola.

## Tokens visuales listos para integrar (Chus)
```css
:root{--crema:#fdf6e0;--crema2:#fdf1d3;--tarjeta:#fff8e7;--azul:#1d4e79;--azul-prof:#173f6e;--azul-suave:#dceefb;--dorado:#d9a441;--dorado-suave:#f7c948;--linea:#f0dfba;--texto2:#4a6a94;--calma-fondo:#DCEFEA;--calma:#256B66;--radio:22px}
body{font-family:Inter,system-ui,sans-serif;background:linear-gradient(var(--crema),var(--crema2));color:var(--azul-prof)}
.ok-page{max-width:560px;margin:0 auto;padding:16px 16px 28px}
.ok-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media(max-width:359px){.ok-grid{grid-template-columns:1fr}}
@media(min-width:700px){.ok-page{max-width:720px}.ok-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ok-btn{min-height:48px;border-radius:22px;background:var(--tarjeta);color:var(--azul-prof);border:1px solid var(--linea);box-shadow:0 4px 14px rgba(217,164,65,.18)}
.ok-btn:focus-visible{outline:3px solid var(--dorado);outline-offset:2px}
.ok-logo{object-fit:contain;display:block;margin:0 auto} /* exactamente 1 por pantalla */
```
Contraste: texto ≥4.5:1, dibujo/borde ≥3:1, zona tocable ≥48px, etiqueta siempre visible debajo de avatar/pictograma, nunca significado solo por color.

## Orden de integración para Chus
1. F01–F10 arquitectura/logo/residuos. 2. F14–F15 bienvenida sin flotantes. 3. F27–F33 PIN/consentimiento/legal. 4. F35–F37 SOS/persona confianza/Conecta. 5. F11–F13/F20–F26 botones/tipografía/avatares/pictogramas. 6. F16–F19/F38–F46 información/misión/audiolibros/vida diaria/idioma. 7. F47–F48 reverificación interior con Mariangel. Una corrección cada vez, versión+evidencia, aviso a Mariangel para supervisar enseguida.

## Problemas enumerados con solución lista

### F01 [P0] Arquitectura — Capas apiladas bienvenida/Familia/Niños se tapan; páginas viejas entrepuestas al entrar
- **Estado:** Verificado v350
- **Solución lista para integrar:** Montar solo la ruta activa; desmontar las demás del DOM (no display:none tocable); una pantalla activa; modal solo real con fondo bloqueado y cierre visible
- **Entregable Chus:** Ruta única Familia/Padres sin capas ocultas
- **Evidencia exigida:** Versión >v350 + vídeo entrada fría y cambio de espacio 360px
- **Supervisión Mariangel (móvil real):** Abrir app y cambiar espacio: nunca otra pantalla encima/debajo
- **Criterio de cierre:** 1 pantalla activa siempre
- **Fuente:** Plan ítem 1; Lote A1

### F02 [P0] Familia — Familia oculta/tapada bajo capa actualizada/Niños; no se alcanza de forma limpia
- **Estado:** Verificado v350/v346
- **Solución lista para integrar:** Familia como ruta propia en selector con avatar familia borrador, etiqueta Familia/Family y acceso en ≤2 toques; Volver regresa a Familia
- **Entregable Chus:** Entrada Familia directa ES/EN
- **Evidencia exigida:** Captura selector+Familia antes/después
- **Supervisión Mariangel (móvil real):** Entrar a Familia desde selector y volver
- **Criterio de cierre:** Familia visible y alcanzable sin capa encima
- **Fuente:** Paneo v350; auditoría v346

### F03 [P1] Familia — Familia mezcla niño, Conecta 18+ y SOS sin señalizar edad/rol
- **Estado:** Verificado v350
- **Solución lista para integrar:** Mapa Familia solo familiar: Mi familia, Rutinas, Recetas, Sensorial, Colección/audiolibros familia y enlaces claros a espacios; Conecta tarjeta 18+ separada; SOS único secundario
- **Entregable Chus:** Mapa Familia sin herramientas infantiles directas
- **Evidencia exigida:** Capturas home Familia ES/EN
- **Supervisión Mariangel (móvil real):** Recorrer cada tarjeta/enlace Familia
- **Criterio de cierre:** Nada infantil directo; 18+ señalizado
- **Fuente:** Plan ítem 6; Lote A

### F04 [P1] Alcance — Entrada directa sin selector ni cambiar espacio/idioma
- **Estado:** Verificado v350
- **Solución lista para integrar:** Botón visible Cambiar espacio / Change space y ES|EN en cada inicio Familia/Padres; cambio ≤2 toques conservando perfil/ruta
- **Entregable Chus:** Selector accesible sin reiniciar
- **Evidencia exigida:** Vídeo cambio espacio/idioma
- **Supervisión Mariangel (móvil real):** Cambiar y volver desde Familia
- **Criterio de cierre:** Retorno al mismo sitio, sin perder datos
- **Fuente:** Plan ítem 2

### F05 [P1] Padres/Ajustes — Sin ajustes/idioma propios; todo pasa por Padres PIN
- **Estado:** Verificado v350
- **Solución lista para integrar:** Ajustes locales por espacio (idioma, voz mujer/hombre, tamaño texto); Padres PIN solo para configurar perfiles/fotos/persona confianza; Adultos sin PIN padres
- **Entregable Chus:** Ajustes Familia/Padres persistentes separados
- **Evidencia exigida:** Capturas ajustes ES/EN
- **Supervisión Mariangel (móvil real):** Cambiar idioma/voz sin invadir otro espacio
- **Criterio de cierre:** Cada espacio se configura sin mezcla
- **Fuente:** Plan ítem 7

### F06 [P0] Logo — Logo duplicado grande+pequeño en la misma pantalla
- **Estado:** Verificado v350
- **Solución lista para integrar:** Un solo logo v304 emblema+wordmark como bloque único en cabecera centrada crema, object-fit:contain, sin texto OKAPIZO duplicado junto al wordmark
- **Entregable Chus:** Componente OkapiLogo único
- **Evidencia exigida:** Conteo logos sin scroll por pantalla 360px
- **Supervisión Mariangel (móvil real):** Contar logos en bienvenida/selector/Familia/Padres/legal
- **Criterio de cierre:** Exactamente 1 logo completo por pantalla
- **Fuente:** Plan ítem 8; logo-calma-pictogramas

### F07 [P1] Logo — Tercer logo en tarjetas audiolibros/juegos; portada = logo
- **Estado:** Verificado v350
- **Solución lista para integrar:** Portada propia de libro/juego sin repetir logo corporativo; cabecera conserva el único logo; logo de juego solo en su tarjeta
- **Entregable Chus:** Portadas reales Familia libros 5/6/4 y juegos padres
- **Evidencia exigida:** Capturas tarjetas antes/después
- **Supervisión Mariangel (móvil real):** Ver tarjetas Familia sin scroll
- **Criterio de cierre:** Ninguna tarjeta repite el corporativo
- **Fuente:** Plan ítems 8/42

### F08 [P1] Logo — Franja de logo recortada/deformada
- **Estado:** Verificado v350
- **Solución lista para integrar:** Tamaño fijo responsive, contain, márgenes amplios, nunca tapado por selector idioma ni insignia versión; versión discreta en pie de Ajustes
- **Entregable Chus:** Cabecera con safe-area y logo íntegro
- **Evidencia exigida:** Captura 360px y escritorio
- **Supervisión Mariangel (móvil real):** Logo completo sin recorte en móvil estrecho
- **Criterio de cierre:** Logo íntegro y legible
- **Fuente:** Plan ítem 8; Lote A2

### F09 [P1] Legal/Logo — Logos que no cargan en legal
- **Estado:** Verificado v350
- **Solución lista para integrar:** Un logo local empaquetado (sin dependencia red) alt=OKAPIZO; si falla imagen, wordmark texto Inter mismo tamaño; QA enlaces imagen legal ES/EN
- **Entregable Chus:** Legal con logo local + fallback texto
- **Evidencia exigida:** Capturas legal ES/EN con red lenta/offline
- **Supervisión Mariangel (móvil real):** Abrir términos/privacidad ES y EN
- **Criterio de cierre:** Nunca hueco ni icono roto
- **Fuente:** Paneo v350 parte 3; Lote D

### F10 [P1] Residuos — Residuos visuales/páginas anteriores; logos viejos a inventariar y eliminar
- **Estado:** Residuos verificados v350; logo viejo concreto a reverificar
- **Solución lista para integrar:** Inventario de assets: solo v304 vigente; borrar del bundle/DOM logos viejos, mascotas anteriores, rutas /app/juegos/ viejas y capas ocultas; caché versionada >v350 invalida anterior
- **Entregable Chus:** Lista assets eliminados + bundle limpio
- **Evidencia exigida:** Diff assets + vídeo entrada tras actualizar sin ver versión antigua
- **Supervisión Mariangel (móvil real):** Actualizar y entrar: página limpia, sin resto viejo
- **Criterio de cierre:** Cero logos viejos/residuos visibles
- **Fuente:** Orden Mariangel 19:34; Plan ítem 1/8

### F11 [P2] Botones — Botones degradados ruidosos, no minimalistas
- **Estado:** Verificado v350
- **Solución lista para integrar:** Botones planos crema #fff8e7 / azul #1d4e79 / dorado #d9a441, radio 22px, sombra dorada suave, ≥48px tacto, foco dorado visible, sin degradado ni emoji como icono principal
- **Entregable Chus:** Tokens botón primario/secundario/SOS/Escuchar
- **Evidencia exigida:** Capturas home Familia/Padres/legal
- **Supervisión Mariangel (móvil real):** Botones elegantes sin ruido a 360px
- **Criterio de cierre:** Armonía crema/azul/dorado en todo
- **Fuente:** Plan ítem 13; botones-tipografia

### F12 [P1] Tipografía — Tipografía no unificada; letras sin armonía, tamaños mezclados
- **Estado:** Verificado v350
- **Solución lista para integrar:** Inter única familia en todo (títulos, botones, legal, tarjetas); escala fija título/objetivo/etiqueta/legal; contraste texto ≥4.5:1; sin mayúsculas gritadas ni texto dentro de dibujos
- **Entregable Chus:** Guía tipográfica Inter aplicada ES/EN
- **Evidencia exigida:** Capturas ES/EN misma pantalla
- **Supervisión Mariangel (móvil real):** Leer Familia/legal: misma letra, orden y respiro
- **Criterio de cierre:** Una tipografía, jerarquía clara
- **Fuente:** Orden Mariangel 19:33; botones-tipografia

### F13 [P2] Layout — Vacío visual, columna estrecha, huecos y scroll confuso
- **Estado:** Verificado v350
- **Solución lista para integrar:** Página max-width 560px móvil/720px escritorio, rejilla 2 col (1 col <360px, 3 col ≥700px), gap 12-16px, una barra scroll, sin scroll horizontal ni media fila vacía grande
- **Entregable Chus:** Rejilla responsive Familia/Padres
- **Evidencia exigida:** Capturas 360px y escritorio antes/después
- **Supervisión Mariangel (móvil real):** Recorrer Familia sin vacíos ni doble scroll
- **Criterio de cierre:** Sin huecos enormes; título+objetivo+Escuchar sin scroll
- **Fuente:** Plan ítem 13; Lote A2

### F14 [P0] Bienvenida — Flotantes tapan botones/textos; sello v350 tapa contenido
- **Estado:** Verificado v350
- **Solución lista para integrar:** Sin flotantes sobre formularios/botones; SOS no tapa acciones; versión discreta en pie Ajustes; safe-area inferior para barra acciones
- **Entregable Chus:** Flujo sin overlays salvo modal real
- **Evidencia exigida:** Vídeo bienvenida→legal→selector
- **Supervisión Mariangel (móvil real):** Nada tapa Aceptar/Volver/Escuchar
- **Criterio de cierre:** Todos los botones tocables y visibles
- **Fuente:** Plan ítem 53

### F15 [P0] Bienvenida — Bienvenida tardía y repetida; aparece encima de lo ya abierto
- **Estado:** Verificado v350
- **Solución lista para integrar:** Bienvenida solo primer arranque, antes de legal/selector; nunca reaparece en uso diario ni al tocar Persona confianza/Conecta; flujo lineal Bienvenida→Legal→Selector con Volver real
- **Entregable Chus:** Onboarding lineal único
- **Evidencia exigida:** Vídeo instalación/apertura limpia y segunda apertura
- **Supervisión Mariangel (móvil real):** Primera vez sí; segunda vez entra directo
- **Criterio de cierre:** Sin bienvenida tardía ni repetida
- **Fuente:** Plan ítem 53; Lote D

### F16 [P1] Información — Información larga de golpe/ruido; no se cumple limpio al abrir y detalle al clic
- **Estado:** Verificado v350 (misión/bienvenida largas)
- **Solución lista para integrar:** Cada tarjeta: frase visible compacta + Escuchar siempre visible; detalle completo desplegable al clic/toque (objetivo, función, qué hará) y recogible; texto desplegado = texto de Escuchar
- **Entregable Chus:** Patrón tarjeta compacta+detalle ES/EN
- **Evidencia exigida:** Capturas cerrado/abierto cada sección Familia
- **Supervisión Mariangel (móvil real):** Abrir limpio; tocar y aparece información completa
- **Criterio de cierre:** Sin ruido al abrir; detalle a un toque
- **Fuente:** Orden Mariangel 19:33; orientacion-por-funcion

### F17 [P2] Misión — Misión larga sin lectura fácil
- **Estado:** Verificado v350
- **Solución lista para integrar:** Lectura fácil ES: «Cada corazón tiene su voz. OKAPIZO te ayuda a escucharla. Aquí cada persona encuentra su espacio según su edad, sin mezclar nada.» EN equivalente; pictogramas + Escuchar/Parar
- **Entregable Chus:** Bloque misión fácil ES/EN
- **Evidencia exigida:** Captura+audio ES/EN mujer/hombre
- **Supervisión Mariangel (móvil real):** Leer/escuchar misión en Familia
- **Criterio de cierre:** Se entiende en una pasada
- **Fuente:** Plan ítem 54; Lote D

### F18 [P2] Misión/Okapi — No se explica por qué un okapi en app/libros/página
- **Estado:** Verificado v350
- **Solución lista para integrar:** Bloque único donde corresponda ES: «Nuestro símbolo es el okapi: un animal real, único y diferente. Ser diferente no es ser menos. Cada persona autista es única y valiosa, como el okapi.» EN equivalente nativo; no repetir en cada pantalla
- **Entregable Chus:** Bloque okapi ES/EN con pictograma okapi real
- **Evidencia exigida:** Captura+audio ES/EN
- **Supervisión Mariangel (móvil real):** Ver/escuchar por qué okapi una vez, claro
- **Criterio de cierre:** Mensaje presente sin saturar
- **Fuente:** Plan ítem 54; Lote D

### F19 [P2] Misión — Misión repetida inline/duplicada en pantallas
- **Estado:** Verificado v350/v346
- **Solución lista para integrar:** Misión completa solo en bienvenida/Acerca de; en homes solo lema corto «Cada corazón tiene su voz. OKAPIZO te ayuda a escucharla.» sin bloque repetido
- **Entregable Chus:** Lema corto en home; misión en un sitio
- **Evidencia exigida:** Capturas homes Familia/Padres
- **Supervisión Mariangel (móvil real):** Home limpio sin misión larga repetida
- **Criterio de cierre:** Sin duplicación visual
- **Fuente:** Auditoría v346/v350

### F20 [P2] Avatares — Avatares diminutos, solapados, desarmónicos
- **Estado:** Verificado v350
- **Solución lista para integrar:** Avatares borrador aprobado: misma paleta crema/azul/dorado, mismo trazo/caja/altura ojos, medio cuerpo grandes tocables ≥48px, cara visible, etiqueta debajo fuera del círculo
- **Entregable Chus:** Set avatares Familia/Padres armonioso
- **Evidencia exigida:** Captura selector+Familia 360px
- **Supervisión Mariangel (móvil real):** Avatares bonitos, sin solape, se lee rol/edad
- **Criterio de cierre:** Armonía entre espacios sin cambiar de mundo
- **Fuente:** Plan ítem 12; logos-avatares

### F21 [P1] Avatares Padres — Mamá/Papá juveniles y etiqueta tapada por círculo/foto
- **Estado:** Verificado v350
- **Solución lista para integrar:** Madre/padre adultos bonitos del borrador (no adolescentes), foto/avatar arriba y nombre/etiqueta debajo sin tapar; voz al tocar «Mamá/Papá» ES/EN; foto real solo subida con PIN Padres, sin reconocimiento facial
- **Entregable Chus:** Tarjetas Mamá/Papá corregidas
- **Evidencia exigida:** Captura 360px ES/EN + audio
- **Supervisión Mariangel (móvil real):** Mamá/Papá adultos, nombre visible y suena
- **Criterio de cierre:** Etiqueta nunca tapada
- **Fuente:** Plan ítem 12; Lote B

### F22 [P2] Avatares Familia — Avatar familia stock genérico / foto tapando nombre
- **Estado:** Verificado v350 (riesgo visto en inventario)
- **Solución lista para integrar:** Familia: madre+padre+hijo/a en armonía borrador o miembros reales si Padres sube foto con PIN; si no, avatar neutro por rol; etiqueta debajo
- **Entregable Chus:** Avatar familia borrador + Mi familia foto segura
- **Evidencia exigida:** Captura Familia/Mi familia
- **Supervisión Mariangel (móvil real):** Familia bonita, nombres visibles
- **Criterio de cierre:** Sin stock genérico tapando
- **Fuente:** logos-avatares-pictogramas

### F23 [P1] Pictogramas Familia — Pictogramas Familia/Mi familia sin audio
- **Estado:** Verificado (pedido 17:06; paneo v350)
- **Solución lista para integrar:** Tocar pictograma dice etiqueta exacta ES/EN mujer/hombre natural, Escuchar pasa a Parar, sin solape/cola; incluye «Mi familia/My family», «Tengo frío/I feel cold», «Tengo calor/I feel hot»
- **Entregable Chus:** Audio por pictograma Familia
- **Evidencia exigida:** Matriz oído pictograma×ES/EN×voz
- **Supervisión Mariangel (móvil real):** Tocar Mi familia/frío/calor en ES y EN
- **Criterio de cierre:** Cada pictograma habla en idioma/voz elegidos
- **Fuente:** Lote B/D; cinco-tareas 03

### F24 [P1] Pictogramas — Pictograma ≠ significado: Calma luna = Noche/dormir; ambiguos
- **Estado:** Verificado v350
- **Solución lista para integrar:** Calma hoja/ondas verde agua #DCEFEA/#256B66 dorado #D9A441 sin luna (SVG referencia calma.svg); cada pictograma un objeto/acción, adivinable sin leer, mismo dibujo mismo significado en todos los espacios
- **Entregable Chus:** Set pictogramas significado único Familia/Padres
- **Evidencia exigida:** Captura Calma junto a Noche; prueba sin etiqueta
- **Supervisión Mariangel (móvil real):** Calma se reconoce sin leer y no es dormir
- **Criterio de cierre:** Icono = significado siempre
- **Fuente:** Plan ítems 9/26; logo-calma

### F25 [P1] Pictogramas Padres — Icono pictogramas pequeño/genérico igual por edad; no protagonista
- **Estado:** Verificado v350
- **Solución lista para integrar:** Tarjeta Pictogramas principal ancha/alta en home Familia/Padres con logo pictogramas-padres.svg (bocadillo azul rejilla 2×2 corazón/gota/mano/casa, arcos voz dorados), variante familiar digna
- **Entregable Chus:** Tarjeta protagonista pictogramas Padres/Familia
- **Evidencia exigida:** Captura home antes/después
- **Supervisión Mariangel (móvil real):** Pictogramas se ve primero y bonito para padres
- **Criterio de cierre:** Herramienta principal visible
- **Fuente:** Plan ítem 10; logo-calma SVG

### F26 [P2] Iconos — Iconos mezclados emoji/línea; Food con diana; estilos distintos
- **Estado:** Verificado v350
- **Solución lista para integrar:** Sistema único iconos literales mismo trazo/tamaño/color; comida = plato/comida reconocible, nunca diana; emoji fuera de iconos principales; contraste dibujo ≥3:1
- **Entregable Chus:** Guía iconos + reemplazos Familia
- **Evidencia exigida:** Capturas rutinas/recetas/sensorial
- **Supervisión Mariangel (móvil real):** Ningún icono ambiguo ni mezclado
- **Criterio de cierre:** Un solo lenguaje visual
- **Fuente:** Plan ítem 11; Lote A2

### F27 [P1] Padres PIN — PIN sin crear primera vez
- **Estado:** Verificado v350
- **Solución lista para integrar:** Primera vez ES «Crea tu PIN de padres (4 dígitos)»+«Repite tu PIN»+«Guardar PIN»; EN “Create your parents' PIN (4 digits)”/“Repeat your PIN”/“Save PIN”; alta separada del uso diario
- **Entregable Chus:** Flujo crear PIN ES/EN
- **Evidencia exigida:** Vídeo crear PIN ficticio y entrar
- **Supervisión Mariangel (móvil real):** Crear, salir y entrar con PIN propio
- **Criterio de cierre:** Padres protegido sin bloquear familia
- **Fuente:** Plan ítem 50; Lote D

### F28 [P1] Padres PIN — PIN sin olvidar/recuperar
- **Estado:** Verificado v350
- **Solución lista para integrar:** «Olvidé mi PIN / I forgot my PIN» → verificación de adulto → crear PIN nuevo; nunca mostrar ni adivinar PIN
- **Entregable Chus:** Flujo recuperación segura
- **Evidencia exigida:** Vídeo recuperación con cuenta prueba
- **Supervisión Mariangel (móvil real):** Probar Olvidé mi PIN sin perder perfiles
- **Criterio de cierre:** Recuperación posible y segura
- **Fuente:** Plan ítem 50; Lote D

### F29 [P1] Padres PIN — Campos PIN visibles en claro
- **Estado:** Verificado v350
- **Solución lista para integrar:** Campos type=password inputmode=numeric, mostrar/ocultar, idioma activo, sin tecla vacía sin etiqueta
- **Entregable Chus:** Campos PIN ocultos numéricos
- **Evidencia exigida:** Captura PIN ES/EN
- **Supervisión Mariangel (móvil real):** PIN no se ve al teclear
- **Criterio de cierre:** Privacidad visual del PIN
- **Fuente:** Plan ítem 50; Lote D

### F30 [P1] Padres PIN — Candado sin etiqueta; primera pulsación Padres confusa
- **Estado:** Verificado v350/v339
- **Solución lista para integrar:** Etiqueta visible «Padres / Parents» con candado (nunca solo candado); un toque abre PIN; «← Volver / ← Back» con texto
- **Entregable Chus:** Entrada Padres etiquetada
- **Evidencia exigida:** Captura selector Padres ES/EN
- **Supervisión Mariangel (móvil real):** Padres se entiende y abre PIN a la primera
- **Criterio de cierre:** Sin adivinar qué es el candado
- **Fuente:** Plan ítem 50

### F31 [P1] Consentimiento — Consentimiento con casillas ya premarcadas
- **Estado:** Verificado v350
- **Solución lista para integrar:** Casillas desmarcadas por defecto; «Aceptar/Accept» desactivado hasta marcar obligatorias; texto ES/EN «Antes de empezar, lee y acepta las condiciones. Puedes escucharlas tocando Escuchar.» / equivalente EN
- **Entregable Chus:** Consentimiento válido ES/EN
- **Evidencia exigida:** Vídeo aceptación desde cero
- **Supervisión Mariangel (móvil real):** Nada aceptado sin tocarlo conscientemente
- **Criterio de cierre:** Consentimiento consciente
- **Fuente:** Plan ítem 51; Lote D

### F32 [P2] Legal — Legal v344 frente a app v350: versión desincronizada
- **Estado:** Verificado v350
- **Solución lista para integrar:** Una sola fuente versión/fecha: legal sincronizado con versión app >v350, misma fecha ES/EN visible discreta al pie legal
- **Entregable Chus:** Legal versionado único
- **Evidencia exigida:** Capturas legal ES/EN con versión
- **Supervisión Mariangel (móvil real):** Versión legal = versión app
- **Criterio de cierre:** Sin legal viejo
- **Fuente:** Plan ítem 52; Lote D

### F33 [P2] Legal — Legal ES/EN no equivalentes (apartados distintos)
- **Estado:** Verificado v350
- **Solución lista para integrar:** Términos y privacidad misma estructura numerada ES y EN, mismos apartados, un idioma por pantalla con selector visible, sin flotantes sobre formulario
- **Entregable Chus:** Legal ES/EN espejo numerado
- **Evidencia exigida:** Tabla apartados ES vs EN + capturas
- **Supervisión Mariangel (móvil real):** Comparar apartados ES y EN uno a uno
- **Criterio de cierre:** Mismo contenido en ambos idiomas
- **Fuente:** Plan ítem 52; Lote D

### F34 [P2] Legal — Legal poco legible / alcance: letra, contraste y Escuchar no garantizados
- **Estado:** A reverificar detalle interior legal completo
- **Solución lista para integrar:** Inter, contraste ≥4.5:1, interlineado amplio, apartados numerados con título claro, Escuchar/Parar por apartado ES/EN nativo mujer/hombre, aviso «OKAPIZO acompaña y orienta; no sustituye a los servicios de emergencia ni a profesionales.»
- **Entregable Chus:** Legal lectura clara + audio por apartado
- **Evidencia exigida:** Captura 360px + audio muestra ES/EN
- **Supervisión Mariangel (móvil real):** Leer y escuchar un apartado sin zoom
- **Criterio de cierre:** Legal legible y escuchable
- **Fuente:** Criterio élite; Lote D

### F35 [P0] SOS Familia — SOS duplicado y lista emergencias repetida dos veces
- **Estado:** Verificado v350
- **Solución lista para integrar:** Un solo SOS y una lista por país; España 112 primero; frase ES «Si hay peligro, llama al 112. Si no es peligro, toca qué está pasando y te digo qué hacer.»; confirmación «¿Llamar ahora al 112?» Sí/Ahora no; sin tel: suelto
- **Entregable Chus:** SOS único Familia/Padres
- **Evidencia exigida:** Capturas SOS ES/EN sin llamar
- **Supervisión Mariangel (móvil real):** Una lista clara; ningún toque llama por accidente
- **Criterio de cierre:** SOS único y seguro
- **Fuente:** Plan ítem 45; Lote D

### F36 [P0] SOS/Confianza — Persona de confianza abre la bienvenida
- **Estado:** Verificado v350
- **Solución lista para integrar:** Abre tarjeta contacto configurada por Padres (foto/nombre) dentro del espacio; «Mi persona de confianza / My trusted person», secundaria frente a 112, con confirmación; nunca bienvenida ni pictogramas
- **Entregable Chus:** Tarjeta persona confianza
- **Evidencia exigida:** Vídeo tocar Persona confianza
- **Supervisión Mariangel (móvil real):** Abre la persona, nunca bienvenida
- **Criterio de cierre:** Enlace correcto
- **Fuente:** Plan ítem 46; Lote D

### F37 [P1] Conecta — Conecta abre bienvenida y re-pide datos; 18+ no claro
- **Estado:** Verificado v350
- **Solución lista para integrar:** Conecta directo solo 18+ Adultos/Familia-Padres, aviso «Conecta es solo para mayores de 18 años.»/“Conecta is only for people aged 18 and over.”; sin onboarding repetido ni re-pedir alta; invitar con confirmación
- **Entregable Chus:** Conecta directo 18+ señalizado
- **Evidencia exigida:** Vídeo entrar Conecta Familia
- **Supervisión Mariangel (móvil real):** Abre directo, sin bienvenida ni datos repetidos
- **Criterio de cierre:** Conecta correcto y por edad
- **Fuente:** Plan ítem 49; Lote D

### F38 [P1] Audiolibros Familia — Tarjetas sin edad/voz/botón, duración inconsistente, portada logo
- **Estado:** Verificado v350
- **Solución lista para integrar:** Familia/Padres libros 5 «La carta que nunca quise escribir», 6 «Dos sillas en la ventana» y 4 «La ciudad donde nadie sobra» familiar; tarjeta portada propia+título+edad+categoría+duración única+idioma+voz+botón Escuchar visible
- **Entregable Chus:** Catálogo Familia coherente
- **Evidencia exigida:** Capturas tarjeta vs reproductor
- **Supervisión Mariangel (móvil real):** Datos coinciden; se sabe para quién es
- **Criterio de cierre:** Tarjeta completa y honesta
- **Fuente:** Plan ítem 42; Lote D

### F39 [P0] Audiolibros EN — Inglés no subido pero abre reproductor español; Mujer/Hombre sin traducir
- **Estado:** Verificado v350
- **Solución lista para integrar:** EN sin audio aprobado: “English audiobook coming soon.” botón desactivado “Coming soon”, etiquetas “Woman/Man”; nunca reproductor ES disfrazado de EN; disponible solo con sí de oído grabación exacta
- **Entregable Chus:** Estado EN honesto por título
- **Evidencia exigida:** Capturas audiolibros EN Familia
- **Supervisión Mariangel (móvil real):** Ningún audio español en modo inglés
- **Criterio de cierre:** Inglés honesto
- **Fuente:** Plan ítem 43; Lote D

### F40 [P2] Recetas Familia — Recetas sin tiempo/alérgenos/supervisión visibles; alcance seguridad
- **Estado:** Verificado general v350; Familia 15 recetas suaves vistas
- **Solución lista para integrar:** Ficha receta: tiempo, dificultad, alérgenos, supervisión/seguridad, pasos numerados con pictograma y Escuchar/Parar ES/EN; detalle al clic, tarjeta limpia al abrir
- **Entregable Chus:** Fichas recetas Familia seguras
- **Evidencia exigida:** Capturas receta cerrada/abierta + audio
- **Supervisión Mariangel (móvil real):** Abrir receta: seguridad visible y pasos escuchables
- **Criterio de cierre:** Receta segura y entendible
- **Fuente:** Plan ítem 39; Lote C

### F41 [P2] Rutinas Familia — Rutinas prometen pasos y dan una frase
- **Estado:** Verificado v350
- **Solución lista para integrar:** Rutina guiada pasos numerados con pictograma, marcar hecho y progreso, por rol/edad sin mezcla; frase compacta + detalle al clic + Escuchar
- **Entregable Chus:** Rutinas Familia paso a paso
- **Evidencia exigida:** Vídeo abrir rutina y marcar pasos
- **Supervisión Mariangel (móvil real):** Rutina se sigue paso a paso
- **Criterio de cierre:** Lo prometido existe
- **Fuente:** Plan ítem 37; Lote C

### F42 [P2] Sensorial Familia — Sensorial promete texturas/compartir y solo hay interruptores
- **Estado:** Verificado v350
- **Solución lista para integrar:** Perfil sensorial real: qué calma, texturas, sonidos, guardar/compartir con PIN Padres y audio de práctica; campos visibles con etiqueta+icono literal
- **Entregable Chus:** Perfil sensorial completo
- **Evidencia exigida:** Vídeo completar/guardar/escuchar práctica
- **Supervisión Mariangel (móvil real):** Completar y escuchar práctica sensorial
- **Criterio de cierre:** Sensorial útil y guardable
- **Fuente:** Plan ítem 38; Lote C

### F43 [P1] Juegos Familia/Padres — Juegos repetidos/beneficio genérico/estrellas antes de jugar/toque sin respuesta (patrón v350)
- **Estado:** Patrón verificado v350; detalle juegos Padres a reverificar interior
- **Solución lista para integrar:** Cada juego padres (Dos sillas, La casa que nos calma, Tesoro familiar, Historias que nos unen): logo propio nombre dentro, explicación antes de jugar qué harás/función/objetivo ES/EN+Escuchar, toque→OKAPIZO valora/da solución/dice qué sigue, estrellas solo al completar, Volver vuelve
- **Entregable Chus:** Juegos Familia diferenciados e interactivos
- **Evidencia exigida:** Vídeo un juego completo + captura explicación
- **Supervisión Mariangel (móvil real):** Jugar uno: se entiende, responde y celebra al completar
- **Criterio de cierre:** Ningún toque en nada; sin repetidos
- **Fuente:** Plan ítems 32/33/34/35; Lote C

### F44 [P0] Audio visual — Escuchar nunca pasa a Parar; solapes/cola sin estado visual claro
- **Estado:** Verificado v350
- **Solución lista para integrar:** Botón alterna Escuchar/Parar con icono+texto idioma activo; tocar otro audio detiene anterior sin cola; navegar cancela; error muestra Reintentar, nunca Parar/Cargando eterno
- **Entregable Chus:** Control audio único visible
- **Evidencia exigida:** Vídeo Escuchar→Parar→otro altavoz
- **Supervisión Mariangel (móvil real):** Nada suena solo ni se solapa
- **Criterio de cierre:** Estado audio siempre claro
- **Fuente:** Plan ítem 19; Lote A3

### F45 [P0] Idioma visual — Inglés con español visible y español con inglés de fondo en Familia/legal
- **Estado:** Verificado v350
- **Solución lista para integrar:** Diccionario i18n único ES/EN (614 cadenas Lote A) aplicado a Familia/Padres/legal/SOS/Conecta; QA automática busca cadenas ES en modo EN y viceversa; un idioma por pantalla
- **Entregable Chus:** Cero textos sin traducir Familia/legal
- **Evidencia exigida:** Reporte QA + capturas ES/EN
- **Supervisión Mariangel (móvil real):** Recorrer EN y ES sin mezcla
- **Criterio de cierre:** Un idioma limpio por modo
- **Fuente:** Plan ítems 14/15; Lote A3

### F46 [P2] Textos — Espacios perdidos/palabras pegadas tipo Goal:to / ChooseInstall
- **Estado:** Verificado v350
- **Solución lista para integrar:** Plantillas corregidas letra a letra ES/EN misión/SOS/instalar/legal; revisión cadenas con espacios/puntuación antes de integrar
- **Entregable Chus:** Textos ES/EN corregidos
- **Evidencia exigida:** Capturas misión/SOS/legal ES/EN
- **Supervisión Mariangel (móvil real):** Sin palabras pegadas ni frases rotas
- **Criterio de cierre:** Letras en armonía
- **Fuente:** Plan ítem 17; Lote A3

### F47 [P1] Interior Padres — Interior Padres completo NO abierto en paneo v350 por PIN (sin adivinar)
- **Estado:** A REVERIFICAR — no inventar hallazgos
- **Solución lista para integrar:** Reverificar con PIN que Mariangel/Darwin faciliten en móvil real: perfiles, fotos Mi familia, persona confianza, sensorial, ajustes, logos/avatares/pictogramas/tipografía interior con mismos criterios F01-F46
- **Entregable Chus:** Checklist interior Padres firmado ojo Mariangel
- **Evidencia exigida:** Capturas interior >v350 ES/EN 360px
- **Supervisión Mariangel (móvil real):** Mariangel entra con su PIN y revisa interior
- **Criterio de cierre:** Interior verificado, no supuesto
- **Fuente:** Paneo v350 parte 3: interior no abierto

### F48 [P1] Interior Familia/Conecta — Familia completa y Conecta interior NO abiertos por PIN en v350
- **Estado:** A REVERIFICAR — no inventar hallazgos
- **Solución lista para integrar:** Reverificar Familia completa y Conecta 18+ interior: una capa, logo único, avatares borrador, pictograma=significado, clic información, Inter única, sin residuos
- **Entregable Chus:** Checklist Familia/Conecta interior
- **Evidencia exigida:** Capturas/vídeo interior ES/EN
- **Supervisión Mariangel (móvil real):** Recorrer Familia y Conecta ya integrados
- **Criterio de cierre:** Alcance real comprobado
- **Fuente:** Paneo v350 parte 3

## Lo que NO se afirma
- Interior Padres, Familia completa y Conecta no se abrieron en el paneo v350 por PIN; F47–F48 quedan a reverificar con Mariangel/Darwin, sin adivinar PIN ni inventar fallas interiores.
- Ninguna integración está confirmada: no consta versión >v350 ni evidencia nueva; todo sigue abierto hasta ojo/oído de Mariangel.
- Pictogramas de terceros: decisión Darwin/Mariangel pendiente (propios recomendado, Mulberry CC BY-SA 4.0 con atribución, ARASAAC CC BY-NC-SA sin uso comercial); no publicar terceros sin decisión/atribución.
