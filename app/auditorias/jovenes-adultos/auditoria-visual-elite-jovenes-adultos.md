# OKAPIZO · Auditoría visual élite Jóvenes/Adolescentes y Adultos — soluciones listas para Chus

**Sin publicar.** Base verificada paneo v350 Adolescentes/Adultos (38 fallas) + plan productivo 54 + lotes A–D + logo/Calma/pictogramas + logos/avatares + botones/tipografía + estudio juegos. Nada cerrado sin versión >v350, evidencia y ojo/oído Mariangel móvil real. Cuqui resuelve; Chus solo sube/integra una corrección por vez y avisa.

**Conteo: 37 Jóvenes + 37 Adultos = 74 problemas visuales/alcance**, separados, cada uno con solución lista, entregable, evidencia y supervisión.

## Reglas visuales que mandan
- Sin imágenes entrepuestas/repetidas; logo okapi único v304, sin logos viejos/residuos/páginas viejas; desmontar capas DOM.
- Pictograma = significado; Calma hoja+ondas verde agua, nunca luna/Noche.
- Armonía sin ruido: crema #fdf6e0, tarjeta #fff8e7, azul #1d4e79/#173f6e, dorado #d9a441, línea #f0dfba; Inter única; frase objetivo + explicación al clic + Escuchar siempre visible/Parar.
- Juegos funcionan, OKAPIZO responde cada toque, imágenes ayudan según necesidad/edad; avatares borrador jóvenes bonitos, adultos dignos no infantilizados; Jóvenes ≠ Adultos.
- Alcance: objetivos ≥48px, contraste AA, 360px y letra grande sin solapes.


## Jóvenes/Adolescentes 11–17

### J-01 [P0] Capas entrepuestas
- **Problema v350:** Al entrar a Jóvenes quedan capas de bienvenida/Familia/Niños tapando o asomando debajo; se ven páginas viejas entrepuestas.
- **Solución lista para integrar:** Renderizar solo Jóvenes activo; desmontar del DOM capas ajenas (no display:none); una ruta por espacio; transición sin duplicar.
- **Entregable:** Ruta única Jóvenes sin capas ocultas tocables
- **Evidencia:** Vídeo entrada fría + cambio espacio, versión >v350; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Abrir y cambiar espacio: nunca otra pantalla encima/debajo
- **Estado:** abierto

### J-02 [P0] Logo repetido/viejo
- **Problema v350:** Logo grande+pequeño, tercero en tarjetas/juegos/audiolibros y franja recortada; residuos de logos viejos.
- **Solución lista para integrar:** Un solo logo v304 emblema+wordmark, bloque único OkapiLogo, object-fit:contain, aire ≥16px; home 132–144px, internas 104–120px; tarjetas con icono propio, nunca logo corporativo; borrar assets viejos del bundle.
- **Entregable:** Cabecera única + inventario assets borrados
- **Evidencia:** Capturas home/internas/juegos/legal + lista assets eliminados; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Recorrer Jóvenes: exactamente un logo completo por pantalla
- **Estado:** abierto

### J-03 [P1] Sin cambiar espacio/idioma
- **Problema v350:** Entrada directa sin selector visible ni cambiar espacio/idioma en ≤2 toques.
- **Solución lista para integrar:** Cabecera fija: Cambiar espacio + ES/EN visibles sin tapar logo; restaurar ruta/perfil exactos.
- **Entregable:** Selector accesible Jóvenes
- **Evidencia:** Vídeo cambiar y volver ES/EN; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Cambiar a Adultos/Niños y volver en 2 toques
- **Estado:** abierto

### J-04 [P0] Perfil arrastrado
- **Problema v350:** Nombre/edad/avatar/voz de otro espacio contaminan Jóvenes; perfil fuera de rango visible.
- **Solución lista para integrar:** Perfiles independientes 11–17 filtrados por edad; nombre/avatar/idioma/voz por espacio; migración avisada si edad no encaja.
- **Entregable:** Perfiles Jóvenes separados
- **Evidencia:** Capturas perfiles ficticios 11/17/18; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Crear perfiles límite y entrar a cada uno
- **Estado:** abierto

### J-05 [P1] Avatar adolescente
- **Problema v350:** Avatar diminuto/palito/solapado, no corresponde al borrador aceptado de gente joven bonita.
- **Solución lista para integrar:** Avatar ilustrado grande 96–112px selector, adolescente reconocible, etiqueta fuera del círculo, sin solapes a 360px; mismo estilo borrador.
- **Entregable:** Set avatares Jóvenes
- **Evidencia:** Captura 360px selector/perfil; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Ver selector en móvil estrecho sin solapes
- **Estado:** abierto

