# OKAPIZO — Correcciones v382 resueltas por Cuqui para que Chus suba

Fecha: 2026-12-27. Base: auditoría punta a punta v371→v381→v382 (versión cambiando en vivo). Estado: **soluciones listas, sin publicar**. Chus sube una por una en este orden, con copia de seguridad y vuelta atrás antes de cada subida, versión estable >v382, ruta y evidencia. Ningún ítem se cierra sin ojo/oído de Mariangel en móvil real.

Regla general: una capa por espacio, un solo logo v304, nada suena solo, una bocina = un audio único, Escuchar↔Parar sin cola ni solape, inglés nativo espejo o «Coming soon» honesto, sin TTS robotizado, sin datos de menores.

## V382-01 Capas viejas Audiolibros/Juegos — desmontar
- Problema: Audiolibros tarjetas Libro 1-6 arriba y debajo capa vieja «Hola, bienvenido / Libro 2»; Juegos toasts viejo+nuevo; bienvenida/menú ocultos y «Version» duplicada en DOM.
- Solución: eliminar del DOM (no ocultar con CSS) bienvenida antigua, menú antiguo, capa vieja de Audiolibros, toasts antiguos y banner duplicado. Una ruta por espacio: `/app/` selector, `/app/ninos/`, `/app/jovenes/`, `/app/adultos/`, `/app/familia/`, `/app/juegos/?space=&lang=` hereda espacio/idioma sin capa previa. Purga de caché versionada: service worker nuevo borra cachés anteriores y recarga una sola vez con aviso «Hay una versión nueva / Actualizar» visible, no oculto.
- Entregable Chus: build sin nodos duplicados; lista de archivos retirados.
- Evidencia: captura Audiolibros y Juegos sin capa inferior, inspección DOM sin duplicados, versión única visible.
- Cierre Mariangel: entra y no ve página vieja entrepuesta en ningún espacio.

## V382-02 Logo franja recortada en Juegos
- Problema: franja de logo recortada sobre el logo en Juegos; riesgo logo repetido.
- Solución: un solo logo v304 emblema+wordmark centrado en cabecera, altura fija con `object-fit: contain`, sin franja/fondo recortado, mismo tamaño en todos los espacios. Retirar logos viejos y terceros logos en audiolibros/juegos. Pictogramas/Calma usan su icono propio, no el logo corporativo.
- Entregable: CSS cabecera único + inventario logos retirados.
- Evidencia: captura 360px y escritorio por espacio, un logo por pantalla.
- Cierre: Mariangel ve un logo bonito, entero, sin repetir.

## V382-03 Toasts y estrellas dobles — solo al completar
- Problema: ⭐20 y ⭐57 a la vez; estrella al solo abrir explicación.
- Solución: un solo sistema de recompensa y un solo toast (cola de 1, se reemplaza, nunca se apila). Estrellas solo al completar juego/actividad, nunca por navegar, abrir explicación o tocar opción. Contador único persistente por perfil; mensaje OKAPIZO ligado a lo logrado. Sin presión, sin pérdida, sin temporizador.
- Entregable: módulo recompensas único, migración contador al valor mayor verificado sin duplicar.
- Evidencia: vídeo abrir explicación = 0 estrellas; completar = 1 toast y suma una vez.
- Cierre: Mariangel juega y solo gana estrella al terminar.

## V382-04 Pictogramas «Tengo frío / Tengo calor» con voz
- Problema: catálogo 16 sin frío/calor; voz de Agua no captada, «Toca otra vez».
- Solución: añadir a Mi voz/Comunicar en todos los espacios, protagonista icono=significado: Frío = termómetro azul bajo + copo + persona abrigándose; Calor = termómetro rojo alto + sol + persona con abanico. Frases exactas ES «Tengo frío» / «Tengo calor», EN «I'm cold» / «I'm hot», voz humana mujer/hombre ES y nativa EN según perfil, un toque = suena una vez, segundo toque = Parar/repetir sin cola. Completar lista por edad ya definida (Niños 70) con categorías, frase y favoritos; ningún pictograma mudo.
- Entregable: 2 pictogramas SVG propios + 8 audios (ES/EN × mujer/hombre × frío/calor) sin chasquidos, normalizados.
- Evidencia: audio de cada frase por idioma/voz y captura rejilla.
- Cierre: Mariangel toca frío/calor y lo escucha claro, sin robot.

