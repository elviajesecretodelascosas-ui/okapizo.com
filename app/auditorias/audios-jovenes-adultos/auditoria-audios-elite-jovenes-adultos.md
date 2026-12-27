# OKAPIZO · Auditoría élite de audios — Jóvenes y Adultos separados

**Sin publicar. Cuqui resuelve; Chus sube una corrección cada vez con versión >v350 y evidencia. Nada se cierra sin oído de Mariangel en móvil real.**

## Conteo

- **Total: 93 problemas** — Jóvenes/Adolescentes 11–17: **47** · Adultos 18+: **46**.
- Inventario de control: 202 filas altavoces ES/EN Jóvenes+Adultos (102+100), 828 pruebas de oído OID (392 Adolescentes + 436 Adultos), pictogramas Jóvenes 67 y Adultos 69 en cinco-tareas 03.
- Estados honestos: verificado v350/reportado = falla; sin verificar/listos sin reflejar = **a reverificar**, no dado por bueno.

## Regla anti-repetidos y anti-chasquidos para Chus

1. Un solo reproductor singleton, token de cancelación, último toque gana, cola prohibida.
2. Una bocina por explicación/acción, ID único `espacio.área.acción.idioma.voz`; borrar capas DOM/listeners/assets viejos duplicados.
3. Nada suena solo, ni Mi amigo al responder; Escuchar ↔ Parar en el mismo botón; navegar cancela.
4. Voz natural mujer/hombre ES; inglés nativo en-GB mujer/hombre; un idioma por pantalla; voz elegida persiste y etiqueta = sonido.
5. Remasterizar todo: de-click, fundidos 8–15 ms, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, bucles Calma crossfade 3–5 s, hash/duración/medición por archivo.
6. Error nunca silencioso: mensaje + Reintentar. Caché versionada por hash para que no vuelva audio viejo.

## Textos faltantes clave ya resueltos

- Frío/calor/familia: «Tengo frío.» «Tengo calor.» «Mi familia.» / “I feel cold.” “I feel hot.” “My family.”
- Audiolibro EN no subido: “Coming soon in English.” sin reproductor español.
- Error audio: «No se pudo cargar el audio. Toca Reintentar.» / “The audio could not load. Tap Try again.”
- Seguridad Mi amigo, Calma, SOS, Conecta y ejemplos de voz: textos exactos en cada fila del CSV.
- Pictogramas, juegos E/I/R/C, rutinas, sensorial y recetas: textos exactos en altavoces, cinco-tareas y lote C; no inventar variantes al subir.


## Jóvenes/Adolescentes 11-17 (47)

### JA-01 · Motor audio · cola/solape [P0]
- **Problema:** Audio principal se antepone a pantalla y cola no cancelable; audios atrasados suenan encima de otros.
- **Estado:** Verificado v346/v350
- **Solución lista para subir:** Un solo reproductor singleton + token de cancelación por altavoz; antes de reproducir parar y liberar el anterior; quitar listeners duplicados y capas DOM viejas; ID único espacio.área.acción.idioma.voz; nada suena solo. Cola prohibida: último toque gana, los demás se descartan.
- **Texto/audio exacto o faltante:** Sin texto nuevo: cada Escuchar suena una sola vez.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-02 · Motor audio · Escuchar/Parar [P0]
- **Problema:** Escuchar no siempre pasa a Parar; no se puede detener al instante.
- **Estado:** Verificado v350
- **Solución lista para subir:** Mismo botón Escuchar/Listen ↔ Parar/Stop con estado real; Parar cancela audio y síntesis en <200 ms.
- **Texto/audio exacto o faltante:** ES «Escuchar/Parar» · EN “Listen/Stop”.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-03 · Bocinas repetidas [P0]
- **Problema:** Bocinas duplicadas/sueltas para la misma explicación en capas y pantallas viejas.
- **Estado:** Verificado v350 + reportado Mariangel 2026-12-27
- **Solución lista para subir:** Registro único de altavoces; una bocina por explicación/acción; borrar duplicados DOM y assets viejos; QA cuenta altavoces por ruta.
- **Texto/audio exacto o faltante:** Una explicación = un texto = una bocina.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-04 · Información repetida [P1]
- **Problema:** Bienvenida/misión/explicación larga se repite inline y al entrar; se escucha lo mismo varias veces.
- **Estado:** Verificado v350
- **Solución lista para subir:** Primera vez orientación completa; después frase corta; explicación completa solo al tocar Ver explicación/Escuchar; no auto-reproducir.
- **Texto/audio exacto o faltante:** Frase corta visible; texto completo desplegable = Escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-05 · Chasquidos/cortes [P0]
- **Problema:** Se escuchan muchos chasquidos; cortes al empezar/parar y en bucles.
- **Estado:** Reportado Mariangel 2026-12-27; archivo por archivo a reverificar
- **Solución lista para subir:** Remasterizar cada archivo: quitar DC/clics con de-click, recortar silencios, fundido 8–15 ms inicio/fin, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, sin clipping; bucles Calma crossfade 3–5 s; entregar hash, duración y medición por archivo.
- **Texto/audio exacto o faltante:** Todos los MP3/WAV ES/EN mujer/hombre y sonidos Calma, sin excepción.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta. Con auriculares: inicio, mitad, Parar y bucle sin clic.