### J-06 [P1] Mamá/Papá juveniles
- **Problema v350:** Figuras Mamá/Papá juveniles y etiquetas tapadas en pictogramas/familia.
- **Solución lista para integrar:** Ilustraciones adultas dignas para madre/padre, etiqueta debajo fuera de imagen, pictograma protagonista.
- **Entregable:** Pictogramas familia corregidos
- **Evidencia:** Captura Mamá/Papá ES/EN; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Tocar Mamá/Papá y leer etiqueta completa
- **Estado:** abierto

### J-07 [P1] Tipografía desarmónica
- **Problema v350:** Mezcla de tamaños/fuentes, letras pegadas Goal:to, ruido visual al leer.
- **Solución lista para integrar:** Inter única 400/600/700; nada esencial <16px; título/frase objetivo/explicación recogible/Escuchar siempre visible; corregir cadenas ES/EN.
- **Entregable:** Guía tipográfica aplicada
- **Evidencia:** Capturas ES/EN + QA cadenas; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Leer misión/SOS/juegos sin palabras pegadas
- **Estado:** abierto

### J-08 [P2] Botones ruidosos
- **Problema v350:** Botones degradados saturados, vacío enorme y columna estrecha.
- **Solución lista para integrar:** Botones crema #fff8e7/azul #1d4e79/dorado #d9a441, radio 22px, sombra suave, rejilla responsive, un scroll.
- **Entregable:** Sistema botones Jóvenes
- **Evidencia:** Capturas 360px y escritorio; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Revisar home: sin degradados ni vacíos
- **Estado:** abierto

### J-09 [P2] Iconos mezclados
- **Problema v350:** Emoji y línea mezclados; Food con diana; icono no dice significado.
- **Solución lista para integrar:** Sistema único iconos literales mismo trazo/tamaño/color; comida=plato/comida real, cada icono=significado.
- **Entregable:** Guía iconos + reemplazos
- **Evidencia:** Hoja contacto iconos Jóvenes; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Reconocer cada sección sin leer
- **Estado:** abierto

### J-10 [P1] Calma imagen errónea
- **Problema v350:** Calma luna pálida igual que Noche: imagen de otra cosa.
- **Solución lista para integrar:** Calma hoja+ondas verde agua #dcefea/#256b66 dorado suave, sin luna; Noche luna separada.
- **Entregable:** SVG Calma Jóvenes
- **Evidencia:** Captura Calma junto Noche; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Distinguir Calma/Noche sin leer
- **Estado:** abierto

### J-11 [P0] Calma inalcanzable
- **Problema v350:** Calma se abre debajo del inicio, parece que no pasa nada.
- **Solución lista para integrar:** Pantalla propia que sustituye home, scroll arriba, Volver claro, Escuchar/Parar visible.
- **Entregable:** Ruta Calma Jóvenes
- **Evidencia:** Vídeo tocar Calma y volver; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Tocar Calma: se ve al instante
- **Estado:** abierto

### J-12 [P2] Calma sin control visual
- **Problema v350:** Sin colores elegibles, temporizador ni estado de sonidos claro.
- **Solución lista para integrar:** Colores blanco/rosa/marrón/verde agua, respiración animada suave, temporizador, volumen seguro, estado sonando/parado.
- **Entregable:** Flujo Calma completo
- **Evidencia:** Vídeo elegir color/sonido/parar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Elegir color y parar sin ruido ansioso
- **Estado:** abierto

### J-13 [P1] Pictogramas no protagonistas
- **Problema v350:** Icono pictogramas pequeño/genérico igual por edad, escondido tras Mi voz.
- **Solución lista para integrar:** Tarjeta principal grande bocadillo azul rejilla 2×2 corazón/gota/mano/casa arcos dorados variante joven moderna; acceso directo 1 toque.
- **Entregable:** Logo pictogramas Jóvenes
- **Evidencia:** Captura home + toque directo; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Tocar Pictogramas: cuadrícula inmediata
- **Estado:** abierto

### J-14 [P1] Pictogramas ambiguos
- **Problema v350:** Solo 20, ambiguos, sin categorías/frase/favoritos; faltan frío/calor.
- **Solución lista para integrar:** Set joven escuela/amigos/cuerpo/emociones/autonomía, categorías, barra frase, favoritos, Tengo frío/calor, significado único.
- **Entregable:** Inventario pictogramas Jóvenes ES/EN
- **Evidencia:** Capturas categorías/frase; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Buscar agua/dolor/frío/calor y formar frase
- **Estado:** abierto