## V382-05 Libro 1 suena o Loading honesto
- Problema: Libro 1 Escuchar mujer/hombre no sonó y no apareció Loading ni error.
- Solución: reproductor con estados visibles: Cargando (con % o spinner + «Cargando… / Loading…»), Reproduciendo, Pausa, Error con «No se pudo cargar. Toca para reintentar / Couldn't load. Tap to retry». Timeout 10s → error honesto, nunca silencio. Verificar ruta/MIME del MP3 Libro 1 mujer y hombre, precarga de metadatos, duración real, marcador, capítulos sin hablarlos, velocidad y cambiar voz conserva minuto. Igual para libros 2-6 por edad; EN no subido = «Coming soon», sin reproductor español.
- Entregable: reproductor con estados + tabla rutas/duración por libro/voz/idioma.
- Evidencia: vídeo Libro 1 suena en <3s o muestra error honesto; captura duración real.
- Cierre: Mariangel escucha Libro 1 con su oído; si falla, ve por qué.

## V382-06 EN Juegos: cuerpo y Escuchar en inglés nativo
- Problema: English solo traduce títulos; cuerpo en español y Escuchar habló español.
- Solución: diccionario completo ES/EN espejo de Juegos (objetivo, pasos, opciones, feedback, solución, qué sigue, recompensa). En EN todo visible y audible en inglés nativo mujer/hombre; cero español residual. Cambiar idioma no expulsa de la partida ni pierde progreso. Si falta una cadena/audio EN, esa pieza muestra «Coming soon» y no mezcla.
- Entregable: claves i18n completas + audios EN nativos por juego.
- Evidencia: captura y audio de un juego entero en EN, búsqueda de cadenas ES residuales = 0.
- Cierre: Mariangel juega en inglés y todo se lee/escucha en inglés.

## V382-07 Parar visible al sonar
- Problema: hay Escuchar pero al sonar no aparece Parar.
- Solución: motor único de audio: al tocar Escuchar, el mismo botón cambia a «Parar / Stop» visible y grande (≥48px, Niños ≥56px); tocar Parar detiene al instante; tocar otra bocina detiene la anterior sin cola ni solape; al terminar vuelve a Escuchar. Aplica a explicaciones, pictogramas, Mi amigo, Calma, juegos, recetas, sensorial y audiolibros (pausa).
- Entregable: componente Escuchar/Parar único reutilizado en toda la app.
- Evidencia: vídeo Escuchar→Parar en 3 pantallas distintas.
- Cierre: Mariangel puede parar cualquier audio cuando quiera.

## V382-08 Volver en Pictogramas sin caer en PIN
- Problema: Volver no salía; al recargar cayó en PIN de padres y luego Perfil.
- Solución: Volver global con historial interno por espacio: Pictogramas → Comunicar → Inicio del mismo espacio, sin pedir PIN ni cambiar de perfil. Recargar conserva espacio/idioma/perfil y vuelve a la misma pantalla o al inicio de ese espacio, nunca a PIN salvo entrar a Padres/Ajustes sensibles. Editar PIN exige PIN actual.
- Entregable: router con historial por espacio + persistencia de ruta.
- Evidencia: vídeo entrar Pictogramas, Volver, recargar, sin PIN.
- Cierre: Mariangel entra y sale sin perderse ni ver PIN.

