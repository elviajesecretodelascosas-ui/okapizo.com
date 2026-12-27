# Auditoría élite de AUDIOS · OKAPIZO Niños

**61 problemas** enumerados con solución lista para que Chus solo suba, uno por uno. Sin publicar. No se inventó escucha: lo no oído queda «a reverificar oído» y nada se cierra sin oído de Mariangel en móvil real.

## Reglas que aplican a cada bocina y cada Escuchar
- Nada suena solo al abrir, entrar o volver.
- Una explicación = una bocina = un audio único por idioma/voz; sin bocinas, audios ni información repetidos.
- Escuchar pasa a Parar; tocar otra bocina o navegar cancela el anterior: sin solapes, sin cola, sin chasquidos.
- Voz natural cálida mujer y hombre en español; inglés nativo mujer y hombre. Nada robotizado/TTS mecanizado.
- Donde falte audio se graba el texto exacto de esta auditoría; ninguna bocina muda.
- Orden de subida: 1) reproductor global/deduplicación/chasquidos, 2) bienvenida y voz/idioma, 3) pictogramas y repetidor, 4) Calma, 5) juegos, 6) rutinas/audiolibro/SOS, 7) retirar de Niños recetas/sensorial adulto/Conecta.

## Inventario base
- 49 bocinas únicas Niños en matriz de altavoces (98 pruebas ES/EN; 352 pruebas en matriz de oído con mujer/hombre).
- Estado previo: 34 pruebas con falla reportada, 52 sin verificar y 12 listas sin reflejar/audio sin verificar (conteo por prueba ES/EN).
- Pictogramas: 70 previstos en 7 categorías frente a solo 20 visibles en v350.