### J-15 [P2] Volver pictogramas
- **Problema v350:** Volver no sale de pictogramas.
- **Solución lista para integrar:** Volver regresa a Jóvenes siempre, prueba automática navegación.
- **Entregable:** Navegación corregida
- **Evidencia:** Vídeo entrar/salir; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Entrar y salir sin atrás navegador
- **Estado:** abierto

### J-16 [P2] Mi amigo cortado
- **Problema v350:** Diálogo cortado, sin avatar OKAPIZO, título/campo/Enviar no siempre visibles.
- **Solución lista para integrar:** Ventana dentro viewport, cabecera fija avatar okapi, campo y Enviar fijos, marcador corto.
- **Entregable:** Mi amigo Jóvenes completo
- **Evidencia:** Captura 360px escribiendo; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Escribir y enviar sin perder botones
- **Estado:** abierto

### J-17 [P0] Mi amigo genérico/idioma
- **Problema v350:** Respuestas genéricas iguales y a veces idioma equivocado; seguridad sin protocolo claro.
- **Solución lista para integrar:** Respuesta específica por idea con pictograma+acción, idioma activo forzado, daño→adulto confianza/SOS lectura fácil.
- **Entregable:** Tabla idea→respuesta Jóvenes
- **Evidencia:** Muestras ES/EN hambre/miedo/ruido/daño; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Tocar ideas y ver paso distinto
- **Estado:** abierto

### J-18 [P1] Explicación ruido/clic
- **Problema v350:** Texto largo inline tapa contenido; clic no despliega limpio; Escuchar no siempre visible ni pasa a Parar.
- **Solución lista para integrar:** Frase objetivo 1 línea + Ver explicación recogible al clic + Escuchar siempre visible que alterna Parar, sin cola/solapes.
- **Entregable:** Patrón área Jóvenes
- **Evidencia:** Vídeo desplegar/escuchar/parar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Abrir área limpia, clic información completa
- **Estado:** abierto

### J-19 [P0] Idioma mezclado
- **Problema v350:** Inglés con español visible y español con inglés de fondo.
- **Solución lista para integrar:** Diccionario i18n completo en-GB, QA automática cero cadenas ajenas, avisos/recompensas traducidos.
- **Entregable:** QA idioma Jóvenes
- **Evidencia:** Reporte QA + capturas EN/ES; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Recorrer EN sin español visible
- **Estado:** abierto

### J-20 [P0] Voz contradictoria
- **Problema v350:** Woman marcado pero suena Man en Mi amigo; etiquetas voz no coinciden.
- **Solución lista para integrar:** Fuente única voz mujer/hombre persistente Jóvenes, etiqueta en idioma activo, aplicada a todo audio.
- **Entregable:** Selector voz único
- **Evidencia:** Muestras mujer/hombre ES/EN; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Elegir voz y probar Mi amigo/pictogramas
- **Estado:** abierto

### J-21 [P0] Juegos formato viejo
- **Problema v350:** Juegos salen a /app/juegos/ viejo, imagen/avatar roto, residuos visuales.
- **Solución lista para integrar:** Juegos dentro app nueva misma cabecera/tipografía/colores, avatar okapi correcto, sin rutas viejas.
- **Entregable:** Juegos Jóvenes integrados
- **Evidencia:** Capturas 4 juegos Jóvenes; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Abrir cada juego sin salir a formato viejo
- **Estado:** abierto

### J-22 [P1] Juegos sin para qué
- **Problema v350:** Beneficio genérico idéntico; no se sabe para qué están ni qué hará el joven.
- **Solución lista para integrar:** Por juego: qué harás, para qué sirve, qué ganas, Escuchar específico ES/EN antes de Jugar.
- **Entregable:** Textos 4 juegos Jóvenes
- **Evidencia:** Capturas explicación previa; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Leer/escuchar antes de jugar
- **Estado:** abierto

### J-23 [P1] Juegos repetidos
- **Problema v350:** Ruta corazón/Misión autonomía/energía se repiten en mecánica/objetivo.
- **Solución lista para integrar:** Diferenciar: corazón=emociones, mundo=crear entorno, lógica=reto, autonomía=pasos vida diaria; imágenes según necesidad adolescente.
- **Entregable:** Matriz diferenciación Jóvenes
- **Evidencia:** Capturas objetivo/mecánica; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Comparar juegos: ninguno repite otro
- **Estado:** abierto