### JA-06 · Voz robotizada [P0]
- **Problema:** Audios mecanizados/robotizados tipo TTS del dispositivo, no voz natural cálida.
- **Estado:** Reportado Mariangel; v338-v350
- **Solución lista para subir:** Sustituir por voz natural grabada/aprobada mujer y hombre ES; EN nativo mujer/hombre; prohibido TTS dispositivo en final.
- **Texto/audio exacto o faltante:** Ejemplo identidad: ES «Hola, soy OKAPIZO. Cada corazón tiene su voz.» EN “Hello, I am OKAPIZO. Every heart has its own voice.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-07 · Voz contradictoria [P0]
- **Problema:** Woman marcado y suena Man; voz elegida no persiste entre pantallas/perfiles.
- **Estado:** Verificado v346/v350
- **Solución lista para subir:** Una fuente de verdad voz por perfil/espacio; etiqueta y archivo deben coincidir; persistir y aplicar a Mi amigo, pictogramas, Calma, juegos y audiolibros.
- **Texto/audio exacto o faltante:** ES «Voz de mujer / Voz de hombre» · EN “Woman’s voice / Man’s voice”.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-08 · Idioma mezclado [P0]
- **Problema:** EN con español visible/audible y ES con inglés de fondo; Mi amigo responde idioma equivocado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Un idioma por pantalla y audio; diccionario ES/EN lote A; QA bloquea mezcla salvo nombres propios.
- **Texto/audio exacto o faltante:** Todo ES en ES; todo EN nativo en EN.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-09 · Inglés nativo sin evidencia [P1]
- **Problema:** Inglés nativo mujer/hombre sin prueba de oído completa.
- **Estado:** Sin verificar: matriz OID pendiente
- **Solución lista para subir:** Grabar/seleccionar pareja nativa en-GB única; completar matriz OID de este espacio antes de cerrar.
- **Texto/audio exacto o faltante:** Textos EN exactos en matriz OID y diccionario lote A.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-10 · Cambio idioma [P1]
- **Problema:** Cambiar idioma en juegos expulsa de partida y puede repetir explicación.
- **Estado:** Verificado lote A
- **Solución lista para subir:** Cambiar idioma conserva ruta, partida, frase y posición; detiene audio anterior sin cola; no reanuda solo.
- **Texto/audio exacto o faltante:** Misma partida, nuevo idioma solo al tocar Escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-11 · Navegación/capas viejas [P0]
- **Problema:** Al navegar o cambiar espacio queda audio de capa vieja sonando de fondo.
- **Estado:** Verificado v346-v350
- **Solución lista para subir:** Un solo reproductor singleton + token de cancelación por altavoz; antes de reproducir parar y liberar el anterior; quitar listeners duplicados y capas DOM viejas; ID único espacio.área.acción.idioma.voz; nada suena solo. Dispose al salir de ruta/espacio.
- **Texto/audio exacto o faltante:** Silencio al navegar hasta tocar Escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-12 · Volumen desigual [P2]
- **Problema:** Saltos de volumen entre explicación, pictograma, Calma, juego y audiolibro obligan a reajustar.
- **Estado:** A reverificar archivo por archivo
- **Solución lista para subir:** Remasterizar cada archivo: quitar DC/clics con de-click, recortar silencios, fundido 8–15 ms inicio/fin, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, sin clipping; bucles Calma crossfade 3–5 s; entregar hash, duración y medición por archivo. Calma inicio bajo con fundido y máximo interno limitado.
- **Texto/audio exacto o faltante:** Nivel parejo en todo el espacio.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-13 · Error silencioso [P1]
- **Problema:** Si audio falla queda Loading/silencio sin explicación ni Reintentar.
- **Estado:** Verificado audiolibros/Calma v350
- **Solución lista para subir:** Estado real Cargando/Reproduciendo/Pausa/Error; error visible + Reintentar; nunca bocina muda sin aviso.
- **Texto/audio exacto o faltante:** ES «No se pudo cargar el audio. Toca Reintentar.» EN “The audio could not load. Tap Try again.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-14 · Caché/versión vieja [P0]
- **Problema:** Caché sirve versión anterior y reaparecen audios/bocinas repetidos.
- **Estado:** Verificado v338-v350
- **Solución lista para subir:** Versionar assets con hash, invalidar caché al actualizar, mostrar versión en Ajustes y forzar app nueva sin residuos.
- **Texto/audio exacto o faltante:** Sin texto: evidencia con versión >v350 visible.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-15 · Mi amigo · explicación [P1]
- **Problema:** Explicación/ayuda sin verificar de oído y diálogo cortado.
- **Estado:** Sin verificar
- **Solución lista para subir:** Un solo reproductor singleton + token de cancelación por altavoz; antes de reproducir parar y liberar el anterior; quitar listeners duplicados y capas DOM viejas; ID único espacio.área.acción.idioma.voz; nada suena solo. Diálogo completo visible con avatar y Enviar.
- **Texto/audio exacto o faltante:** ES «Cuéntame qué necesitas y te ayudo paso a paso. Puedes escribir o hablar por el micrófono.» EN “Tell me what you need and I will help you step by step. You can type or use the microphone.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-16 · Mi amigo · respuesta repetida/genérica [P0]
- **Problema:** Respuestas genéricas iguales para hambre/miedo/ruido/dolor y a veces idioma equivocado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Respuesta específica por idea del lote B, una sola vez, con pictograma y acción; nunca repetir explicación completa.
- **Texto/audio exacto o faltante:** Ej. ES «Busca una manta o una chaqueta. Si sigues con frío, díselo a tu adulto de confianza.» Adultos: «persona de confianza». EN equivalente nativo lote B.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-17 · Mi amigo · autolectura [P0]
- **Problema:** La regla antigua lee respuesta automáticamente al llegar: repite y puede solapar.
- **Estado:** Contradicción detectada en altavoces vs nada suena solo
- **Solución lista para subir:** No auto-leer: mostrar respuesta y Escuchar/Parar; solo suena si la persona toca.
- **Texto/audio exacto o faltante:** Botón ES «Escuchar respuesta/Parar» EN “Listen to reply/Stop”.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-18 · Mi amigo · seguridad [P0]
- **Problema:** Seguridad ante daño sin protocolo claro y en idioma equivocado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Texto lectura fácil lote B + Persona de confianza + SOS grande; nunca llamada automática.
- **Texto/audio exacto o faltante:** ES «Te creo. No es tu culpa. Busca ahora a un adulto de confianza y cuéntaselo. Si estás en peligro ahora, toca SOS.» EN “I believe you. It is not your fault. Find a trusted adult now and tell them. If you are in danger right now, tap SOS.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-19 · Pictogramas · cada uno [P0]
- **Problema:** Pictogramas ambiguos, escondidos tras Mi voz y sin voz confirmada; herramienta principal no verbal falla.
- **Estado:** Verificado v350: Sin verificar; solo 20 ambiguos v350
- **Solución lista para subir:** Acceso directo protagonista; cada pictograma dice solo su frase exacta una vez; categorías/frase/favoritos; inventario completo cinco-tareas 03.
- **Texto/audio exacto o faltante:** Frases exactas ES/EN en checklist-pictogramas.csv; ej. «Quiero agua.» / “I want water.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-20 · Pictogramas · frío/calor/familia [P0]
- **Problema:** Tengo frío, Tengo calor y Mi familia sin audio verificado/reflejado.
- **Estado:** Falla/listos sin reflejar
- **Solución lista para subir:** Agregar/reflejar audios ES/EN mujer/hombre y probar en móvil.
- **Texto/audio exacto o faltante:** ES «Tengo frío.» «Tengo calor.» «Mi familia.» EN “I feel cold.” “I feel hot.” “My family.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-21 · Pictogramas · frase completa [P1]
- **Problema:** Frase construida puede repetir palabras, solapar o anteponer nombre de pantalla.
- **Estado:** Sin verificar
- **Solución lista para subir:** Leer frase completa en orden una sola vez; tocar otro pictograma cancela; Escuchar frase ↔ Parar.
- **Texto/audio exacto o faltante:** Solo la frase construida, sin título de pantalla.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-22 · Pictogramas · Volver [P1]
- **Problema:** Volver no sale y puede dejar audio/sonido anterior.
- **Estado:** Verificado v350
- **Solución lista para subir:** Volver vuelve al inicio del espacio y cancela audio; sin confirmación sonora automática.
- **Texto/audio exacto o faltante:** Sin audio al volver.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-23 · Calma · Explicación Calma [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Elige un sonido o una respiración guiada. Nada suena solo: empieza cuando tú tocas y se para cuando tú tocas Parar.» EN “Choose a sound or guided breathing. Nothing plays on its own: it starts when you tap and stops when you tap Stop.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-24 · Calma · Respiración guiada [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Respira conmigo. Inspira despacio… y suelta el aire despacio. Otra vez, a tu ritmo.» EN “Breathe with me. Breathe in slowly… and let the air out slowly. Again, at your own pace.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-25 · Calma · Sonido Océano [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Océano: olas suaves que van y vienen. Toca Parar cuando quieras.» EN “Ocean: gentle waves coming and going. Tap Stop whenever you want.” + bucle sin voz encima.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-26 · Calma · Sonido Lluvia [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Lluvia suave y constante, sin truenos. Toca Parar cuando quieras.» EN “Soft, steady rain, with no thunder. Tap Stop whenever you want.” + bucle.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-27 · Calma · Sonido Bosque [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Bosque tranquilo: aire entre las hojas. Toca Parar cuando quieras.» EN “A quiet forest: air moving through the leaves. Tap Stop whenever you want.” + bucle.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-28 · Calma · Sonido Música suave [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Música suave, sin palabras. Toca Parar cuando quieras.» EN “Soft music, with no words. Tap Stop whenever you want.” + bucle.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-29 · Calma · Temporizador terminado [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Ya terminó tu tiempo de calma. ¿Quieres seguir un poco más o volver?» EN “Your calm time has finished. Would you like to continue a little longer or go back?”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-30 · Juegos · explicación general repetida [P1]
- **Problema:** Explicación general + explicación de cada juego repiten información y bocinas.
- **Estado:** Verificado diseño v350
- **Solución lista para subir:** General solo frase corta; explicación completa únicamente en cada juego antes de jugar.
- **Texto/audio exacto o faltante:** ES «Estos son tus juegos, solo de tu espacio. Antes de jugar, toca Escuchar y te explico qué harás y para qué sirve.» EN nativo equivalente.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-31 · Juegos · Ruta del corazón [P1]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Sin verificar de oído
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Recorre una ruta y elige en cada paso qué te ayuda. Sirve para practicar decisiones y pedir ayuda en la vida real.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-32 · Juegos · Construye tu mundo [P1]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Sin verificar de oído
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Construye tu espacio ideal eligiendo lo que te hace sentir bien. Sirve para conocer tus gustos y necesidades sensoriales.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-33 · Juegos · Reto de lógica [P1]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Sin verificar de oído
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Resuelve retos de lógica paso a paso. Sirve para entrenar la mente y ganar confianza resolviendo problemas.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-34 · Juegos · Misión autonomía [P1]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Sin verificar de oído
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Completa misiones de la vida diaria: preparar tu mochila, tu merienda o tu salida. Sirve para ganar independencia paso a paso.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-35 · Juegos · estrellas/toasts [P1]
- **Problema:** Estrellas antes de jugar, suman por escuchar y toasts solapados tapan/repiten.
- **Estado:** Verificado v350
- **Solución lista para subir:** Estrella solo al completar acción/ronda una vez; un toast a la vez sin audio automático; contador propio por juego.
- **Texto/audio exacto o faltante:** Cierre solo al completar; sin sonido por abrir/escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-36 · Juegos · Volver [P0]
- **Problema:** Volver elimina recuadro/no vuelve y puede dejar audio.
- **Estado:** Falla reportada
- **Solución lista para subir:** Volver vuelve a lista del espacio, cancela audio, sin confirmación sonora.
- **Texto/audio exacto o faltante:** Sin audio automático al volver.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-37 · Rutinas [P1]
- **Problema:** Rutinas sin pasos; explicación promete paso a paso y da una frase.
- **Estado:** Verificado v350
- **Solución lista para subir:** Pasos numerados con pictograma, Escuchar/Parar por paso y rutina completa sin repetir explicación.
- **Texto/audio exacto o faltante:** ES «Tu rutina paso a paso. Toca Escuchar en cada paso y marca Hecho cuando lo termines.» Ej. «Paso uno: lávate las manos.» EN nativo.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-38 · Perfil sensorial [P1]
- **Problema:** Sensorial promete campos/compartir y solo interruptores; resumen no verificado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Campos reales, guardar/compartir con consentimiento y resumen leído solo al tocar Escuchar antes de guardar.
- **Texto/audio exacto o faltante:** ES «Cuéntanos qué sonidos, luces, texturas y sabores te sientan bien o mal. OKAPIZO usará esto para adaptar Calma, Rutinas y Recetas.» EN nativo.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-39 · Recetas · explicación/pasos/alergias [P1]
- **Problema:** Recetas sin tiempo/alérgenos/supervisión claros; pasos sin verificar y riesgo de salto automático.
- **Estado:** Verificado v350
- **Solución lista para subir:** Un paso cada vez, cantidades claras, Escuchar repite ese paso, nunca salta solo; alergias antes de empezar.
- **Texto/audio exacto o faltante:** ES «Recetas sencillas para empezar: snacks y platos fáciles, paso a paso y sin mezclar sabores si no quieres.» Aviso: «Revisa los ingredientes por si hay alergias.» EN nativo.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-40 · Audiolibros · explicación [P0]
- **Problema:** Explicación audiolibros con falla y tarjeta sin edad/voz/botón claro.
- **Estado:** Falla reportada
- **Solución lista para subir:** Tarjeta completa edad/idioma/voz/duración real/botón; explicación una sola bocina.
- **Texto/audio exacto o faltante:** ES «Aquí están los audiolibros de tu edad, completos y gratis. Elige voz de mujer o de hombre y toca Escuchar.» EN “Here are the audiobooks for your age, complete and free. Choose a woman’s or a man’s voice and tap Listen.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-41 · Audiolibro libro 2 [P0]
- **Problema:** «OKAPIZO. No me callo más: mi voz también cuenta» ES mujer/hombre 0:00 Loading, no suena.
- **Estado:** Verificado v350
- **Solución lista para subir:** Diagnosticar archivo/ruta/codec; un audio continuo, duración real, pausa/±15 s, cambiar voz conserva minuto, sin Capítulo hablado ni chasquidos.
- **Texto/audio exacto o faltante:** Apertura título/créditos y cierre mensaje final + crédito completo, nada después; texto canónico aprobado.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-42 · Audiolibro Ciudad puente [P0]
- **Problema:** «La ciudad donde nadie sobra» en Jóvenes con falla reportada y posible duplicación con Familia.
- **Estado:** Falla reportada
- **Solución lista para subir:** Mostrar como puente desde 9 años sin duplicar reproductor/bocina; mismo archivo continuo verificado.
- **Texto/audio exacto o faltante:** Un solo reproductor por título/idioma/voz.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-43 · Audiolibros · inglés falso [P0]
- **Problema:** EN abre reproductor español aunque audiolibro EN no está subido.
- **Estado:** Verificado v350
- **Solución lista para subir:** EN: tarjeta Coming soon sin reproductor español; subir solo tras grabación nativa y aprobación oído.
- **Texto/audio exacto o faltante:** EN “Coming soon in English.” ES «Próximamente en inglés.»
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-44 · SOS [P0]
- **Problema:** SOS duplicado, lista repetida, persona confianza abre bienvenida, sin consejo por problema, 911 tardío.
- **Estado:** Verificado v350
- **Solución lista para subir:** Un SOS, una lista, consejo por problema con Escuchar/Parar, España 112 primero, confirmación sin bloquear emergencia.
- **Texto/audio exacto o faltante:** ES «SOS es para una emergencia de verdad. Toca el botón grande y confirma para llamar al 112.» EN “SOS is for a real emergency. Tap the big button and confirm to call 112.” Consejos lote D.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-45 · Conecta Jóvenes [P0]
- **Problema:** Conecta abre bienvenida, re-pide datos y mezcla edades; conflicto: lote D solo 18+ vs orientación antigua adolescentes.
- **Estado:** Verificado v350; decisión a reverificar
- **Solución lista para subir:** No abrir chat adolescente hasta decisión Darwin/Mariangel; si solo 18+, aviso claro sin bienvenida ni datos. Si se autoriza grupo seguro, directo con código y adulto acepta.
- **Texto/audio exacto o faltante:** ES «Conecta es solo para mayores de 18 años.» EN “Conecta is only for people aged 18 and over.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-46 · Configuración · ejemplos voz [P1]
- **Problema:** Ejemplos mujer/hombre sin verificar; pueden sonar misma identidad o robot.
- **Estado:** Sin verificar
- **Solución lista para subir:** Dos identidades naturales diferenciadas ES y nativas EN; ejemplo detiene audio anterior.
- **Texto/audio exacto o faltante:** ES «Hola, soy OKAPIZO. Cada corazón tiene su voz.» EN “Hello, I am OKAPIZO. Every heart has its own voice.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### JA-47 · Misión/por qué okapi [P1]
- **Problema:** Misión larga repetida inline sin lectura fácil ni explicación okapi.
- **Estado:** Verificado v350
- **Solución lista para subir:** Lectura fácil desplegable + Escuchar una vez; no repetir en cada pantalla.
- **Texto/audio exacto o faltante:** Texto exacto lote D ES/EN: okapi real, único y diferente; ser diferente no es ser menos.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.


## Adultos 18+ (46)

### AA-01 · Motor audio · cola/solape [P0]
- **Problema:** Audio principal se antepone a pantalla y cola no cancelable; audios atrasados suenan encima de otros.
- **Estado:** Verificado v346/v350
- **Solución lista para subir:** Un solo reproductor singleton + token de cancelación por altavoz; antes de reproducir parar y liberar el anterior; quitar listeners duplicados y capas DOM viejas; ID único espacio.área.acción.idioma.voz; nada suena solo. Cola prohibida: último toque gana, los demás se descartan.
- **Texto/audio exacto o faltante:** Sin texto nuevo: cada Escuchar suena una sola vez.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-02 · Motor audio · Escuchar/Parar [P0]
- **Problema:** Escuchar no siempre pasa a Parar; no se puede detener al instante.
- **Estado:** Verificado v350
- **Solución lista para subir:** Mismo botón Escuchar/Listen ↔ Parar/Stop con estado real; Parar cancela audio y síntesis en <200 ms.
- **Texto/audio exacto o faltante:** ES «Escuchar/Parar» · EN “Listen/Stop”.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-03 · Bocinas repetidas [P0]
- **Problema:** Bocinas duplicadas/sueltas para la misma explicación en capas y pantallas viejas.
- **Estado:** Verificado v350 + reportado Mariangel 2026-12-27
- **Solución lista para subir:** Registro único de altavoces; una bocina por explicación/acción; borrar duplicados DOM y assets viejos; QA cuenta altavoces por ruta.
- **Texto/audio exacto o faltante:** Una explicación = un texto = una bocina.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-04 · Información repetida [P1]
- **Problema:** Bienvenida/misión/explicación larga se repite inline y al entrar; se escucha lo mismo varias veces.
- **Estado:** Verificado v350
- **Solución lista para subir:** Primera vez orientación completa; después frase corta; explicación completa solo al tocar Ver explicación/Escuchar; no auto-reproducir.
- **Texto/audio exacto o faltante:** Frase corta visible; texto completo desplegable = Escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-05 · Chasquidos/cortes [P0]
- **Problema:** Se escuchan muchos chasquidos; cortes al empezar/parar y en bucles.
- **Estado:** Reportado Mariangel 2026-12-27; archivo por archivo a reverificar
- **Solución lista para subir:** Remasterizar cada archivo: quitar DC/clics con de-click, recortar silencios, fundido 8–15 ms inicio/fin, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, sin clipping; bucles Calma crossfade 3–5 s; entregar hash, duración y medición por archivo.
- **Texto/audio exacto o faltante:** Todos los MP3/WAV ES/EN mujer/hombre y sonidos Calma, sin excepción.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta. Con auriculares: inicio, mitad, Parar y bucle sin clic.

### AA-06 · Voz robotizada [P0]
- **Problema:** Audios mecanizados/robotizados tipo TTS del dispositivo, no voz natural cálida.
- **Estado:** Reportado Mariangel; v338-v350
- **Solución lista para subir:** Sustituir por voz natural grabada/aprobada mujer y hombre ES; EN nativo mujer/hombre; prohibido TTS dispositivo en final.
- **Texto/audio exacto o faltante:** Ejemplo identidad: ES «Hola, soy OKAPIZO. Cada corazón tiene su voz.» EN “Hello, I am OKAPIZO. Every heart has its own voice.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-07 · Voz contradictoria [P0]
- **Problema:** Woman marcado y suena Man; voz elegida no persiste entre pantallas/perfiles.
- **Estado:** Verificado v346/v350
- **Solución lista para subir:** Una fuente de verdad voz por perfil/espacio; etiqueta y archivo deben coincidir; persistir y aplicar a Mi amigo, pictogramas, Calma, juegos y audiolibros.
- **Texto/audio exacto o faltante:** ES «Voz de mujer / Voz de hombre» · EN “Woman’s voice / Man’s voice”.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-08 · Idioma mezclado [P0]
- **Problema:** EN con español visible/audible y ES con inglés de fondo; Mi amigo responde idioma equivocado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Un idioma por pantalla y audio; diccionario ES/EN lote A; QA bloquea mezcla salvo nombres propios.
- **Texto/audio exacto o faltante:** Todo ES en ES; todo EN nativo en EN.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-09 · Inglés nativo sin evidencia [P1]
- **Problema:** Inglés nativo mujer/hombre sin prueba de oído completa.
- **Estado:** Sin verificar: matriz OID pendiente
- **Solución lista para subir:** Grabar/seleccionar pareja nativa en-GB única; completar matriz OID de este espacio antes de cerrar.
- **Texto/audio exacto o faltante:** Textos EN exactos en matriz OID y diccionario lote A.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-10 · Cambio idioma [P1]
- **Problema:** Cambiar idioma en juegos expulsa de partida y puede repetir explicación.
- **Estado:** Verificado lote A
- **Solución lista para subir:** Cambiar idioma conserva ruta, partida, frase y posición; detiene audio anterior sin cola; no reanuda solo.
- **Texto/audio exacto o faltante:** Misma partida, nuevo idioma solo al tocar Escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-11 · Navegación/capas viejas [P0]
- **Problema:** Al navegar o cambiar espacio queda audio de capa vieja sonando de fondo.
- **Estado:** Verificado v346-v350
- **Solución lista para subir:** Un solo reproductor singleton + token de cancelación por altavoz; antes de reproducir parar y liberar el anterior; quitar listeners duplicados y capas DOM viejas; ID único espacio.área.acción.idioma.voz; nada suena solo. Dispose al salir de ruta/espacio.
- **Texto/audio exacto o faltante:** Silencio al navegar hasta tocar Escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-12 · Volumen desigual [P2]
- **Problema:** Saltos de volumen entre explicación, pictograma, Calma, juego y audiolibro obligan a reajustar.
- **Estado:** A reverificar archivo por archivo
- **Solución lista para subir:** Remasterizar cada archivo: quitar DC/clics con de-click, recortar silencios, fundido 8–15 ms inicio/fin, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, sin clipping; bucles Calma crossfade 3–5 s; entregar hash, duración y medición por archivo. Calma inicio bajo con fundido y máximo interno limitado.
- **Texto/audio exacto o faltante:** Nivel parejo en todo el espacio.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-13 · Error silencioso [P1]
- **Problema:** Si audio falla queda Loading/silencio sin explicación ni Reintentar.
- **Estado:** Verificado audiolibros/Calma v350
- **Solución lista para subir:** Estado real Cargando/Reproduciendo/Pausa/Error; error visible + Reintentar; nunca bocina muda sin aviso.
- **Texto/audio exacto o faltante:** ES «No se pudo cargar el audio. Toca Reintentar.» EN “The audio could not load. Tap Try again.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-14 · Caché/versión vieja [P0]
- **Problema:** Caché sirve versión anterior y reaparecen audios/bocinas repetidos.
- **Estado:** Verificado v338-v350
- **Solución lista para subir:** Versionar assets con hash, invalidar caché al actualizar, mostrar versión en Ajustes y forzar app nueva sin residuos.
- **Texto/audio exacto o faltante:** Sin texto: evidencia con versión >v350 visible.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-15 · Mi amigo · explicación [P1]
- **Problema:** Explicación/ayuda sin verificar de oído y diálogo cortado.
- **Estado:** Sin verificar
- **Solución lista para subir:** Un solo reproductor singleton + token de cancelación por altavoz; antes de reproducir parar y liberar el anterior; quitar listeners duplicados y capas DOM viejas; ID único espacio.área.acción.idioma.voz; nada suena solo. Diálogo completo visible con avatar y Enviar.
- **Texto/audio exacto o faltante:** ES «Cuéntame qué necesitas y te ayudo paso a paso. Puedes escribir o hablar por el micrófono.» EN “Tell me what you need and I will help you step by step. You can type or use the microphone.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-16 · Mi amigo · respuesta repetida/genérica [P0]
- **Problema:** Respuestas genéricas iguales para hambre/miedo/ruido/dolor y a veces idioma equivocado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Respuesta específica por idea del lote B, una sola vez, con pictograma y acción; nunca repetir explicación completa.
- **Texto/audio exacto o faltante:** Ej. ES «Busca una manta o una chaqueta. Si sigues con frío, díselo a tu adulto de confianza.» Adultos: «persona de confianza». EN equivalente nativo lote B.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-17 · Mi amigo · autolectura [P0]
- **Problema:** La regla antigua lee respuesta automáticamente al llegar: repite y puede solapar.
- **Estado:** Contradicción detectada en altavoces vs nada suena solo
- **Solución lista para subir:** No auto-leer: mostrar respuesta y Escuchar/Parar; solo suena si la persona toca.
- **Texto/audio exacto o faltante:** Botón ES «Escuchar respuesta/Parar» EN “Listen to reply/Stop”.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-18 · Mi amigo · seguridad [P0]
- **Problema:** Seguridad ante daño sin protocolo claro y en idioma equivocado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Texto lectura fácil lote B + Persona de confianza + SOS grande; nunca llamada automática.
- **Texto/audio exacto o faltante:** ES «Te creo. No es tu culpa. Busca ahora a un adulto de confianza y cuéntaselo. Si estás en peligro ahora, toca SOS.» EN “I believe you. It is not your fault. Find a trusted adult now and tell them. If you are in danger right now, tap SOS.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-19 · Pictogramas · cada uno [P0]
- **Problema:** Pictogramas ambiguos, escondidos tras Mi voz y sin voz confirmada; herramienta principal no verbal falla.
- **Estado:** Verificado v350: Falla reportada: pictogramas Adultos sin voz (69)
- **Solución lista para subir:** Acceso directo protagonista; cada pictograma dice solo su frase exacta una vez; categorías/frase/favoritos; inventario completo cinco-tareas 03.
- **Texto/audio exacto o faltante:** Frases exactas ES/EN en checklist-pictogramas.csv; ej. «Quiero agua.» / “I want water.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-20 · Pictogramas · frío/calor/familia [P0]
- **Problema:** Tengo frío, Tengo calor y Mi familia sin audio verificado/reflejado.
- **Estado:** Falla/listos sin reflejar
- **Solución lista para subir:** Agregar/reflejar audios ES/EN mujer/hombre y probar en móvil.
- **Texto/audio exacto o faltante:** ES «Tengo frío.» «Tengo calor.» «Mi familia.» EN “I feel cold.” “I feel hot.” “My family.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-21 · Pictogramas · frase completa [P1]
- **Problema:** Frase construida puede repetir palabras, solapar o anteponer nombre de pantalla.
- **Estado:** Sin verificar
- **Solución lista para subir:** Leer frase completa en orden una sola vez; tocar otro pictograma cancela; Escuchar frase ↔ Parar.
- **Texto/audio exacto o faltante:** Solo la frase construida, sin título de pantalla.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-22 · Pictogramas · Volver [P1]
- **Problema:** Volver no sale y puede dejar audio/sonido anterior.
- **Estado:** Verificado v350
- **Solución lista para subir:** Volver vuelve al inicio del espacio y cancela audio; sin confirmación sonora automática.
- **Texto/audio exacto o faltante:** Sin audio al volver.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-23 · Calma · Explicación Calma [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Elige un sonido o una respiración guiada. Nada suena solo: empieza cuando tú tocas y se para cuando tú tocas Parar.» EN “Choose a sound or guided breathing. Nothing plays on its own: it starts when you tap and stops when you tap Stop.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-24 · Calma · Respiración guiada [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Respira conmigo. Inspira despacio… y suelta el aire despacio. Otra vez, a tu ritmo.» EN “Breathe with me. Breathe in slowly… and let the air out slowly. Again, at your own pace.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-25 · Calma · Sonido Océano [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Océano: olas suaves que van y vienen. Toca Parar cuando quieras.» EN “Ocean: gentle waves coming and going. Tap Stop whenever you want.” + bucle sin voz encima.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-26 · Calma · Sonido Lluvia [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Lluvia suave y constante, sin truenos. Toca Parar cuando quieras.» EN “Soft, steady rain, with no thunder. Tap Stop whenever you want.” + bucle.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-27 · Calma · Sonido Bosque [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Bosque tranquilo: aire entre las hojas. Toca Parar cuando quieras.» EN “A quiet forest: air moving through the leaves. Tap Stop whenever you want.” + bucle.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-28 · Calma · Sonido Música suave [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Música suave, sin palabras. Toca Parar cuando quieras.» EN “Soft music, with no words. Tap Stop whenever you want.” + bucle.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-29 · Calma · Temporizador terminado [P0]
- **Problema:** Calma inalcanzable debajo del inicio y audio con falla reportada; estado activo/Parar no claro.
- **Estado:** Falla reportada altavoces
- **Solución lista para subir:** Pantalla propia; un sonido a la vez, activo marcado, Parar visible sin scroll, salir cancela, bucle crossfade sin chasquido.
- **Texto/audio exacto o faltante:** ES «Ya terminó tu tiempo de calma. ¿Quieres seguir un poco más o volver?» EN “Your calm time has finished. Would you like to continue a little longer or go back?”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-30 · Juegos · explicación general repetida [P1]
- **Problema:** Explicación general + explicación de cada juego repiten información y bocinas.
- **Estado:** Verificado diseño v350
- **Solución lista para subir:** General solo frase corta; explicación completa únicamente en cada juego antes de jugar.
- **Texto/audio exacto o faltante:** ES «Estos son tus juegos, solo de tu espacio. Antes de jugar, toca Escuchar y te explico qué harás y para qué sirve.» EN nativo equivalente.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-31 · Juegos · Jardín interior [P0]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Falla reportada Jardín/Ciudad
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Cuida tu jardín interior: elige luz, agua y descanso para cada planta según lo que necesita. Sirve para practicar el autocuidado y reconocer tu energía.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-32 · Juegos · Ciudad tranquila [P0]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Falla reportada Jardín/Ciudad
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Recorre la ciudad con calma: cruza seguro, baja el ruido y pide ayuda cuando la necesites. Sirve para moverte por la calle con más seguridad y confianza.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-33 · Juegos · Crucigrama con alma [P1]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Sin verificar de oído
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Completa el crucigrama con palabras de calma y fortaleza. Sirve para ejercitar la memoria y el lenguaje a tu ritmo.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-34 · Juegos · Ruta de energía [P1]
- **Problema:** Altavoces explicación/instrucción/respuesta/cierre sin verificar o con falla; toque puede quedar sin respuesta.
- **Estado:** Verificado v350 toque sin respuesta; Sin verificar de oído
- **Solución lista para subir:** 4 altavoces únicos E/I/R/C ES/EN mujer/hombre; cada toque: qué hiciste + valoración + solución + qué sigue, una vez sin solape.
- **Texto/audio exacto o faltante:** ES «Organiza tu día según tu energía: qué hacer, qué aplazar y cuándo descansar. Sirve para cuidar tu batería personal sin culpa.» Instrucción, respuesta por opción y cierre exactos en altavoces/lote C.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-35 · Juegos · estrellas/toasts [P1]
- **Problema:** Estrellas antes de jugar, suman por escuchar y toasts solapados tapan/repiten.
- **Estado:** Verificado v350
- **Solución lista para subir:** Estrella solo al completar acción/ronda una vez; un toast a la vez sin audio automático; contador propio por juego.
- **Texto/audio exacto o faltante:** Cierre solo al completar; sin sonido por abrir/escuchar.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-36 · Juegos · Volver [P0]
- **Problema:** Volver elimina recuadro/no vuelve y puede dejar audio.
- **Estado:** Falla reportada
- **Solución lista para subir:** Volver vuelve a lista del espacio, cancela audio, sin confirmación sonora.
- **Texto/audio exacto o faltante:** Sin audio automático al volver.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-37 · Rutinas [P1]
- **Problema:** Rutinas sin pasos; explicación promete paso a paso y da una frase.
- **Estado:** Verificado v350
- **Solución lista para subir:** Pasos numerados con pictograma, Escuchar/Parar por paso y rutina completa sin repetir explicación.
- **Texto/audio exacto o faltante:** ES «Tu rutina paso a paso. Toca Escuchar en cada paso y marca Hecho cuando lo termines.» Ej. «Paso uno: lávate las manos.» EN nativo.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-38 · Perfil sensorial [P1]
- **Problema:** Sensorial promete campos/compartir y solo interruptores; resumen no verificado.
- **Estado:** Verificado v350
- **Solución lista para subir:** Campos reales, guardar/compartir con consentimiento y resumen leído solo al tocar Escuchar antes de guardar.
- **Texto/audio exacto o faltante:** ES «Cuéntanos qué sonidos, luces, texturas y sabores te sientan bien o mal. OKAPIZO usará esto para adaptar Calma, Rutinas y Recetas.» EN nativo.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-39 · Recetas · explicación/pasos/alergias [P1]
- **Problema:** Recetas sin tiempo/alérgenos/supervisión claros; pasos sin verificar y riesgo de salto automático.
- **Estado:** Verificado v350
- **Solución lista para subir:** Un paso cada vez, cantidades claras, Escuchar repite ese paso, nunca salta solo; alergias antes de empezar.
- **Texto/audio exacto o faltante:** ES «Recetas un poco más completas que las de adolescentes, pero sencillas y rápidas, sin mezclar si no quieres.» Aviso: «Revisa los ingredientes por si hay alergias.» EN nativo.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-40 · Audiolibros · explicación [P0]
- **Problema:** Explicación audiolibros con falla y tarjeta sin edad/voz/botón claro.
- **Estado:** Falla reportada
- **Solución lista para subir:** Tarjeta completa edad/idioma/voz/duración real/botón; explicación una sola bocina.
- **Texto/audio exacto o faltante:** ES «Aquí están los audiolibros de tu edad, completos y gratis. Elige voz de mujer o de hombre y toca Escuchar.» EN “Here are the audiobooks for your age, complete and free. Choose a woman’s or a man’s voice and tap Listen.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-41 · Audiolibro libro 3 [P0]
- **Problema:** «Dejé de fingir normal» ES mujer/hombre 0:00 Loading, duración inestable, no suena.
- **Estado:** Verificado v350
- **Solución lista para subir:** Diagnosticar archivo/ruta/codec; un audio continuo, duración real única tarjeta=reproductor, pausa/±15 s, cambiar voz conserva minuto, sin chasquidos.
- **Texto/audio exacto o faltante:** Apertura título/créditos y cierre mensaje final + crédito completo, nada después.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-42 · Audiolibros · inglés falso [P0]
- **Problema:** EN abre reproductor español aunque audiolibro EN no está subido.
- **Estado:** Verificado v350
- **Solución lista para subir:** EN: tarjeta Coming soon sin reproductor español; subir solo tras grabación nativa y aprobación oído.
- **Texto/audio exacto o faltante:** EN “Coming soon in English.” ES «Próximamente en inglés.»
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-43 · SOS [P0]
- **Problema:** SOS duplicado, lista repetida, persona confianza abre bienvenida, sin consejo por problema, 911 tardío.
- **Estado:** Verificado v350
- **Solución lista para subir:** Un SOS, una lista, consejo por problema con Escuchar/Parar, España 112 primero, confirmación sin bloquear emergencia.
- **Texto/audio exacto o faltante:** ES «SOS es para una emergencia de verdad. Toca el botón grande y confirma para llamar al 112.» EN “SOS is for a real emergency. Tap the big button and confirm to call 112.” Consejos lote D.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-44 · Conecta Adultos 18+ [P0]
- **Problema:** Conecta abre bienvenida, re-pide datos y mezcla Familia.
- **Estado:** Verificado v350
- **Solución lista para subir:** Directo 18+, sin re-pedir datos, una sección por pantalla, SOS no tapa botones.
- **Texto/audio exacto o faltante:** ES «Conecta con otras familias y personas adultas de OKAPIZO, a tu ritmo y con respeto.» EN “Connect with other OKAPIZO families and adults, at your pace and with respect.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-45 · Configuración · ejemplos voz [P1]
- **Problema:** Ejemplos mujer/hombre sin verificar; pueden sonar misma identidad o robot.
- **Estado:** Sin verificar
- **Solución lista para subir:** Dos identidades naturales diferenciadas ES y nativas EN; ejemplo detiene audio anterior.
- **Texto/audio exacto o faltante:** ES «Hola, soy OKAPIZO. Cada corazón tiene su voz.» EN “Hello, I am OKAPIZO. Every heart has its own voice.”
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.

### AA-46 · Misión/por qué okapi [P1]
- **Problema:** Misión larga repetida inline sin lectura fácil ni explicación okapi.
- **Estado:** Verificado v350
- **Solución lista para subir:** Lectura fácil desplegable + Escuchar una vez; no repetir en cada pantalla.
- **Texto/audio exacto o faltante:** Texto exacto lote D ES/EN: okapi real, único y diferente; ser diferente no es ser menos.
- **Evidencia oído Mariangel:** Versión >v350 en móvil real sin caché: ES mujer/hombre y EN nativo mujer/hombre, Escuchar completo una vez, Parar a mitad, tocar otro altavoz y navegar sin cola/solape; Mariangel oye y aprueba esa pieza exacta.


## Orden de subida

1. Motor único anti-cola/anti-duplicados + caché. 2. Chasquidos/volumen y voces ES/EN. 3. Pictogramas y Mi amigo. 4. Calma. 5. Juegos E/I/R/C. 6. Rutinas/sensorial/recetas. 7. Audiolibros 2/Ciudad/3 y EN coming soon. 8. SOS/Conecta/configuración/misión. Una por una, versión/evidencia, supervisión Mariangel.


## Fuentes leídas

Altavoces matriz/checklist, soluciones-105 lotes A–D, cinco-tareas 01–05, orientación por función y auditoría visual élite Jóvenes/Adultos. Conflicto Conecta Jóvenes marcado a decisión: lote D solo 18+ frente a orientación antigua.