### AN01 [P0] Global · bocinas repetidas
- **Problema:** Bocinas/altavoces e información repetidos en Niños; la misma explicación puede aparecer/sonar más de una vez por capas viejas entrepuestas.
- **Estado:** reportado por Mariangel 2026-12-27 20:35 + verificado v350 capas
- **Solución lista para integrar:** Un solo registro de audio por pantalla: ID único ninos.<area>.<pieza>.<idioma>.<voz>; desmontar capas DOM viejas; deduplicar por hash de archivo y por texto; una sola bocina Escuchar visible por explicación.
- **Texto exacto / regla:** Regla: 1 explicación = 1 bocina = 1 audio por idioma/voz. Prohibido duplicar nodo, listener o archivo con otro nombre.
- **Entregable para Chus:** Inventario deduplicado + captura 360px por pantalla sin bocina repetida
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN02 [P0] Global · audios repetidos
- **Problema:** Audios que se repiten al tocar/navegar: riesgo de cola de audios atrasados y doble reproducción del mismo toque.
- **Estado:** reportado por Mariangel 2026-12-27 20:35; a reverificar oído
- **Solución lista para integrar:** Un único reproductor global (singleton): cada toque cancela el anterior, limpia cola, debounce 300 ms e ignora doble toque; al navegar, stop+unload.
- **Texto exacto / regla:** Regla técnica: play() siempre tras stop() del anterior; nunca encolar.
- **Entregable para Chus:** Vídeo: tocar 3 bocinas seguidas y navegar; solo suena la última, una vez
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN03 [P0] Global · chasquidos
- **Problema:** Se escuchan muchos chasquidos al reproducir/parar/cambiar de audio.
- **Estado:** reportado por Mariangel 2026-12-27 20:35; causa a reverificar oído/archivo
- **Solución lista para integrar:** Revisar cada archivo: recorte sin clic inicial/final, fundido 30-50 ms entrada/salida, normalizar volumen, sin cortes a mitad de palabra; precargar y reproducir tras gesto, no crear/destruir reproductor por toque; Parar con fundido corto, no corte seco.
- **Texto exacto / regla:** Estándar archivo: MP3/AAC limpio, inicio/fin en silencio, -16 LUFS aprox., sin DC offset ni clipping.
- **Entregable para Chus:** Grabación de oído de inicio, Parar a mitad y cambio de bocina sin chasquido en cada área
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN04 [P0] Global · Escuchar/Parar
- **Problema:** Escuchar nunca pasa a Parar; no se puede detener y se solapan audios.
- **Estado:** verificado v350
- **Solución lista para integrar:** Escuchar↔Parar en la misma bocina, estado visible, Parar inmediato; tocar otra bocina detiene la anterior.
- **Texto exacto / regla:** Etiquetas ES Escuchar/Parar · EN Listen/Stop.
- **Entregable para Chus:** Vídeo Escuchar→Parar a mitad en cada área
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN05 [P0] Global · nada suena solo
- **Problema:** Bienvenida tardía/repetida y flotantes: información que suena o aparece sin pedirla.
- **Estado:** verificado v350
- **Solución lista para integrar:** Nada suena al abrir/entrar/volver; bienvenida solo primera vez como texto compacto + Escuchar; después frase corta.
- **Texto exacto / regla:** Bienvenida única ver AN-bienvenida; sin autoplay nunca.
- **Entregable para Chus:** Vídeo entrada en frío y reentrada: silencio hasta tocar Escuchar
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN06 [P0] Global · voz robotizada
- **Problema:** Voces mecanizadas/robotizadas tipo TTS del dispositivo, no cálidas.
- **Estado:** falla reportada por Mariangel; a reverificar oído
- **Solución lista para integrar:** Sustituir TTS por voz natural cálida grabada mujer y hombre ES; inglés nativo mujer y hombre (en-GB fijado en lote A); misma pareja de voces en todo Niños.
- **Texto exacto / regla:** 4 variantes por pieza: ES-mujer, ES-hombre, EN-mujer nativa, EN-hombre nativo.
- **Entregable para Chus:** Muestra de oído de cada voz aprobada por Mariangel antes de regrabar todo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN07 [P0] Global · voz contradictoria
- **Problema:** Etiqueta Woman marcada pero suena Man en Mi amigo; voz elegida no persiste/no coincide.
- **Estado:** verificado v350
- **Solución lista para integrar:** Una sola preferencia idioma+voz por perfil Niños, persistente, aplicada a pictogramas, repetidor, juegos, Calma, rutinas, SOS y audiolibro; ejemplo en Configuración antes de guardar.
- **Texto exacto / regla:** Ejemplo: «Hola, soy OKAPIZO. Cada corazón tiene su voz.» / “Hello, I am OKAPIZO. Every heart has its voice.”
- **Entregable para Chus:** Cambiar Mujer↔Hombre y recorrer 5 áreas: siempre coincide etiqueta y sonido
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN08 [P0] Global · idioma mezclado
- **Problema:** Inglés con español visible/sonando y español con inglés de fondo; autodaño respondía en inglés.
- **Estado:** verificado v350
- **Solución lista para integrar:** Diccionario único lote A (614 cadenas): pantalla, bocina y audio en el mismo idioma; sin capa de fondo en otro idioma; EN coming-soon nunca abre audio ES.
- **Texto exacto / regla:** Regla: idioma activo manda en texto+audio; si falta EN, aviso en EN sin reproducir ES.
- **Entregable para Chus:** Recorrido ES completo y EN completo sin una palabra del otro idioma
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN09 [P1] Global · faltantes mudos
- **Problema:** Donde falta audio, la bocina queda muda o no existe: niño no lector/no verbal sin voz.
- **Estado:** verificado v350 en juegos/pictogramas; resto a reverificar oído
- **Solución lista para integrar:** Toda acción tocable con significado tiene audio único; si un archivo falta, no mostrar bocina muda: registrar faltante y grabar texto exacto de esta auditoría antes de subir.
- **Texto exacto / regla:** Inventario de faltantes = filas AN de esta auditoría + 70 pictogramas.
- **Entregable para Chus:** Tocar cada bocina/pictograma: ninguno mudo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN10 [P1] Global · volumen y claridad
- **Problema:** Sin estándar de volumen/velocidad: piezas que se oyen bajo, rápido o tapadas por sonidos de juego/Calma.
- **Estado:** a reverificar oído
- **Solución lista para integrar:** Normalizar voz, velocidad pausada infantil, bajar sonidos de fondo al hablar (ducking) y nunca voz+sonido compitiendo.
- **Texto exacto / regla:** Voz protagonista; efectos suaves y por debajo de la voz.
- **Entregable para Chus:** Oído Mariangel en altavoz del móvil, sin auriculares
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN11 [P1] Global · caché vieja
- **Problema:** Caché puede servir versión/audio viejo y repetir información anterior tras actualizar.
- **Estado:** verificado en auditorías previas v337/v338; a reverificar
- **Solución lista para integrar:** Versionar archivos de audio en la URL, invalidar caché al subir y mostrar versión en Configuración/Padres.
- **Texto exacto / regla:** audio?v=<version> y service worker actualizado.
- **Entregable para Chus:** Entrada en frío tras actualización: suena solo la versión nueva
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN12 [P1] Pictogramas · inventario
- **Problema:** Solo 20 pictogramas visibles, sin categorías/frase/favoritos; faltan Tengo frío/calor en pantalla aunque están previstos.
- **Estado:** verificado v350
- **Solución lista para integrar:** Subir los 70 pictogramas Niños previstos (7 categorías) con audio único ES/EN mujer/hombre; frío/calor visibles en Sensaciones.
- **Texto exacto / regla:** Ver lista exacta de 70 en el MD, sección Pictogramas.
- **Entregable para Chus:** Contar categorías y tocar frío/calor en ES/EN mujer/hombre
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** Mariangel 2026-12-27 20:35; paneo v350; altavoces; lote A