### J-24 [P2] Estrellas/toasts
- **Problema v350:** Estrellas Completed antes de jugar, suman por escuchar, toasts solapados tapan.
- **Solución lista para integrar:** Estrellas solo al completar, contador único, aviso no bloqueante sin tapar botones.
- **Entregable:** Sistema estrellas Jóvenes
- **Evidencia:** Vídeo abrir/escuchar/completar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Sin estrellas por abrir; sí al completar
- **Estado:** abierto

### J-25 [P1] Toque sin respuesta
- **Problema v350:** Tocar opción no da solución/valoración/qué sigue.
- **Solución lista para integrar:** OKAPIZO interactúa cada toque: valora, da solución, dice qué sigue, celebra con voz/texto.
- **Entregable:** Tabla toque→respuesta Jóvenes
- **Evidencia:** Vídeo tocar opción cada juego; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Ningún toque queda en nada
- **Estado:** abierto

### J-26 [P2] Niveles sin explicar
- **Problema v350:** Niveles 1–5 sin etiqueta ni progreso comprensible.
- **Solución lista para integrar:** Nivel 1 fácil→5 reto, progreso visible, sin presión/temporizador punitivo.
- **Entregable:** Reglas nivel Jóvenes
- **Evidencia:** Capturas niveles; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Subir nivel entendiendo cambio
- **Estado:** abierto

### J-27 [P1] Rutinas sin pasos
- **Problema v350:** Rutinas prometen pasos y dan una frase; mezcla school/work adulta.
- **Solución lista para integrar:** Pasos numerados pictograma escuela/amigos/mañana/noche, marcar hecho, progreso.
- **Entregable:** Rutinas Jóvenes completas
- **Evidencia:** Vídeo marcar pasos; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Abrir Mañana/Escuela y completar
- **Estado:** abierto

### J-28 [P2] Sensorial vacío
- **Problema v350:** Promete texturas/compartir y solo hay interruptores.
- **Solución lista para integrar:** Campos qué calma/texturas/sonidos, guardar/compartir, audio práctica, estado visible.
- **Entregable:** Perfil sensorial Jóvenes
- **Evidencia:** Captura guardar/compartir/escuchar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Completar y escuchar práctica
- **Estado:** abierto

### J-29 [P2] Recetas inseguras visualmente
- **Problema v350:** Sin tiempo/alérgenos/supervisión; imagen no ayuda a cocinar seguro.
- **Solución lista para integrar:** Ficha tiempo/dificultad/alérgenos/supervisión, pasos pictograma, snacks adolescentes seguros.
- **Entregable:** Recetas Jóvenes fichas
- **Evidencia:** Captura receta + audio pasos; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Abrir receta y ver seguridad
- **Estado:** abierto

### J-30 [P1] Audiolibro tarjeta
- **Problema v350:** Libro 2 tarjeta sin edad/voz/botón, portada logo, duración inconsistente.
- **Solución lista para integrar:** Tarjeta 11–17, portada real, duración única, idioma/voz, botón Escuchar visible.
- **Entregable:** Tarjeta libro 2
- **Evidencia:** Captura tarjeta vs reproductor; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Datos coinciden
- **Estado:** abierto

### J-31 [P0] Audiolibro no suena/EN falso
- **Problema v350:** Libro 2 ES 0:00 Loading mujer/hombre; EN abre reproductor español; sin capítulos/marcador/velocidad.
- **Solución lista para integrar:** Corregir fuente/MP3, estado real, EN coming soon sin reproductor ES, capítulos/marcador/velocidad/continuar.
- **Entregable:** Reproductor libro 2 funcional
- **Evidencia:** Muestra audio mujer/hombre + EN; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Escuchar, salir, continuar
- **Estado:** abierto

### J-32 [P0] SOS duplicado
- **Problema v350:** SOS duplicado, lista repetida, persona confianza abre bienvenida, sin consejo por problema.
- **Solución lista para integrar:** Un SOS, una lista país, persona confianza directa, consejo paso a paso pictogramas, confirmación antes llamar.
- **Entregable:** SOS Jóvenes único
- **Evidencia:** Capturas SOS sin llamar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Elegir ruido/miedo/dolor y ver consejo
- **Estado:** abierto