## V382-09 Calma ruido blanco sin cuelgue
- Problema: tocar Ruido blanco y reabrir Calma dejó la pestaña sin responder 2 veces.
- Solución: audio Calma con un solo nodo activo, liberar el anterior antes de crear otro, botones Blanco/Rosa/Marrón excluyentes, Parar siempre visible, temporizador 5/10 min con fin suave (fundido), vibración opcional apagada por defecto. Si el audio falla, mensaje honesto y pantalla sigue respondiendo. Icono Calma hoja+ondas verde agua, no luna. Colores blanco/rosa/marrón elegibles sin ruido visual.
- Entregable: módulo Calma reescrito con limpieza de nodos y prueba de estrés 20 cambios seguidos.
- Evidencia: vídeo cambiar ruidos y reabrir Calma 5 veces sin cuelgue.
- Cierre: Mariangel usa Calma tranquila, sin que se congele.

## V382-10 Núcleo 5 por espacio
- Problema: inicio muestra Mi amigo + 6 módulos + Padres + Frase del día, más de 5.
- Solución: primer nivel exacto por espacio: **Comunicar, Calma, Mi amigo, Jugar/vida diaria, Escuchar**; SOS y Ayuda discretos y únicos; resto (Rutinas, Recetas, Sensorial, Audiolibros dentro de Escuchar, Frase del día) en segundo nivel dentro de Jugar/vida diaria o Escuchar. Cada tarjeta: pictograma protagonista, nombre, frase corta de para qué sirve, clic = explicación completa + Escuchar. Primer minuto: acción útil en <60s.
- Entregable: home por espacio con 5 tarjetas + SOS/Ayuda.
- Evidencia: captura 360px de cada espacio contando 5.
- Cierre: Mariangel abre y entiende qué tocar sin ruido visual.

## V382-11 Selector «Familia», no «Padres»
- Problema: cuarto espacio dice «Padres», no «Familia»; organización pedida Niños/Jóvenes/Adultos/Familia.
- Solución: renombrar selector y cabeceras a **Familia** (EN Family), con Padres y representantes dentro tras PIN. Avatares según borrador: niños amenos, jóvenes bonitos, adultos dignos, familia bonita, nada palitos/infantilizado. Cambiar espacio e idioma siempre visible sin perder perfil; perfiles por edad sin arrastre (15 años nunca en Niños; rangos Niños 2-10, Jóvenes 11-17, Adultos 18+, Familia con PIN).
- Entregable: textos ES/EN selector + avatares borrador.
- Evidencia: captura selector ES/EN con Familia/Family.
- Cierre: Mariangel ve Niños, Jóvenes, Adultos y Familia separados.

## V382-12 Conecta, recetas, sensorial y Ayuda visibles según edad/PIN
- Problema: no aparecen en inicio Niños/Jóvenes ni menú; no verificable si viven tras PIN/Adultos.
- Solución: mapa visible por edad: Niños sin Conecta ni recetas (sensorial solo vía Familia/PIN); Jóvenes recetas snack seguras + sensorial + Ayuda guiada, Conecta cerrado hasta decisión escrita Darwin/Mariangel (solo 18+ o supervisado); Adultos Conecta directo 18+ con moderación denunciar/bloquear ≤2 toques, recetas completas más difíciles que Jóvenes con tiempo/alérgenos/supervisión, sensorial real, Ayuda con folio; Familia tras PIN recetas, sensorial, progreso, Ayuda y ajustes. Botón Ayuda/Help mismo sitio en todos, ES/EN con Escuchar, sin datos de menores, categorías audio/pantalla/juego/audiolibro/PIN/Conecta/SOS, folio y tiempos honestos. Cada enlace con explicación clic+Escuchar de objetivo y función.
- Entregable: matriz visibilidad por espacio + entradas Ayuda/Conecta/recetas/sensorial en segundo nivel.
- Evidencia: captura por espacio (con PIN de Mariangel para Familia) mostrando dónde vive cada cosa.
- Cierre: Mariangel encuentra cada función en su espacio y ninguna de adultos en Niños.

## Puerta de cierre
Versión estable única sin banner oculto, copia y vuelta atrás, evidencia por ítem y sí de Mariangel en móvil real por espacio. Decisiones que siguen de Darwin/Mariangel: Conecta Jóvenes, crédito público de Mariangel, libro 2 EN, licencia pictogramas, SOS Niños «Alguien me hace daño», revisión profesional RGPD/marca. Sin publicar al público hasta beta cerrada sin fallos graves.