### AN13 [P0] Entrada del espacio · Bienvenida / explicación Niños
- **Problema:** Bienvenida fatal/robotizada y repetida; capas entrepuestas duplican la explicación.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Bienvenida / explicación Niños», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Hola. Este es tu espacio. Toca lo que quieras: hablar, jugar, escuchar un cuento o calmarte. || EN: Hello. This is your space. Tap what you want: talk, play, listen to a story, or feel calm.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.bienvenida-explicacion-ninos
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN14 [P1] Mi voz / pictogramas · Explicación Mi voz
- **Problema:** Pictogramas escondidos tras Mi voz; explicación sin verificar de oído.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación Mi voz», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Toca un pictograma y OKAPIZO lo dice por ti. Puedes unir varios y tocar Escuchar para decir la frase completa. || EN: Tap a picture and OKAPIZO says it for you. You can join several and tap Listen to say the whole sentence.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-mi-voz
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN15 [P1] Mi voz / pictogramas · Cada pictograma (regla)
- **Problema:** Bocina «Cada pictograma (regla)» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cada pictograma (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: dice solo la palabra o frase exacta del pictograma tocado, sin anteponer el nombre de la pantalla. Ejemplo: «Quiero agua». || EN: Rule: it says only the exact word or phrase on the tapped picture, without naming the screen first. Example: “I want water.”
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cada-pictograma-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN16 [P1] Mi voz / pictogramas · Frase completa construida
- **Problema:** Bocina «Frase completa construida» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Frase completa construida», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: lee la frase construida completa, en orden, una sola vez y sin solapar palabras. || EN: Rule: it reads the whole built sentence, in order, once, without overlapping words.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.frase-completa-construida
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN17 [P0] Familia · Pictograma Familia
- **Problema:** Familia tapada bajo capas; Mamá/Papá etiquetas tapadas y audio sin confirmar.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Pictograma Familia», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. Deduplicar: este audio existe también como pictograma individual; usar un solo archivo/ID compartido, no dos bocinas ni dos grabaciones.
- **Texto exacto / regla:** ES: Mi familia. || EN: My family.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.pictograma-familia
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN18 [P1] Mi voz / pictogramas · Sensación: Tengo frío
- **Problema:** Bocina «Sensación: Tengo frío» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja.
- **Estado:** listo sin reflejar — audio sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sensación: Tengo frío», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. Deduplicar: este audio existe también como pictograma individual; usar un solo archivo/ID compartido, no dos bocinas ni dos grabaciones.
- **Texto exacto / regla:** ES: Tengo frío. || EN: I feel cold.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sensacion-tengo-frio
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN19 [P1] Mi voz / pictogramas · Sensación: Tengo calor
- **Problema:** Bocina «Sensación: Tengo calor» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja.
- **Estado:** listo sin reflejar — audio sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sensación: Tengo calor», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. Deduplicar: este audio existe también como pictograma individual; usar un solo archivo/ID compartido, no dos bocinas ni dos grabaciones.
- **Texto exacto / regla:** ES: Tengo calor. || EN: I feel hot.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sensacion-tengo-calor
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN20 [P0] Familia · Explicación Familia
- **Problema:** Familia mezclada/tapada; explicación repetida por capa vieja.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación Familia», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Aquí están las personas de tu familia. Toca una foto y OKAPIZO dice su nombre. || EN: Here are the people in your family. Tap a photo and OKAPIZO says their name.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-familia
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN21 [P0] Mi amigo OKAPIZO · Saludo repetidor «Repite conmigo»
- **Problema:** Mi amigo pide escribir, no repite y da opciones adultas; falta saludo repetidor.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Saludo repetidor «Repite conmigo»», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Repite conmigo. || EN: Repeat with me.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.saludo-repetidor-repite-conmigo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN22 [P0] Mi amigo OKAPIZO · Repetición de lo que dice el niño (regla)
- **Problema:** El repetidor no repite lo que dice el niño: no comunica ni estimula lenguaje.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Repetición de lo que dice el niño (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: todo lo que el niño diga por el micrófono, OKAPIZO lo repite igual, con voz cálida, para estimular el lenguaje y divertirse. Ejemplo: el niño dice «Hola» y OKAPIZO responde «Hola». Sin textos largos de ayuda en Niños. || EN: Rule: everything the child says into the microphone, OKAPIZO repeats it back in a warm voice, to encourage language and fun. Example: the child says “Hello” and OKAPIZO answers “Hello.” No long help texts in Children.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.repeticion-de-lo-que-dice-el-nino-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN23 [P0] Mi amigo OKAPIZO · Cada acción / pictograma de Mi amigo (regla)
- **Problema:** Acciones de Mi amigo mudas o con respuestas genéricas adultas.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cada acción / pictograma de Mi amigo (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: cada acción o pictograma tocado en Mi amigo dice su palabra o frase exacta. Ninguna acción queda muda. || EN: Rule: every action or picture tapped in My Friend says its exact word or phrase. No action stays silent.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cada-accion-pictograma-de-mi-amigo-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN24 [P1] Mi amigo OKAPIZO · Micrófono no escuchó
- **Problema:** Bocina «Micrófono no escuchó» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Micrófono no escuchó», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: No te escuché. Toca el micrófono y dilo otra vez, cerquita. || EN: I did not hear you. Tap the microphone and say it again, nice and close.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.microfono-no-escucho
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN25 [P1] Calma · Explicación Calma
- **Problema:** Bocina «Explicación Calma» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación Calma», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Elige un sonido o una respiración guiada. Nada suena solo: empieza cuando tú tocas y se para cuando tú tocas Parar. || EN: Choose a sound or a guided breathing exercise. Nothing plays on its own: it starts when you tap and stops when you tap Stop.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-calma
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN26 [P1] Calma · Respiración guiada
- **Problema:** Bocina «Respiración guiada» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Respiración guiada», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Respira conmigo. Inspira despacio… y suelta el aire despacio. Otra vez, a tu ritmo. || EN: Breathe with me. Breathe in slowly… and let the air out slowly. Again, at your pace.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.respiracion-guiada
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN27 [P1] Calma · Sonido Océano
- **Problema:** Bocina «Sonido Océano» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sonido Océano», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: reproduce el sonido de océano en bucle suave, marca el sonido activo y Parar lo detiene al instante. Sin voz robotizada encima. || EN: Rule: plays the ocean sound in a soft loop, marks the active sound, and Stop ends it instantly. No robotic voice over it.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sonido-oceano
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN28 [P1] Calma · Sonido Lluvia
- **Problema:** Bocina «Sonido Lluvia» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sonido Lluvia», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: reproduce el sonido de lluvia en bucle suave, marca el sonido activo y Parar lo detiene al instante. Sin voz robotizada encima. || EN: Rule: plays the rain sound in a soft loop, marks the active sound, and Stop ends it instantly. No robotic voice over it.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sonido-lluvia
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN29 [P1] Calma · Sonido Bosque
- **Problema:** Bocina «Sonido Bosque» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sonido Bosque», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: reproduce el sonido de bosque en bucle suave, marca el sonido activo y Parar lo detiene al instante. Sin voz robotizada encima. || EN: Rule: plays the forest sound in a soft loop, marks the active sound, and Stop ends it instantly. No robotic voice over it.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sonido-bosque
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN30 [P1] Calma · Sonido Música suave
- **Problema:** Bocina «Sonido Música suave» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sonido Música suave», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: reproduce el sonido de música suave en bucle suave, marca el sonido activo y Parar lo detiene al instante. Sin voz robotizada encima. || EN: Rule: plays the soft music sound in a soft loop, marks the active sound, and Stop ends it instantly. No robotic voice over it.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sonido-musica-suave
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN31 [P1] Calma · Temporizador terminado
- **Problema:** Bocina «Temporizador terminado» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Temporizador terminado», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Ya terminó tu tiempo de calma. ¿Quieres seguir un poco más o volver? || EN: Your calm time has finished. Would you like a little more, or go back?
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.temporizador-terminado
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN32 [P1] Juegos · Rompecabezas del okapi · Explicación del juego (qué harás / para qué sirve)
- **Problema:** Juego sin explicación audible clara o beneficio genérico repetido en todos los juegos.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación del juego (qué harás / para qué sirve)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Arma el okapi real, pieza a pieza. Sirve para mirar con calma, concentrarte y sentir orgullo al terminar. || EN: Build the real okapi, piece by piece. It helps you look calmly, concentrate, and feel proud when you finish.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-del-juego-que-haras-para-que-sirve
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN33 [P1] Juegos · Rompecabezas del okapi · Instrucción / qué sigue
- **Problema:** Bocina «Instrucción / qué sigue» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Toca una pieza y luego toca su sitio en el okapi. || EN: Tap a piece, then tap its place on the okapi.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.instruccion-que-sigue
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN34 [P1] Juegos · Rompecabezas del okapi · Respuesta, valoración y solución (regla)
- **Problema:** Bocina «Respuesta, valoración y solución (regla)» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: si encaja, «¡Muy bien! Esa pieza va ahí». Si no encaja, «Casi. Prueba en otro sitio, sin prisa» y muestra una pista suave. || EN: Rule: if it fits, “Well done! That piece goes there.” If not, “Almost. Try another place, no hurry,” with a gentle hint.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.respuesta-valoracion-y-solucion-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN35 [P1] Juegos · Rompecabezas del okapi · Cierre, gratificación y mensaje OKAPIZO
- **Problema:** Bocina «Cierre, gratificación y mensaje OKAPIZO» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: ¡Lo lograste! El okapi está completo. Ganaste una pieza del corazón. || EN: You did it! The okapi is complete. You earned a piece of the heart.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cierre-gratificacion-y-mensaje-okapizo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN36 [P0] Juegos · Sopa de letras · Explicación del juego (qué harás / para qué sirve)
- **Problema:** Juego sin explicación audible clara o beneficio genérico repetido en todos los juegos.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación del juego (qué harás / para qué sirve)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Busca las palabras escondidas tocando sus letras en orden. Sirve para reconocer letras y palabras jugando. || EN: Find the hidden words by tapping their letters in order. It helps you recognise letters and words while playing.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-del-juego-que-haras-para-que-sirve
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN37 [P0] Juegos · Sopa de letras · Instrucción / qué sigue
- **Problema:** Bocina «Instrucción / qué sigue» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Toca las letras de la palabra, una a una, en orden. || EN: Tap the letters of the word, one by one, in order.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.instruccion-que-sigue
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN38 [P0] Juegos · Sopa de letras · Respuesta, valoración y solución (regla)
- **Problema:** Bocina «Respuesta, valoración y solución (regla)» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: cada letra correcta se marca y suena suave; al completar la palabra dice la palabra entera y «¡Muy bien!». Si te equivocas, «Prueba otra letra, tú puedes». || EN: Rule: each correct letter is marked with a soft sound; completing the word says the whole word and “Well done!” A mistake gets “Try another letter, you can do it.”
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.respuesta-valoracion-y-solucion-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN39 [P0] Juegos · Sopa de letras · Cierre, gratificación y mensaje OKAPIZO
- **Problema:** Bocina «Cierre, gratificación y mensaje OKAPIZO» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: ¡Encontraste todas las palabras! Ganaste una pieza del corazón. || EN: You found every word! You earned a piece of the heart.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cierre-gratificacion-y-mensaje-okapizo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN40 [P1] Juegos · Sumas y restas tranquilas (ábaco y deditos) · Explicación del juego (qué harás / para qué sirve)
- **Problema:** Juego sin explicación audible clara o beneficio genérico repetido en todos los juegos.
- **Estado:** listo sin reflejar — audio sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación del juego (qué harás / para qué sirve)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Suma y resta con las manos: mueve las cuentas del ábaco o cuenta con los deditos. Sirve para entender los números tocándolos, no solo mirándolos. || EN: Add and subtract with your hands: move the abacus beads or count on your fingers. It helps you understand numbers by touching them, not just looking at them.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-del-juego-que-haras-para-que-sirve
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN41 [P1] Juegos · Sumas y restas tranquilas (ábaco y deditos) · Instrucción / qué sigue
- **Problema:** Bocina «Instrucción / qué sigue» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja.
- **Estado:** listo sin reflejar — audio sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Toca las cuentas para añadir o quitar, y cuenta en voz alta conmigo. || EN: Tap the beads to add or take away, and count out loud with me.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.instruccion-que-sigue
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN42 [P1] Juegos · Sumas y restas tranquilas (ábaco y deditos) · Respuesta, valoración y solución (regla)
- **Problema:** Bocina «Respuesta, valoración y solución (regla)» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja.
- **Estado:** listo sin reflejar — audio sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: cuenta con el niño paso a paso («Tres… y dos más… son cinco» / «Cinco… quito dos… quedan tres»), valora el intento y, si no acierta, muestra la solución moviendo las cuentas o los deditos, sin castigo. || EN: Rule: counts with the child step by step (“Three… and two more… makes five” / “Five… take away two… leaves three”), praises the try, and if needed shows the solution by moving beads or fingers, with no penalty.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.respuesta-valoracion-y-solucion-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN43 [P1] Juegos · Sumas y restas tranquilas (ábaco y deditos) · Cierre, gratificación y mensaje OKAPIZO
- **Problema:** Bocina «Cierre, gratificación y mensaje OKAPIZO» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja.
- **Estado:** listo sin reflejar — audio sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: ¡Muy bien! Contaste con tus manos. Ganaste una pieza del corazón. || EN: Well done! You counted with your hands. You earned a piece of the heart.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cierre-gratificacion-y-mensaje-okapizo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN44 [P0] Juegos · Sigue la lógica · Explicación del juego (qué harás / para qué sirve)
- **Problema:** Juego sin explicación audible clara o beneficio genérico repetido en todos los juegos.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación del juego (qué harás / para qué sirve)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Mira el dibujo y elige qué sigue. Sirve para pensar paso a paso y descubrir patrones. || EN: Look at the picture and choose what comes next. It helps you think step by step and spot patterns.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-del-juego-que-haras-para-que-sirve
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN45 [P0] Juegos · Sigue la lógica · Instrucción / qué sigue
- **Problema:** Bocina «Instrucción / qué sigue» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Toca la opción que sigue en la fila. || EN: Tap the option that comes next in the row.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.instruccion-que-sigue
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN46 [P0] Juegos · Sigue la lógica · Respuesta, valoración y solución (regla)
- **Problema:** Bocina «Respuesta, valoración y solución (regla)» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: si acierta, explica por qué («Muy bien: va uno y uno, por eso sigue este»). Si no, da una pista y deja intentarlo otra vez. || EN: Rule: if correct, it explains why (“Well done: it goes one and one, so this one comes next”). If not, it gives a hint and lets them try again.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.respuesta-valoracion-y-solucion-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN47 [P0] Juegos · Sigue la lógica · Cierre, gratificación y mensaje OKAPIZO
- **Problema:** Bocina «Cierre, gratificación y mensaje OKAPIZO» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: ¡Pensaste muy bien! Ganaste una pieza del corazón. || EN: Great thinking! You earned a piece of the heart.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cierre-gratificacion-y-mensaje-okapizo
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN48 [P1] Juegos · Explicación general de Juegos del espacio
- **Problema:** Bocina «Explicación general de Juegos del espacio» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación general de Juegos del espacio», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Estos son tus juegos, solo de tu espacio. Antes de jugar, toca Escuchar y te explico qué harás y para qué sirve. Sin publicidad y sin internet. || EN: These are your games, only for your space. Before playing, tap Listen and I will explain what you will do and what it is for. No ads and no internet needed.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-general-de-juegos-del-espacio
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN49 [P0] Juegos · Botón Volver en juegos (confirmación)
- **Problema:** Volver no vuelve / elimina recuadro; riesgo de audio repetido al volver.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Botón Volver en juegos (confirmación)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: Volver vuelve de verdad a la lista de juegos de tu espacio; nunca elimina un recuadro ni te deja en el mismo sitio. Sin audio automático al volver. || EN: Rule: Back truly returns to your space's game list; it never just removes a box or leaves you in the same place. No automatic audio on return.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.boton-volver-en-juegos-confirmacion
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN50 [P0] Audiolibros · Explicación Audiolibros del espacio
- **Problema:** Explicación de audiolibros sin verificar; tarjeta sin edad/voz.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación Audiolibros del espacio», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Aquí están los audiolibros de tu edad, completos y gratis. Elige voz de mujer o de hombre y toca Escuchar. || EN: Here are the audiobooks for your age, complete and free. Choose a woman's or a man's voice and tap Listen.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-audiolibros-del-espacio
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN51 [P0] Audiolibros · Reproductor: OKAPIZO y la trampa que hacía ruido
- **Problema:** Loading atascado 0:07/0:00, reproductor español dentro de inglés, sin capítulos/marcador/velocidad; chasquidos y repeticiones a reverificar en el archivo completo.
- **Estado:** falla reportada · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Reproductor: OKAPIZO y la trampa que hacía ruido», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: reproduce «OKAPIZO y la trampa que hacía ruido» completo, un solo audio continuo, voz natural cálida de mujer u hombre según elección, con duración real visible, pausa, retroceder y avanzar quince segundos; cambiar de voz conserva el punto donde ibas. Apertura con título y créditos; sin «Capítulo» hablado. || EN: Rule: plays “OKAPIZO y la trampa que hacía ruido” in full, one continuous audio, warm natural woman's or man's voice as chosen, real duration shown, pause, back and forward fifteen seconds; switching voice keeps your place. Opens with title and credits; no spoken “Chapter.”
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.reproductor-okapizo-y-la-trampa-que-hacia-ruido
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN52 [P1] Rutinas · Explicación Rutinas
- **Problema:** Bocina «Explicación Rutinas» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación Rutinas», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Tu rutina paso a paso. Toca Escuchar en cada paso y marca Hecho cuando lo termines. || EN: Your routine step by step. Tap Listen on each step and mark Done when you finish it.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-rutinas
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN53 [P1] Rutinas · Cada paso de rutina (regla)
- **Problema:** Bocina «Cada paso de rutina (regla)» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Cada paso de rutina (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: dice solo el paso actual, claro y corto. Ejemplo: «Paso uno: lávate las manos». Al marcar Hecho, valora: «Muy bien. Siguiente paso…». || EN: Rule: it says only the current step, clear and short. Example: “Step one: wash your hands.” Marking Done gives feedback: “Well done. Next step…”
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.cada-paso-de-rutina-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN54 [P1] Recetas · Sin recetas directas en Niños (nota)
- **Problema:** Si suena recetas en Niños es mezcla de edad: debe desaparecer de Niños.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Sin recetas directas en Niños (nota)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: En Niños no hay botón de recetas: las recetas viven en Padres y representantes. Si aparece un altavoz de recetas en Niños, es un fallo de separación por edad. || EN: Children has no recipes button: recipes live in Parents and representatives. A recipes speaker in Children would be an age-separation fault.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.sin-recetas-directas-en-ninos-nota
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN55 [P1] Perfil sensorial · Perfil sensorial de Niños vía Padres (nota)
- **Problema:** Explicación sensorial adulta no debe sonar en Niños; va en Padres con PIN.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Perfil sensorial de Niños vía Padres (nota)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: El perfil sensorial del niño lo completa un adulto desde Padres con PIN; en Niños no debe sonar ninguna explicación de perfil para adultos. || EN: A child's sensory profile is completed by an adult in Parents with PIN; no adult profile explanation should play in Children.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.perfil-sensorial-de-ninos-via-padres-nota
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN56 [P1] Configuración · Explicación Configuración
- **Problema:** Bocina «Explicación Configuración» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación Configuración», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Aquí eliges idioma y voz. Toca Escuchar para oír un ejemplo antes de guardar. || EN: Here you choose language and voice. Tap Listen to hear an example before saving.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-configuracion
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN57 [P1] Configuración · Ejemplo de voz Mujer
- **Problema:** Bocina «Ejemplo de voz Mujer» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Ejemplo de voz Mujer», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Hola, soy OKAPIZO. Cada corazón tiene su voz. || EN: Hello, I am OKAPIZO. Every heart has its voice.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.ejemplo-de-voz-mujer
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN58 [P1] Configuración · Ejemplo de voz Hombre
- **Problema:** Bocina «Ejemplo de voz Hombre» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Ejemplo de voz Hombre», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Hola, soy OKAPIZO. Cada corazón tiene su voz. || EN: Hello, I am OKAPIZO. Every heart has its voice.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.ejemplo-de-voz-hombre
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN59 [P1] Conecta · Conecta no visible en Niños (nota)
- **Problema:** Conecta no debe verse ni sonar en Niños sin adulto.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Conecta no visible en Niños (nota)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: En Niños no debe aparecer Conecta sin un adulto: si suena o se ve, es un fallo de separación por edad. || EN: Connect must not appear in Children without an adult: if it shows or plays, it is an age-separation fault.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.conecta-no-visible-en-ninos-nota
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN60 [P1] SOS · Explicación SOS minimalista
- **Problema:** SOS duplicado, lista adulta repetida dos veces y números sin confirmación/país.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Explicación SOS minimalista», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Si hay una emergencia de verdad, toca el botón grande para llamar al 112 en España. Si no es una emergencia, toca Volver. || EN: If there is a real emergency, tap the big button to call 112 in Spain. If it is not an emergency, tap Back.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.explicacion-sos-minimalista
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

### AN61 [P1] SOS · Confirmación antes de llamar (regla)
- **Problema:** Llamada sin confirmación clara ni país preajustado; diálogo 911 tardío en versiones previas.
- **Estado:** sin verificar · a reverificar oído
- **Solución lista para integrar:** Una sola bocina Escuchar/Parar para «Confirmación antes de llamar (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Texto exacto / regla:** ES: Regla: antes de llamar pide confirmación clara con el número del país correcto (112 en España, nunca 911 por defecto) y opción de cancelar. Nada de listas largas en la primera pantalla. || EN: Rule: before calling it asks for clear confirmation with the correct country number (112 in Spain, never 911 by default) and a cancel option. No long lists on the first screen.
- **Entregable para Chus:** 4 archivos (ES/EN × mujer/hombre) o regla implementada + ID único ninos.confirmacion-antes-de-llamar-regla
- **Evidencia de oído exigida:** Versión >v350 + ruta + grabación/vídeo de oído en móvil real ES/EN mujer/hombre; Parar, cambio de pantalla y segundo toque sin solape/cola/chasquido.
- **Supervisión Mariangel:** Mariangel oye en móvil real la pieza exacta y da visto bueno; sin eso no se cierra.
- **Fuente:** altavoces/checklist-altavoces.csv; lote A matriz oído; lotes B-D; cinco-tareas 02/03/04

## Los 70 pictogramas Niños: texto exacto a grabar (ES/EN × mujer/hombre)
- Esenciales · Sí: ES «Sí.» / EN “Yes.”
- Esenciales · No: ES «No.» / EN “No.”
- Esenciales · Quiero: ES «Quiero.» / EN “I want.”
- Esenciales · No quiero: ES «No quiero.» / EN “I don't want.”
- Esenciales · Ayuda: ES «Necesito ayuda.» / EN “I need help.”
- Esenciales · Espera: ES «Espera, por favor.» / EN “Wait, please.”
- Esenciales · Más: ES «Quiero más.» / EN “I want more.”
- Esenciales · Terminado: ES «Ya terminé.» / EN “I'm finished.”
- Esenciales · Otra vez: ES «Otra vez, por favor.» / EN “Again, please.”
- Esenciales · Parar: ES «Para, por favor.» / EN “Stop, please.”
- Esenciales · Gracias: ES «Gracias.» / EN “Thank you.”
- Esenciales · Por favor: ES «Por favor.» / EN “Please.”
- Esenciales · Hola: ES «Hola.» / EN “Hello.”
- Esenciales · Adiós: ES «Adiós.» / EN “Goodbye.”
- Esenciales · Agua: ES «Quiero agua.» / EN “I want water.”
- Esenciales · Comer: ES «Quiero comer.» / EN “I want to eat.”
- Esenciales · Baño: ES «Quiero ir al baño.» / EN “I need the bathroom.”
- Esenciales · Descansar: ES «Quiero descansar.» / EN “I want to rest.”
- Sensaciones · Tengo frío: ES «Tengo frío.» / EN “I feel cold.”
- Sensaciones · Tengo calor: ES «Tengo calor.» / EN “I feel hot.”
- Sensaciones · Tengo hambre: ES «Tengo hambre.» / EN “I'm hungry.”
- Sensaciones · Tengo sed: ES «Tengo sed.» / EN “I'm thirsty.”
- Sensaciones · Estoy cansado: ES «Estoy cansado.» / EN “I'm tired.”
- Sensaciones · Estoy mareado: ES «Estoy mareado.» / EN “I feel dizzy.”
- Sensaciones · Me molesta el ruido: ES «Me molesta el ruido.» / EN “The noise is bothering me.”
- Sensaciones · Me molesta la luz: ES «Me molesta la luz.» / EN “The light is bothering me.”
- Sensaciones · Necesito una pausa: ES «Necesito una pausa.» / EN “I need a break.”
- Sensaciones · Me molesta la ropa: ES «Me molesta la ropa.» / EN “My clothes are bothering me.”
- Sensaciones · Me molesta el olor: ES «Me molesta el olor.» / EN “The smell is bothering me.”
- Emociones · Feliz: ES «Estoy feliz.» / EN “I feel happy.”
- Emociones · Triste: ES «Estoy triste.» / EN “I feel sad.”
- Emociones · Enfadado: ES «Estoy enfadado.» / EN “I feel angry.”
- Emociones · Asustado: ES «Tengo miedo.» / EN “I feel scared.”
- Emociones · Nervioso: ES «Estoy nervioso.» / EN “I feel nervous.”
- Emociones · Tranquilo: ES «Estoy tranquilo.» / EN “I feel calm.”
- Emociones · Frustrado: ES «Estoy frustrado.» / EN “I feel frustrated.”
- Emociones · Orgulloso: ES «Estoy orgulloso de mí.» / EN “I'm proud of myself.”
- Cuerpo y dolor · Me duele: ES «Me duele.» / EN “It hurts.”
- Cuerpo y dolor · Cabeza: ES «Me duele la cabeza.» / EN “My head hurts.”
- Cuerpo y dolor · Barriga: ES «Me duele la barriga.» / EN “My tummy hurts.”
- Cuerpo y dolor · Garganta: ES «Me duele la garganta.» / EN “My throat hurts.”
- Cuerpo y dolor · Oído: ES «Me duele el oído.» / EN “My ear hurts.”
- Cuerpo y dolor · Muela: ES «Me duele una muela.» / EN “My tooth hurts.”
- Cuerpo y dolor · Ojo: ES «Me duele un ojo.» / EN “My eye hurts.”
- Cuerpo y dolor · Pierna: ES «Me duele la pierna.» / EN “My leg hurts.”
- Cuerpo y dolor · Fiebre: ES «Tengo fiebre.» / EN “I have a fever.”
- Familia · Mi familia: ES «Mi familia.» / EN “My family.”
- Familia · Mamá: ES «Mamá.» / EN “Mum.”
- Familia · Papá: ES «Papá.» / EN “Dad.”
- Familia · Hermano: ES «Mi hermano.» / EN “My brother.”
- Familia · Hermana: ES «Mi hermana.» / EN “My sister.”
- Familia · Abuela: ES «Mi abuela.» / EN “My grandma.”
- Familia · Abuelo: ES «Mi abuelo.» / EN “My grandpa.”
- Familia · Mi persona de confianza: ES «Mi persona de confianza.» / EN “My trusted person.”
- Familia · Casa: ES «Quiero ir a casa.» / EN “I want to go home.”
- Escuela y juego · Cole: ES «Estoy en el cole.» / EN “I'm at school.”
- Escuela y juego · Maestra: ES «Maestra, necesito ayuda.» / EN “Teacher, I need help.”
- Escuela y juego · Amigo: ES «Mi amigo.» / EN “My friend.”
- Escuela y juego · Recreo: ES «Quiero salir al recreo.» / EN “I want to go out for break time.”
- Escuela y juego · Tarea: ES «Estoy haciendo la tarea.» / EN “I'm doing my homework.”
- Escuela y juego · No entiendo: ES «No entiendo.» / EN “I don't understand.”
- Escuela y juego · Jugar: ES «Quiero jugar.» / EN “I want to play.”
- Mi amigo OKAPIZO · acciones · Hola: ES «Hola.» / EN “Hello.”
- Mi amigo OKAPIZO · acciones · Repite conmigo: ES «Repite conmigo.» / EN “Repeat with me.”
- Mi amigo OKAPIZO · acciones · Otra vez: ES «Otra vez.» / EN “Again.”
- Mi amigo OKAPIZO · acciones · Tu turno: ES «Tu turno.» / EN “Your turn.”
- Mi amigo OKAPIZO · acciones · Mi turno: ES «Mi turno.» / EN “My turn.”
- Mi amigo OKAPIZO · acciones · ¡Bien!: ES «¡Bien!» / EN “Well done!”
- Mi amigo OKAPIZO · acciones · Gracias: ES «Gracias.» / EN “Thank you.”
- Mi amigo OKAPIZO · acciones · Adiós: ES «Adiós.» / EN “Goodbye.”

## Cierre
Ningún problema se marca cerrado por subirlo: se cierra cuando Mariangel lo oye en móvil real, en la versión nueva, sin repetidos, sin chasquidos y con Parar funcionando.