### J-33 [P1] Conecta bienvenida
- **Problema v350:** Conecta abre bienvenida y re-pide datos, mezcla edades.
- **Solución lista para integrar:** Conecta Jóvenes directo, sin onboarding repetido, señalización edad y seguridad.
- **Entregable:** Conecta Jóvenes directo
- **Evidencia:** Vídeo entrar Conecta; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Abre sin bienvenida/datos repetidos
- **Estado:** abierto

### J-34 [P2] Misión ruido
- **Problema v350:** Misión larga repetida inline sin lectura fácil ni por qué okapi.
- **Solución lista para integrar:** Misión página separada lectura fácil, Escuchar/Parar, okapi único diferente no es menos, home limpio.
- **Entregable:** Bloque misión/okapi Jóvenes
- **Evidencia:** Captura misión fácil; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Leer/escuchar y entender okapi
- **Estado:** abierto

### J-35 [P1] Ajustes por PIN padres
- **Problema v350:** Sin ajustes/idioma propios; todo pasa por Padres PIN.
- **Solución lista para integrar:** Ajustes/idioma/voz Jóvenes locales persistentes, PIN solo protección padres.
- **Entregable:** Ajustes Jóvenes
- **Evidencia:** Vídeo cambiar idioma/voz; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Cambiar sin entrar Padres
- **Estado:** abierto

### J-36 [P1] Alcance táctil/contraste
- **Problema v350:** Objetivos pequeños, dorado sobre crema bajo contraste, letra sistema rompe solapes.
- **Solución lista para integrar:** Objetivos ≥48px, contraste texto ≥4.5:1 icono ≥3:1, dorado no texto pequeño, prueba letra grande 360px.
- **Entregable:** Checklist alcance Jóvenes
- **Evidencia:** Capturas letra grande; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Usar con letra grande sin tapar
- **Estado:** abierto

### J-37 [P1] Imágenes no ayudan necesidad
- **Problema v350:** Imágenes infantiles/genéricas no ayudan escuela, amigos, autonomía adolescente.
- **Solución lista para integrar:** Imágenes literales adolescentes escuela/amistad/transporte/autocuidado, bonitas sin ruido.
- **Entregable:** Set imágenes Jóvenes
- **Evidencia:** Hoja contacto imágenes; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Reconocer necesidad sin adivinar
- **Estado:** abierto


## Adultos 18+

### A-01 [P0] Capas entrepuestas
- **Problema v350:** Adultos tapado por bienvenida/Familia/Niños/Jóvenes; páginas viejas entrepuestas.
- **Solución lista para integrar:** Solo Adultos activo, desmontar capas ajenas DOM, ruta única 18+, sin residuos.
- **Entregable:** Ruta única Adultos
- **Evidencia:** Vídeo entrada/cambio >v350; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Nunca otra pantalla encima/debajo
- **Estado:** abierto

### A-02 [P0] Logo repetido/viejo
- **Problema v350:** Logo duplicado, tercero tarjetas, franja recortada, logos viejos.
- **Solución lista para integrar:** Un logo v304 bloque único contain, home 132–144px internas 104–120px, tarjetas icono propio, borrar assets viejos.
- **Entregable:** Cabecera única Adultos
- **Evidencia:** Capturas + assets borrados; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Un logo completo por pantalla
- **Estado:** abierto

### A-03 [P0] Jóvenes=Adultos
- **Problema v350:** Adultos casi idéntico a Jóvenes en estructura/contenido.
- **Solución lista para integrar:** Contenido adulto trabajo/salud/vivienda/dinero/relaciones/autonomía, tono digno, matriz distinta.
- **Entregable:** Matriz Adultos ES/EN
- **Evidencia:** Comparativa Jóvenes/Adultos; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Sin contenido juvenil en Adultos
- **Estado:** abierto

### A-04 [P0] School/Mom/Dad infantil
- **Problema v350:** School/Mom/Dad y pictogramas escolares en Adultos infantilizan.
- **Solución lista para integrar:** Retirar escuela/Mom/Dad; pictogramas trabajo/salud/casa/dinero/transporte/relaciones adultos.
- **Entregable:** Barrido contenido adulto
- **Evidencia:** Capturas Mi voz/pictogramas; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Nada infantil en Adultos
- **Estado:** abierto

### A-05 [P1] Avatar adulto
- **Problema v350:** Avatar diminuto/solapado/infantilizado, no borrador adulto digno.
- **Solución lista para integrar:** Avatar adulto ilustrado grande 96–112px, etiqueta fuera, sin solapes 360px, diversidad digna.
- **Entregable:** Set avatares Adultos
- **Evidencia:** Captura selector 360px; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Edad se reconoce con dignidad
- **Estado:** abierto

### A-06 [P1] Tipografía desarmónica
- **Problema v350:** Mezcla fuentes/tamaños, palabras pegadas, lectura con ruido.
- **Solución lista para integrar:** Inter única, ≥16px esencial, frase objetivo+explicación clic+Escuchar visible, cadenas corregidas.
- **Entregable:** Tipografía Adultos aplicada
- **Evidencia:** Capturas ES/EN QA; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Leer sin ruido ni pegadas
- **Estado:** abierto

### A-07 [P2] Botones ruidosos
- **Problema v350:** Degradados, vacío, columna estrecha, botones no minimalistas.
- **Solución lista para integrar:** Crema/azul/dorado radio22 sombra suave rejilla responsive un scroll.
- **Entregable:** Botones Adultos
- **Evidencia:** Capturas 360px/escritorio; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Home limpio armonioso
- **Estado:** abierto

### A-08 [P2] Iconos mezclados
- **Problema v350:** Emoji/línea, Food diana, iconos ambiguos.
- **Solución lista para integrar:** Iconos literales únicos mismo trazo, significado inmediato adulto.
- **Entregable:** Guía iconos Adultos
- **Evidencia:** Hoja contacto; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Reconocer sin leer
- **Estado:** abierto

### A-09 [P1] Calma luna
- **Problema v350:** Calma luna igual Noche, imagen no corresponde.
- **Solución lista para integrar:** Hoja+ondas verde agua sin luna, variante adulta sobria.
- **Entregable:** SVG Calma Adultos
- **Evidencia:** Calma junto Noche; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Distinguir sin leer
- **Estado:** abierto

### A-10 [P0] Calma inalcanzable
- **Problema v350:** Calma debajo inicio inalcanzable.
- **Solución lista para integrar:** Pantalla propia sustituye home, Volver/Escuchar/Parar claros.
- **Entregable:** Ruta Calma Adultos
- **Evidencia:** Vídeo tocar/volver; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Se ve al instante
- **Estado:** abierto

### A-11 [P2] Calma sin control
- **Problema v350:** Sin colores/temporizador/estado sonidos.
- **Solución lista para integrar:** Colores elegibles, respiración, temporizador, volumen seguro, estado visible.
- **Entregable:** Calma Adultos completa
- **Evidencia:** Vídeo color/sonido/parar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Controlar sin ansiedad
- **Estado:** abierto

### A-12 [P1] Pictogramas no protagonistas
- **Problema v350:** Icono pequeño genérico, escondido tras Mi voz.
- **Solución lista para integrar:** Tarjeta grande bocadillo rejilla variante adulta sobria/digna, acceso directo.
- **Entregable:** Logo pictogramas Adultos
- **Evidencia:** Home+toque directo; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Cuadrícula en 1 toque
- **Estado:** abierto

### A-13 [P0] Pictogramas ambiguos/sin voz
- **Problema v350:** Ambiguos, solo20, sin categorías/frase/frío/calor, voz adulta sin confirmar.
- **Solución lista para integrar:** Set adulto completo categorías/frase/favoritos/frío/calor, voz ES/EN mujer/hombre cada pictograma.
- **Entregable:** Inventario+audio Adultos
- **Evidencia:** Muestras voz pictogramas; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Tocar varios en ES/EN voces
- **Estado:** abierto

### A-14 [P2] Volver pictogramas
- **Problema v350:** Volver no sale.
- **Solución lista para integrar:** Volver a Adultos siempre + prueba navegación.
- **Entregable:** Navegación corregida
- **Evidencia:** Vídeo entrar/salir; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Salir sin atrás navegador
- **Estado:** abierto

### A-15 [P2] Mi amigo cortado
- **Problema v350:** Diálogo cortado sin avatar, botones fuera viewport.
- **Solución lista para integrar:** Ventana completa avatar okapi cabecera/campo/Enviar fijos.
- **Entregable:** Mi amigo Adultos
- **Evidencia:** Captura 360px; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Escribir sin perder Enviar
- **Estado:** abierto

### A-16 [P0] Mi amigo genérico
- **Problema v350:** Respuestas genéricas, idioma equivocado, seguridad débil.
- **Solución lista para integrar:** Respuesta específica trabajo/salud/casa/dinero, idioma activo, protocolo daño SOS/confianza.
- **Entregable:** Tabla respuestas Adultos
- **Evidencia:** Muestras ES/EN; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Paso concreto distinto
- **Estado:** abierto

### A-17 [P1] Explicación ruido
- **Problema v350:** Texto largo inline, clic no despliega, Escuchar/Parar no visible.
- **Solución lista para integrar:** Frase objetivo, explicación recogible clic, Escuchar siempre visible alterna Parar sin cola.
- **Entregable:** Patrón área Adultos
- **Evidencia:** Vídeo desplegar/parar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Home limpio clic información
- **Estado:** abierto

### A-18 [P0] Idioma mezclado
- **Problema v350:** EN con ES visible, ES con EN fondo.
- **Solución lista para integrar:** i18n en-GB completo QA cero ajenas.
- **Entregable:** QA idioma Adultos
- **Evidencia:** Reporte+capturas; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** EN sin español
- **Estado:** abierto

### A-19 [P0] Voz contradictoria
- **Problema v350:** Woman/Man no coincide pantalla/sonido.
- **Solución lista para integrar:** Fuente única voz persistente Adultos todo audio.
- **Entregable:** Selector voz Adultos
- **Evidencia:** Muestras voces; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Voz elegida coincide
- **Estado:** abierto

### A-20 [P0] Juegos viejo/roto
- **Problema v350:** Juegos formato viejo, avatar/imagen rota.
- **Solución lista para integrar:** Integrar app nueva misma identidad, imágenes correctas, sin rutas viejas.
- **Entregable:** Juegos Adultos integrados
- **Evidencia:** Capturas 4 juegos; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Sin formato viejo
- **Estado:** abierto

### A-21 [P1] Jardín=Ciudad
- **Problema v350:** Jardín interior y Ciudad tranquila iguales sin lógica.
- **Solución lista para integrar:** Jardín mirar dentro energía/calma; Ciudad mirar fuera autonomía/mapa, mecánica/imagen distintas.
- **Entregable:** Diferenciación Jardín/Ciudad
- **Evidencia:** Capturas objetivo/mecánica; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Se entiende diferencia
- **Estado:** abierto

### A-22 [P1] Crucigrama falso
- **Problema v350:** Crucigrama con alma no crucigrama real / beneficio genérico.
- **Solución lista para integrar:** Crucigrama real o renombrar honesto, explicación qué harás/para qué/qué ganas Escuchar.
- **Entregable:** Juego palabras Adultos
- **Evidencia:** Vídeo jugar explicación; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Entender antes jugar
- **Estado:** abierto

### A-23 [P1] Ruta energía débil/repetida
- **Problema v350:** Energía tres veces, Ruta energía repetida sin agenda.
- **Solución lista para integrar:** Sustituir por Mi día en orden agenda visual o diferenciar energía con registro real.
- **Entregable:** Juego día/energía Adultos
- **Evidencia:** Captura agenda; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** No repite Jardín/Ciudad
- **Estado:** abierto

### A-24 [P2] Estrellas/toasts
- **Problema v350:** Estrellas antes jugar, toasts solapados.
- **Solución lista para integrar:** Solo completar, aviso no bloqueante.
- **Entregable:** Estrellas Adultos
- **Evidencia:** Vídeo completar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Sin estrellas abrir
- **Estado:** abierto

### A-25 [P1] Toque sin respuesta
- **Problema v350:** Tocar no da solución/qué sigue.
- **Solución lista para integrar:** OKAPIZO valora/soluciona/qué sigue voz+texto cada toque.
- **Entregable:** Tabla toque Adultos
- **Evidencia:** Vídeo cada juego; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Ningún toque en nada
- **Estado:** abierto

### A-26 [P2] Niveles sin explicar
- **Problema v350:** Niveles 1–5 opacos.
- **Solución lista para integrar:** Fácil→reto progreso visible sin presión.
- **Entregable:** Niveles Adultos
- **Evidencia:** Capturas niveles; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Entender nivel
- **Estado:** abierto

### A-27 [P1] Rutinas sin pasos
- **Problema v350:** Rutinas una frase, mezcla escuela.
- **Solución lista para integrar:** Pasos trabajo/casa/salud/mañana/noche pictograma marcar hecho progreso.
- **Entregable:** Rutinas Adultos
- **Evidencia:** Vídeo pasos; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Completar rutina adulta
- **Estado:** abierto

### A-28 [P2] Sensorial vacío
- **Problema v350:** Promete campos/compartir solo interruptores.
- **Solución lista para integrar:** Qué calma/texturas/sonidos guardar/compartir audio práctica estado visible.
- **Entregable:** Sensorial Adultos
- **Evidencia:** Captura guardar/escuchar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Guardar y escuchar
- **Estado:** abierto

### A-29 [P2] Recetas simples iguales
- **Problema v350:** Recetas Adultos igual simples que Adolescentes, sin tiempo/alérgenos/seguridad.
- **Solución lista para integrar:** Recetas adultas más completas sencillas, tiempo/dificultad/alérgenos/seguridad pasos audio.
- **Entregable:** Recetas Adultos fichas
- **Evidencia:** Captura+audio; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Distinta y segura
- **Estado:** abierto

### A-30 [P1] Audiolibro tarjeta
- **Problema v350:** Libro3 tarjeta sin edad/voz/botón portada logo duración inestable.
- **Solución lista para integrar:** Tarjeta adultos portada real duración única idioma/voz Escuchar visible.
- **Entregable:** Tarjeta libro3
- **Evidencia:** Tarjeta vs reproductor; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Datos coinciden
- **Estado:** abierto

### A-31 [P0] Audiolibro 0:00/EN falso
- **Problema v350:** Libro3 ES 0:00 no suena mujer/hombre, EN abre ES, sin capítulos/continuar.
- **Solución lista para integrar:** Corregir fuente, EN coming soon, capítulos/marcador/velocidad/continuar.
- **Entregable:** Reproductor libro3
- **Evidencia:** Audio mujer/hombre+EN; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Escuchar salir continuar
- **Estado:** abierto

### A-32 [P0] SOS duplicado
- **Problema v350:** SOS/lista duplicados, confianza abre bienvenida, sin consejo.
- **Solución lista para integrar:** Un SOS lista país, confianza directa, consejo por problema, confirmación llamar.
- **Entregable:** SOS Adultos único
- **Evidencia:** Capturas sin llamar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Consejo concreto
- **Estado:** abierto

### A-33 [P1] Conecta 18+
- **Problema v350:** Conecta abre bienvenida re-pide datos, mezcla Familia.
- **Solución lista para integrar:** Conecta Adultos 18+ directo señalizado sin onboarding repetido.
- **Entregable:** Conecta Adultos directo
- **Evidencia:** Vídeo entrar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Sin bienvenida repetida
- **Estado:** abierto

### A-34 [P2] Misión ruido
- **Problema v350:** Misión larga inline sin lectura fácil/okapi.
- **Solución lista para integrar:** Página separada lectura fácil Escuchar/Parar por qué okapi, home limpio.
- **Entregable:** Misión Adultos fácil
- **Evidencia:** Captura misión; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Entender okapi
- **Estado:** abierto

### A-35 [P1] Ajustes PIN padres
- **Problema v350:** Adultos sin ajustes propios, pasa por Padres PIN infantiliza.
- **Solución lista para integrar:** Ajustes/idioma/voz Adultos sin PIN padres, persistentes.
- **Entregable:** Ajustes Adultos
- **Evidencia:** Vídeo cambiar; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Configurar sin Padres
- **Estado:** abierto

### A-36 [P1] Alcance/contraste
- **Problema v350:** Objetivos pequeños, contraste dorado/crema, letra grande solapa.
- **Solución lista para integrar:** ≥48px, contraste AA, dorado no texto pequeño, prueba 360px letra grande.
- **Entregable:** Alcance Adultos
- **Evidencia:** Capturas letra grande; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Usable sin tapar
- **Estado:** abierto

### A-37 [P1] Imágenes necesidad adulta
- **Problema v350:** Imágenes juveniles/genéricas no ayudan trabajo/salud/vivienda/dinero.
- **Solución lista para integrar:** Imágenes literales adultas dignas según necesidad, bonitas sin ruido.
- **Entregable:** Set imágenes Adultos
- **Evidencia:** Hoja contacto; versión >v350 y ruta exacta.
- **Supervisión Mariangel:** Reconocer necesidad
- **Estado:** abierto


## Orden para Chus
1. Capas/logo/residuos. 2. Audiolibros que suenan. 3. Idioma/voz/Escuchar-Parar. 4. Calma/pictogramas/Mi amigo. 5. Juegos/rutinas/sensorial/recetas. 6. SOS/Conecta/ajustes/misión. Una por vez, versión+evidencia, esperar ojo/oído Mariangel.
