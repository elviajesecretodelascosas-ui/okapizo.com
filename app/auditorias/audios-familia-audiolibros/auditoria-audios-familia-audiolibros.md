# OKAPIZO · Auditoría élite de AUDIOS — Familia/Padres + Audiolibros

**Fecha:** 2026-12-27 · **Sin publicar** · Sin adivinar PIN · Soluciones hechas por Cuqui, Chus solo sube una por una con versión/evidencia.

**Conteo: 59 problemas** — Familia/Padres 32 (Familia 22 + Padres 10) · Audiolibros 27. Prioridad P0 24 · P1 34 · P2 1.

**Reglas Mariangel aplicadas:** sin audios/bocinas/información repetidos, sin chasquidos, cada Escuchar funciona y pasa a Parar, agregar audios faltantes, nada suena solo, sin solapes ni cola, voz natural mujer/hombre ES e inglés nativo en-GB mujer/hombre, nada robotizado/mecanizado. Audiolibros por edad que suenen sin Loading/0:00, EN nunca reproductor español, apertura/cierre únicos con crédito de ambos, sin capítulos ni editorial hablados, un audio continuo por título×idioma×voz.

**Fuentes leídas:** altavoces (192 bocinas, 420 pruebas; Padres 102 pruebas ES/EN), soluciones-105 lotes A-D, cinco-tareas 02/04, orientación por función, auditoría visual Familia (48), okapizo-audit (13 audiolibros transcritos + técnico ffmpeg), audiolibros por edad, comparativa libro 2 EN. Interior Padres/Familia/Conecta no abierto por PIN en v350: FA-31/FA-32 a reverificar, no se inventan hallazgos.

**Orden de subida Chus:** 1) motor único sin repetidos/Parar/chasquidos (FA-01..10) 2) audiolibros que suenen título por título (AB-01..09) 3) Familia áreas (FA-11..30) 4) regrabar/faltantes audiolibros (AB-10..27) 5) reverificar interior con Mariangel (FA-31/32). Nada cerrado sin versión >v350, evidencia y oído de Mariangel en móvil real de la pieza exacta.

---
### FA-01 [P0] Familia · Motor audio — Bocinas/Escuchar repetidos: mismo altavoz aparece en capa vieja y nueva (Familia oculta bajo Niños, bienvenida encima); información se oye dos veces
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Un solo controlador de audio y una sola capa/ruta por espacio; eliminar DOM/altavoces ocultos viejos; inventario único de bocinas con id por espacio+área+idioma+voz, sin duplicados
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Vídeo tocar cada Escuchar Familia una vez: suena una sola vez
- **Supervisión Mariangel (móvil real):** Mariangel oye Familia sin eco/repetición
- **Fuente:** Visual F01-F03; altavoces

### FA-02 [P0] Familia · Motor audio — Escuchar nunca pasa a Parar; sin estado claro se toca otra vez y se solapa/encola
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Estados parado→cargando→sonando→parado+error; mismo botón Parar/Stop; tocar otro cancela anterior sin cola; navegar/idioma/voz cancela; error=Reintentar
- **Texto/audio faltante a agregar:** ES Parar / EN Stop en diccionario único
- **Evidencia de oído exigida:** Vídeo Escuchar→Parar→otro altavoz ES/EN
- **Supervisión Mariangel (móvil real):** Parar detiene al instante
- **Fuente:** Visual F44; Lote A3 ítem19

### FA-03 [P0] Familia · Motor audio — Audio principal antepone pantalla y cola no cancelable (patrón v346/v350); bienvenida tardía suena encima de lo abierto
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Nada suena solo ni al abrir/cambiar; bienvenida solo primer arranque y solo si toca Escuchar; cancelar todo al navegar
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Vídeo entrar Familia/Padres: silencio hasta tocar
- **Supervisión Mariangel (móvil real):** Nada suena solo
- **Fuente:** Paneo v346/v350; Visual F15

### FA-04 [P0] Familia · Voz — TTS mecanizado/robotizado en bienvenida y altavoces; Mariangel: todo mecanizado, bienvenida fatal
- **Estado:** Verificado oído Mariangel 2026-12-27
- **Solución lista para que Chus suba:** Fuera TTS dispositivo como voz final: grabaciones naturales cálidas ES mujer/hombre diferenciadas; EN nativo en-GB mujer/hombre seleccionadas; misma identidad en toda app
- **Texto/audio faltante a agregar:** Grabar todos los textos de esta auditoría ES/EN×mujer/hombre
- **Evidencia de oído exigida:** Muestra identidad voz ES/EN mujer/hombre antes de oír resto
- **Supervisión Mariangel (móvil real):** Oído: humana, cálida, se entiende cada palabra
- **Fuente:** Memoria app; Lote A3 ítems18/20

### FA-05 [P0] Familia · Voz — Voz contradictoria: marcado Woman suena Man (Mi amigo) y voz no persiste entre pantallas
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Fuente única de verdad voz por perfil/espacio; ningún módulo usa voz sistema; cambiar detiene audio y confirma; muestra suena con voz elegida
- **Texto/audio faltante a agregar:** ES «Voz de mujer/hombre» EN Woman/Man; confirmación cambio
- **Evidencia de oído exigida:** Vídeo cambiar voz y oír Mi amigo/pictogramas/misión
- **Supervisión Mariangel (móvil real):** Lo marcado es lo que suena
- **Fuente:** Lote A3 ítem18

### FA-06 [P0] Familia · Idioma — Inglés con español visible/audible y español con inglés de fondo en Familia/legal/Mi amigo
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Diccionario i18n único 614 cadenas; un idioma por pantalla/audio; QA automática cadenas ES en EN y viceversa; EN en-GB nativo
- **Texto/audio faltante a agregar:** Cadenas faltantes del diccionario Lote A
- **Evidencia de oído exigida:** Reporte QA + audio muestra ES/EN
- **Supervisión Mariangel (móvil real):** Recorrer EN/ES sin mezcla
- **Fuente:** Visual F45; Lote A3 14/15

### FA-07 [P1] Familia · Idioma — Palabras pegadas/espacios perdidos tipo Goal:to, ChooseInstall; texto Escuchar ≠ texto visible
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Plantillas letra a letra; texto desplegado = texto exacto Escuchar; revisión espacios/puntuación antes integrar
- **Texto/audio faltante a agregar:** Textos corregidos misión/SOS/legal/instalar
- **Evidencia de oído exigida:** Captura+audio mismo texto
- **Supervisión Mariangel (móvil real):** Sin frases rotas
- **Fuente:** Visual F46; Lote A3 ítem17

### FA-08 [P1] Familia · Información repetida — Misión larga repetida inline en homes + bienvenida repetida: información duplicada cansa y tapa
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Misión completa solo bienvenida/Acerca de; home solo lema corto; orientación: 1ª vez completa, después frase corta, Escuchar siempre completa
- **Texto/audio faltante a agregar:** ES misión lectura fácil + EN equivalente; por qué okapi ES/EN (Lote D §6)
- **Evidencia de oído exigida:** Vídeo entrar 2 veces: 2ª frase corta
- **Supervisión Mariangel (móvil real):** Home limpio, Escuchar completo
- **Fuente:** Visual F17-F19; orientación

### FA-09 [P1] Familia · Chasquidos — Chasquidos/clics al empezar/parar/cambiar altavoz y cortes bruscos (reportado Mariangel 2026-12-27); en audiolibros no detectables fiables por métricas
- **Estado:** Reportado oído; a localizar por pieza
- **Solución lista para que Chus suba:** Fade in/out 30-80ms, sin cortes a cero, room tone, normalizar -20 LUFS aprox, de-click/de-esser suave, reexportar desde fuente no MP3; registrar timestamp de cada chasquido oído
- **Texto/audio faltante a agregar:** Regrabar/editar piezas con clic; no subir volumen como arreglo
- **Evidencia de oído exigida:** Audio antes/después + lista timestamps sin clic
- **Supervisión Mariangel (móvil real):** Oír principio/medio/final sin chasquidos
- **Fuente:** Orden Mariangel; auditoría audios limitación

### FA-10 [P1] Familia · Volumen — Saltos de volumen entre voces/pantallas (EN libro1 Δ0,9 LU; ES sistemático 0,2) y tono desigual
- **Estado:** Verificado técnico
- **Solución lista para que Chus suba:** Normalizar loudness por pieza ES/EN mujer/hombre a mismo objetivo, true peak ≤-3dBTP en reexportación, tono parejo
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Informe LUFS/TP por archivo
- **Supervisión Mariangel (móvil real):** Cambiar voz sin salto
- **Fuente:** Técnico ffmpeg F2/F6

### FA-11 [P0] Familia · Mi familia — Pictograma Familia sin audio en todos los espacios (ALT-055..062 falla) y explicación Familia falla (ALT-075..082)
- **Estado:** Falla reportada matriz
- **Solución lista para que Chus suba:** Tocar foto/pictograma dice nombre exacto ES/EN mujer/hombre, 2º toque para; explicación propia; nunca mudo
- **Texto/audio faltante a agregar:** ES «Mi familia»/«Aquí están las personas de tu familia. Toca una foto y OKAPIZO dice su nombre.» EN My family / Here are...
- **Evidencia de oído exigida:** Audio ES/EN mujer/hombre tocar Mamá/Papá
- **Supervisión Mariangel (móvil real):** Cada foto suena
- **Fuente:** Altavoces; cinco-tareas 04

### FA-12 [P1] Familia · Mi familia — Frases familia y nombres personalizados sin audio garantizado; foto solo editable Padres PIN no verificado interior
- **Estado:** Sin verificar / interior PIN
- **Solución lista para que Chus suba:** Frases rápidas por rol con altavoz propio, tocar otra cancela; nombres/fotos solo Padres PIN, guardados en dispositivo, borrado con confirmación
- **Texto/audio faltante a agregar:** ES «Estoy aquí/Te escucho/Vamos paso a paso/Tu voz cuenta» EN equivalentes + privacidad ES/EN
- **Evidencia de oído exigida:** Vídeo frase + privacidad (sin datos reales)
- **Supervisión Mariangel (móvil real):** Frases suenan, privacidad clara
- **Fuente:** Cinco-tareas 04 §3

### FA-13 [P1] Familia · Pictogramas — Pictogramas Familia/Mi familia sin audio; faltan Tengo frío/Tengo calor con voz
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Audio por pictograma etiqueta exacta, protagonista, significado único, frase construida se lee completa una vez sin solapar
- **Texto/audio faltante a agregar:** ES Tengo frío/Tengo calor EN I feel cold/I feel hot + Mi familia/My family
- **Evidencia de oído exigida:** Tocar frío/calor/familia ES/EN mujer/hombre
- **Supervisión Mariangel (móvil real):** Se entiende sin adivinar
- **Fuente:** Visual F23-F25; memoria 17:06

### FA-14 [P1] Padres · PIN — Explicación PIN e incorrecto/olvidar sin verificar (ALT-017/018/021/022); PIN sin crear/olvidar, campos en claro, candado sin etiqueta
- **Estado:** Verificado v350 + sin verificar audio
- **Solución lista para que Chus suba:** Crear/repetir/guardar, entrar, olvidé con verificación adulto; campos password numéricos mostrar/ocultar; etiqueta Padres/Parents; audio no lee PIN
- **Texto/audio faltante a agregar:** ES «Crea tu PIN de padres (4 dígitos)» EN Create your parents' PIN...; «Olvidé mi PIN/I forgot my PIN»
- **Evidencia de oído exigida:** Vídeo alta+error+olvidé sin mostrar PIN real
- **Supervisión Mariangel (móvil real):** Entra sin adivinar, audio seguro
- **Fuente:** Visual F27-F30; Lote D §4

### FA-15 [P1] Padres · Bienvenida — Bienvenida/explicación Padres sin verificar (ALT-029/030), repetida/tardía
- **Estado:** Sin verificar
- **Solución lista para que Chus suba:** 1ª vez completa corta, después frase corta; Escuchar completa siempre; un logo, sin flotantes
- **Texto/audio faltante a agregar:** ES «Hola. Este es tu espacio para acompañar a tu familia...» EN Hello... (matriz)
- **Evidencia de oído exigida:** Audio ES/EN mujer/hombre
- **Supervisión Mariangel (móvil real):** Bienvenida una vez, clara
- **Fuente:** Altavoces; orientación

### FA-16 [P1] Padres · Mi voz — Explicación Mi voz, cada pictograma y frase completa sin verificar (ALT-049..054)
- **Estado:** Sin verificar
- **Solución lista para que Chus suba:** Pictogramas directo protagonistas, categorías/frase/favoritos, voz ES/EN mujer/hombre, Volver vuelve
- **Texto/audio faltante a agregar:** Textos matriz Mi voz ES/EN + cada etiqueta
- **Evidencia de oído exigida:** Tocar 5 pictogramas + frase construida
- **Supervisión Mariangel (móvil real):** Frase se oye completa una vez
- **Fuente:** Altavoces; Lote B

### FA-17 [P1] Padres · Mi amigo — Explicación/respuesta Mi amigo Padres sin verificar (ALT-099..102); respuestas genéricas/idioma equivocado patrón v350
- **Estado:** Sin verificar + patrón
- **Solución lista para que Chus suba:** Ayuda adulta con texto+audio idioma activo, respuesta específica por idea, diálogo dentro viewport con avatar, seguridad daño con protocolo
- **Texto/audio faltante a agregar:** Respuestas específicas ES/EN por tema padres
- **Evidencia de oído exigida:** Preguntar hambre/miedo/ruido/daño ES/EN
- **Supervisión Mariangel (móvil real):** Respuesta útil, mismo idioma
- **Fuente:** Altavoces; Lote B

### FA-18 [P1] Padres · Calma — Calma Padres explicación/respiración/sonidos/temporizador sin verificar (ALT-145..158); Calma inalcanzable debajo home patrón
- **Estado:** Sin verificar + patrón
- **Solución lista para que Chus suba:** Pantalla propia reemplaza home, sonido activo marcado+Parar visible, colores, temporizador suave sin alarma, bucles crossfade 3-5s sin clic
- **Texto/audio faltante a agregar:** ES «Calma también es para ti...» EN Calm is for you too... + respiración/sonidos/temporizador matriz
- **Evidencia de oído exigida:** Oír respiración+océano+lluvia+bosque+música+fin ES/EN
- **Supervisión Mariangel (móvil real):** Calma se ve y suena, para
- **Fuente:** Cinco-tareas 02/04

### FA-19 [P1] Padres · Juegos — Juegos Padres 4 juegos × explicación/instrucción/respuesta/cierre sin verificar (ALT-255..286,293/294); Volver falla (ALT-301/302)
- **Estado:** Sin verificar + falla Volver
- **Solución lista para que Chus suba:** Cada juego: explicación antes qué harás/función/objetivo+Escuchar, toque→valoración/solución/qué sigue, estrellas solo completar, Volver vuelve, sin repetidos
- **Texto/audio faltante a agregar:** Textos por juego Dos sillas/Casa/Tesoro/Historias ES/EN (matriz/orientación)
- **Evidencia de oído exigida:** Vídeo un juego completo ES y EN
- **Supervisión Mariangel (móvil real):** Se entiende, responde, celebra al final
- **Fuente:** Altavoces; Visual F43

### FA-20 [P1] Padres · Rutinas — Rutinas explicación/cada paso sin verificar (ALT-335..338); rutinas prometen pasos y dan una frase
- **Estado:** Verificado + sin verificar
- **Solución lista para que Chus suba:** Pasos numerados pictograma+Escuchar por paso, marcar hecho/progreso, por rol sin mezcla
- **Texto/audio faltante a agregar:** Texto cada paso rutina familia ES/EN
- **Evidencia de oído exigida:** Vídeo rutina paso a paso
- **Supervisión Mariangel (móvil real):** Se sigue escuchando
- **Fuente:** Visual F41; Lote C

### FA-21 [P1] Padres · Recetas — Recetas explicación/pasos/alergias sin verificar (ALT-343/344,355..358); 15 recetas Familia sin tiempo/alérgenos/supervisión audio
- **Estado:** Verificado + sin verificar
- **Solución lista para que Chus suba:** Ficha tiempo/dificultad/alérgenos/supervisión, pasos Escuchar ES/EN, aviso alergias/selectividad, detalle al clic
- **Texto/audio faltante a agregar:** ES «Recetas suaves y seguras... revisa siempre las alergias» EN equivalente + pasos
- **Evidencia de oído exigida:** Abrir receta oír paso+alergia
- **Supervisión Mariangel (móvil real):** Seguridad visible y audible
- **Fuente:** Visual F40; cinco-tareas 02

### FA-22 [P1] Padres · Sensorial — Perfil sensorial explicación/resumen sin verificar (ALT-367..370); promete texturas/compartir solo interruptores
- **Estado:** Verificado + sin verificar
- **Solución lista para que Chus suba:** Perfil real qué calma/texturas/sonidos, guardar/compartir PIN, resumen leído «Cómo OKAPIZO usará esto», práctica audible programada
- **Texto/audio faltante a agregar:** Resumen sensorial ES/EN generado de campos
- **Evidencia de oído exigida:** Completar/guardar/escuchar práctica
- **Supervisión Mariangel (móvil real):** Práctica se escucha
- **Fuente:** Visual F42; cinco-tareas 02

### FA-23 [P1] Padres · Configuración — Configuración explicación y ejemplo voz mujer/hombre sin verificar (ALT-391..396)
- **Estado:** Sin verificar
- **Solución lista para que Chus suba:** Ejemplo suena con identidad exacta elegida ES/EN, persiste, ajustes por espacio sin PIN salvo perfiles/fotos
- **Texto/audio faltante a agregar:** ES/EN ejemplo mujer y hombre misma frase
- **Evidencia de oído exigida:** Oír 4 ejemplos
- **Supervisión Mariangel (móvil real):** Mujer≠hombre de oído
- **Fuente:** Altavoces; Visual F05

### FA-24 [P0] Familia · SOS — SOS duplicado lista repetida dos veces, 911 tardío/por defecto, tel: sin confirmación
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Un SOS una lista país, España 112 primero, confirmación antes llamar, sin PIN, consejo por problema con Escuchar
- **Texto/audio faltante a agregar:** ES «Si hay peligro, llama al 112...» EN If there is danger, call 112... + consejos 10 problemas Lote D
- **Evidencia de oído exigida:** Vídeo SOS sin llamar ES/EN
- **Supervisión Mariangel (móvil real):** Una lista, ningún toque llama solo
- **Fuente:** Visual F35; Lote D §2

### FA-25 [P0] Familia · SOS confianza — Persona de confianza abre bienvenida en vez de tarjeta contacto
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Tarjeta foto/nombre configurada Padres, secundaria 112, confirmación, audio nombre/frase
- **Texto/audio faltante a agregar:** ES «Mi persona de confianza/Avisar...» EN My trusted person/Tell...
- **Evidencia de oído exigida:** Vídeo tocar confianza
- **Supervisión Mariangel (móvil real):** Abre persona, nunca bienvenida
- **Fuente:** Visual F36

### FA-26 [P1] Familia · Conecta — Conecta abre bienvenida, re-pide datos, 18+ no claro; explicación Padres sin verificar ALT-401/402
- **Estado:** Verificado + sin verificar
- **Solución lista para que Chus suba:** Directo solo 18+ Adultos/Familia-Padres, aviso edad, invitar con confirmación idioma activo, nada se envía solo
- **Texto/audio faltante a agregar:** ES «Conecta es solo para mayores de 18 años» EN Conecta is only... + explicación
- **Evidencia de oído exigida:** Vídeo entrar Conecta Familia
- **Supervisión Mariangel (móvil real):** Directo sin datos repetidos
- **Fuente:** Visual F37; Lote D §3

### FA-27 [P1] Familia · Legal — Legal v344 vs app v350, ES/EN no equivalentes, Escuchar por apartado no garantizado, consentimiento premarcado
- **Estado:** Verificado / detalle reverificar
- **Solución lista para que Chus suba:** Legal sincronizado >v350 misma fecha, estructura numerada espejo, Escuchar/Parar por apartado nativo, casillas desmarcadas
- **Texto/audio faltante a agregar:** ES «Antes de empezar, lee y acepta... Puedes escucharlas tocando Escuchar» EN Before you start... + cada apartado
- **Evidencia de oído exigida:** Audio un apartado ES/EN mujer/hombre
- **Supervisión Mariangel (móvil real):** Legal legible y escuchable
- **Fuente:** Visual F31-F34; Lote D §5

### FA-28 [P1] Familia · Selector — Tarjeta Padres/Familia y selector explicación sin verificar oído; cambiar espacio/idioma expulsa o no existe
- **Estado:** Sin verificar + verificado
- **Solución lista para que Chus suba:** Cambiar espacio/idioma ≤2 toques conservando perfil/ruta, audio tarjeta exacto, cancelar al cambiar
- **Texto/audio faltante a agregar:** ES tarjeta Padres matriz EN Parents and representatives...
- **Evidencia de oído exigida:** Cambiar ES↔EN y espacio oyendo tarjeta
- **Supervisión Mariangel (móvil real):** Cambio limpio sin mezcla
- **Fuente:** Altavoces ALT-001..; Visual F04

### FA-29 [P1] Familia · Descarga — Descargar/instalar y offline: audio descargado no garantizado, caché sirve versión antigua v337/v350
- **Estado:** Verificado patrón
- **Solución lista para que Chus suba:** App nueva siempre, aviso actualización, descargado suena sin internet sin publicidad, invalidar caché audio viejo
- **Texto/audio faltante a agregar:** ES/EN descargar/actualizar diccionario
- **Evidencia de oído exigida:** Modo avión oír Calma/pictograma/audiolibro descargado
- **Supervisión Mariangel (móvil real):** Entra app nueva, suena offline
- **Fuente:** Memoria v338 caché; Lote A

### FA-30 [P1] Familia · Alcance — Padres que prefieren escuchar / no lectores: explicación no siempre visible, detalle no al clic, texto≠audio
- **Estado:** Verificado criterio
- **Solución lista para que Chus suba:** Frase compacta+detalle desplegable clic+Escuchar siempre visible en cada enlace; objetivo/función cada área
- **Texto/audio faltante a agregar:** Orientación Familia/Padres completa ES/EN
- **Evidencia de oído exigida:** Recorrer tarjetas solo escuchando
- **Supervisión Mariangel (móvil real):** Se entiende sin leer todo
- **Fuente:** Visual F16; orientación

### AB-01 [P0] Audiolibros · Reproductor — Niños libro1 Loading atascado 0:00-0:07, Escuchar no pasa a pausa, reproductor español dentro inglés
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Diagnóstico archivo URL/CORS/codec/peso/precarga/caché; estados reales cargando/reproduciendo/pausa/error Reintentar; nunca Loading eterno
- **Texto/audio faltante a agregar:** ES/EN Cargando/Loading, Reproduciendo/Playing, En pausa/Paused, Reintentar/Try again
- **Evidencia de oído exigida:** Vídeo libro1 ES/EN mujer/hombre tiempo avanza
- **Supervisión Mariangel (móvil real):** Suena de principio a fin
- **Fuente:** Lote D §1

### AB-02 [P0] Audiolibros · Reproductor — Jóvenes libro2 ES mujer/hombre Cargando 0:00 no avanza (1:13:31 tarjeta)
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Mismo diagnóstico por archivo exacto; disponible solo si suena completo móvil real; si no, En preparación sin reproductor roto
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Vídeo libro2 ES mujer y hombre
- **Supervisión Mariangel (móvil real):** Suena, no 0:00
- **Fuente:** Lote D; paneo parte2

### AB-03 [P0] Audiolibros · Reproductor — Adultos libro3 ES mujer/hombre 0:00, duración inestable 1:32:48/1:34:28 tarjeta≠reproductor
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Duración real única metadatos=tarjeta=reproductor; verificar archivo es-3 mujer y grabar hombre faltante
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Captura tarjeta=reproductor + audio
- **Supervisión Mariangel (móvil real):** Duración coincide y suena
- **Fuente:** Lote D; paneo parte2

### AB-04 [P0] Audiolibros · Familia — Familia libros 5/6/4 tarjetas sin edad/voz/botón, duración inconsistente, portada logo
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** Tarjeta portada propia+título+edad+categoría+duración+idioma+voces+Escuchar visible; matriz Padres 5,6,4 familiar
- **Texto/audio faltante a agregar:** Plantilla tarjeta ES/EN Lote D
- **Evidencia de oído exigida:** Capturas tarjeta vs reproductor 5/6/4
- **Supervisión Mariangel (móvil real):** Se sabe para quién, datos coinciden
- **Fuente:** Visual F38

### AB-05 [P0] Audiolibros · EN — EN no subido pero abre reproductor español; Mujer/Hombre sin traducir
- **Estado:** Verificado v350
- **Solución lista para que Chus suba:** EN sin aprobado: Coming soon desactivado, Woman/Man, nunca ES disfrazado EN; disponible solo sí oído grabación exacta
- **Texto/audio faltante a agregar:** EN English audiobook coming soon / Coming soon
- **Evidencia de oído exigida:** Capturas EN Familia/Niños/Jóvenes/Adultos
- **Supervisión Mariangel (móvil real):** Ningún español en modo inglés
- **Fuente:** Visual F39

### AB-06 [P1] Audiolibros · Reproductor — Cambiar voz pierde posición/vuelve 0:00 o auto-reproduce en pausa
- **Estado:** Verificado v339/v350
- **Solución lista para que Chus suba:** Cambiar mujer↔hombre conserva minuto, respeta pausa, misma identidad voz
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Vídeo cambiar voz a mitad
- **Supervisión Mariangel (móvil real):** Sigue donde iba
- **Fuente:** Audiolibros-edad §4

### AB-07 [P1] Audiolibros · Reproductor — Sin capítulos tocables, marcador, reanudar, velocidad, temporizador sueño Niños
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Capítulos cortos tocables sin nombrarlos audio, Seguir aquí, reanudar por perfil/título/idioma/voz, 0,75/1/1,25/1,5 sin deformar, sueño Niños
- **Texto/audio faltante a agregar:** ES Seguir aquí EN Continue here
- **Evidencia de oído exigida:** Vídeo marcador+velocidad+reanudar
- **Supervisión Mariangel (móvil real):** Control completo
- **Fuente:** Lote D reproductor

### AB-08 [P1] Audiolibros · Orientación — Explicación Audiolibros cada espacio falla ALT-303..310; tarjeta Escuchar no dice edad/duración/voz
- **Estado:** Falla reportada
- **Solución lista para que Chus suba:** Orientación por edad 1ª completa/después corta + plantilla tarjeta exacta
- **Texto/audio faltante a agregar:** Textos orientación Niños/Jóvenes/Adultos/Padres ES/EN audiolibros-edad §5
- **Evidencia de oído exigida:** Oír orientación+tarjeta ES/EN
- **Supervisión Mariangel (móvil real):** Se sabe qué se va a oír
- **Fuente:** Altavoces; audiolibros-edad

### AB-09 [P0] Audiolibros · Matriz edad — Riesgo mezcla edades: Niños solo 1 sin edad/categoría, lista única, títulos adultos/padres podrían bajar a Niños
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Matriz: Niños1, Jóvenes2+4 puente, Adultos3, Padres/Familia5+6+4; nunca 2/3/5/6 en Niños; colección completa solo Padres/catálogo adulto filtro
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Capturas listas 4 espacios ES/EN
- **Supervisión Mariangel (móvil real):** Cada edad su libro
- **Fuente:** Audiolibros-edad §1

### AB-10 [P0] Audiolibros · Voz ES hombre — Voz hombre ES no diferenciada: F0 156/143/144Hz ≈ mujer 153/148/149, duración +9,2-9,6% misma base ralentizada es-1/2/6
- **Estado:** Verificado técnico, oído confirmar
- **Solución lista para que Chus suba:** Muestra voz hombre diferenciada aprobada oído antes regrabar; regenerar es-1/2/6 hombre y grabar 3/4/5 hombre con esa identidad
- **Texto/audio faltante a agregar:** Muestra ES hombre + libros hombre completos
- **Evidencia de oído exigida:** Oír muestra y 30s principio/medio/final cada libro
- **Supervisión Mariangel (móvil real):** Hombre se nota otra persona
- **Fuente:** Auditoría A1

### AB-11 [P0] Audiolibros · Capítulos hablados — Capítulo oído es-2 mujer18/hombre10, es-3 25, es-4 13, en-5/6 anteriores 10+10
- **Estado:** Verificado transcripción
- **Solución lista para que Chus suba:** Un audio continuo sin Capítulo/Chapter N; pausas naturales sin anunciar; capítulos solo tocables pantalla
- **Texto/audio faltante a agregar:** Regrabar/editar libros 2,3,4 ES y 5,6 EN finales sin capítulos
- **Evidencia de oído exigida:** Transcripción búsqueda capítulo=0 + oído
- **Supervisión Mariangel (móvil real):** Nunca se oye capítulo
- **Fuente:** Auditoría A3

### AB-12 [P0] Audiolibros · Editorial hablado — Instrucciones editoriales leídas: app/reunión/recursos/viñetas37 es-3, cómo usar/repetir página es-1, nota temporal Nora es-6/en-6
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Fuera aparato editorial del audiolibro o pieza separada aprobada; texto limpio narrar sin referencias visuales
- **Texto/audio faltante a agregar:** Textos limpios 1-6 ES/EN sin editorial
- **Evidencia de oído exigida:** Transcripción app/viñeta/nota=0 salvo historia
- **Supervisión Mariangel (móvil real):** Solo historia+mensaje+crédito
- **Fuente:** Auditoría A3

### AB-13 [P0] Audiolibros · Créditos apertura — Apertura inconsistente: omiten fundadores CEO escritores es-1/2/3/4 mujer; es-3/4 sin prefijo OKAPIZO, URL fundida okapizopunto.com
- **Estado:** Verificado, URL oído
- **Solución lista para que Chus suba:** Plantilla única apertura título+De Maikel Duran y Mariangel Cañizalez, fundadores, CEO y escritores de OKAPIZO. okapizo punto com. Familia OKAPIZO.
- **Texto/audio faltante a agregar:** Regrabar aperturas 1-4 mujer y verificar todas
- **Evidencia de oído exigida:** Oír primeros 30s cada archivo
- **Supervisión Mariangel (móvil real):** Crédito ambos igual siempre
- **Fuente:** Auditoría A4; plantilla Chus

### AB-14 [P0] Audiolibros · Créditos cierre — Falso final crédito duplicado es-2 ~59:07/64:51, es-3 ~82:19, es-4 ~51:00 luego recursos/epílogo y 2º crédito
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Crédito solo final real: mensaje final+crédito completo nada después; recursos fuera o antes sin crédito
- **Texto/audio faltante a agregar:** Regrabar cierres 2,3,4
- **Evidencia de oído exigida:** Oír últimos 2min + buscar crédito una vez cierre
- **Supervisión Mariangel (móvil real):** No para creyendo terminó
- **Fuente:** Auditoría M1

### AB-15 [P0] Audiolibros · EN anteriores — en-5/en-6 anteriores no finales: solo Maikel crédito/tag, Chapter1..10/11, huecos silencio digital
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Retirar de paquete/app, regrabar finales EN mujer/hombre crédito ambos sin capítulos
- **Texto/audio faltante a agregar:** en-5 y en-6 finales mujer/hombre
- **Evidencia de oído exigida:** Oír apertura/cierre EN 5/6
- **Supervisión Mariangel (móvil real):** Mariangel nombrada, sin Chapter
- **Fuente:** Auditoría A2/B2

### AB-16 [P1] Audiolibros · Título libro2 — es-2 mujer título suena No me cayó más 0:02 base+small
- **Estado:** Verificado transcripción, oído
- **Solución lista para que Chus suba:** Verificar oído y regrabar intro callo acentuado si confirma
- **Texto/audio faltante a agregar:** Intro es-2 mujer corregida
- **Evidencia de oído exigida:** Oír 0:00-0:15
- **Supervisión Mariangel (móvil real):** Callo, no cayó
- **Fuente:** Auditoría A5

### AB-17 [P1] Audiolibros · Pronunciación — Nombres crédito oídos Michael Durán/María Ángel/o capizo recurrente cierres ES
- **Estado:** A verificar oído
- **Solución lista para que Chus suba:** Guía pronunciación OKAPIZO o-ka-PI-zo, Maikel Duran, Mariangel Cañizalez igual apertura/cierre ES/EN; regrabar si desplazado
- **Texto/audio faltante a agregar:** Cierres corregidos si confirma
- **Evidencia de oído exigida:** Oír últimos 15s es-1/2/3/4/6 mujer
- **Supervisión Mariangel (móvil real):** Nombres bien dichos
- **Fuente:** Auditoría M6

### AB-18 [P0] Audiolibros · Faltantes ES — Faltan es-3 hombre, es-4 hombre, es-5 hombre; es-4 mujer rechazado mecanizado rehacer
- **Estado:** Verificado inventario
- **Solución lista para que Chus suba:** Grabar hombre diferenciado 3/4/5, rehacer es-4 mujer natural; no anunciar selector completo hasta matriz cerrada
- **Texto/audio faltante a agregar:** es-3H, es-4M/H, es-5H completos
- **Evidencia de oído exigida:** Oído 30/30/30 cada uno
- **Supervisión Mariangel (móvil real):** Selector honesto completo
- **Fuente:** Auditoría A6/M5

### AB-19 [P0] Audiolibros · Faltantes EN — Faltan en-2/3/4 mujer/hombre y en-5/6 finales mujer/hombre; en-1 sí ambas
- **Estado:** Verificado inventario
- **Solución lista para que Chus suba:** Grabar EN nativo mujer/hombre tras decidir textos/variante; mientras Coming soon
- **Texto/audio faltante a agregar:** en-2,3,4,5,6 mujer/hombre
- **Evidencia de oído exigida:** Oído nativo cada título
- **Supervisión Mariangel (móvil real):** EN completo o coming soon honesto
- **Fuente:** Auditoría A6

### AB-20 [P1] Audiolibros · Libro2 EN texto — Libro2 EN dos versiones: Cuqui 7494 limpia pero Different is not less×5 riesgo legal; Chus 8334 sin frase pero app/editorial Opening/Closing; he/they y US/UK abiertos
- **Estado:** Verificado comparativa
- **Solución lista para que Chus suba:** Híbrida base limpia sin frase retirada, sin editorial/etiquetas, cierre mensaje+crédito nada después; decidir he/they y en-GB único antes grabar
- **Texto/audio faltante a agregar:** Texto canónico libro2 EN aprobado Darwin/Mariangel
- **Evidencia de oído exigida:** Texto firmado antes grabar mujer/hombre
- **Supervisión Mariangel (móvil real):** No regrabar dos veces
- **Fuente:** Comparativa libro2 EN

### AB-21 [P1] Audiolibros · en-1 mujer — en-1 mujer sin pausas 1 silencio≥0,5s/21:23, final abrupto cola -19,4dB, loudness -20,1 vs hombre -21,0
- **Estado:** Verificado técnico
- **Solución lista para que Chus suba:** Regenerar/editar pausas naturales, fade/room tone final, normalizar par
- **Texto/audio faltante a agregar:** en-1 mujer corregida
- **Evidencia de oído exigida:** Oír final 30s + pausas
- **Supervisión Mariangel (móvil real):** Respira y cierra suave
- **Fuente:** Auditoría M2

### AB-22 [P1] Audiolibros · Ritmo — Velocidad alta mujer es-4/5/6 143ppm, en-5/6 ant 146-147; pausas máx1,14s corpus, sin pausa capítulo distinguible
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Objetivo 125-135ppm escucha calmada o velocidad reproductor; pausas sentido, no atropellar
- **Texto/audio faltante a agregar:** Regrabar piezas rápidas si oído confirma
- **Evidencia de oído exigida:** Oír tramo largo cada voz
- **Supervisión Mariangel (móvil real):** Calmado, se entiende
- **Fuente:** Auditoría M4

### AB-23 [P1] Audiolibros · Formato/chasquidos — 64kbps mono, TP -1,5 a -2,0, head/tail ≤0,14s; chasquidos aislados no detectables métricas, reportados oído
- **Estado:** Verificado técnico+reporte
- **Solución lista para que Chus suba:** Reexportar fuente WAV/TTS ≥128-192kbps app/profesional, TP≤-3, room tone 0,5-1s app (1-5 ACX si aplica), de-click, fades; lista timestamps chasquido oído
- **Texto/audio faltante a agregar:** Archivos reexportados sin reconvertir MP3
- **Evidencia de oído exigida:** Informe técnico + oído timestamps
- **Supervisión Mariangel (móvil real):** Sin clics ni corte borde
- **Fuente:** Técnico F1-F3

### AB-24 [P2] Audiolibros · Metadatos — Tag título duplicado es-2 hombre OKAPIZO-OKAPIZO; artist en-5/6 ant solo Maikel
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Tags título/autor ambos/edad/idioma/voz únicos sin duplicar; retirar anteriores
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** ffprobe tags cada archivo
- **Supervisión Mariangel (móvil real):** Metadatos limpios
- **Fuente:** Auditoría B1

### AB-25 [P1] Audiolibros · Repeticiones — Estribillos manuscrito no duplicación accidental; falso tartamudeo chunk verificado una vez: no borrar estribillos
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Conservar estribillos historia, eliminar solo repetición editorial/crédito/capítulo; QA transcripción duplicados reales
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Contraste texto-audio
- **Supervisión Mariangel (móvil real):** Historia intacta sin duplicados error
- **Fuente:** Auditoría B3

### AB-26 [P0] Audiolibros · Aprobación — Ningún audiolibro aprobación oído Darwin/Mariangel; colección nueva no reproducible aprobada app/web
- **Estado:** Verificado
- **Solución lista para que Chus suba:** Disponible solo sí oído grabación exacta título×idioma×voz; resto En preparación; una corrección vez versión/evidencia
- **Texto/audio faltante a agregar:** —
- **Evidencia de oído exigida:** Checklist oído firmado por archivo
- **Supervisión Mariangel (móvil real):** Mariangel aprueba pieza exacta
- **Fuente:** Respuesta Chus; Lote D

### AB-27 [P1] Audiolibros · Idiomas extra — PT/FR/IT textos parciales sin audio, matriz 5 idiomas vs ES/EN sin decidir; voces niña/niño fuera producción
- **Estado:** Decisión pendiente
- **Solución lista para que Chus suba:** Cerrar idiomas lanzamiento Darwin/Mariangel antes grabar; no mostrar selector idiomas sin audio; niña/niño fuera
- **Texto/audio faltante a agregar:** Solo si deciden: audios PT/FR/IT mujer/hombre
- **Evidencia de oído exigida:** Matriz idiomas firmada
- **Supervisión Mariangel (móvil real):** Sin promesas vacías
- **Fuente:** Respuesta Chus discrepancia

### FA-31 [P1] Familia · Interior PIN — Interior Padres completo no abierto v350 por PIN: perfiles/fotos/confianza/sensorial/ajustes audio no inventar
- **Estado:** A REVERIFICAR
- **Solución lista para que Chus suba:** Reverificar con PIN Mariangel/Darwin en móvil: cada Escuchar interior ES/EN mujer/hombre, sin repetidos/chasquidos, Parar
- **Texto/audio faltante a agregar:** Audios faltantes que aparezcan interior
- **Evidencia de oído exigida:** Checklist interior firmado oído
- **Supervisión Mariangel (móvil real):** Mariangel entra su PIN revisa
- **Fuente:** Visual F47

### FA-32 [P1] Familia · Interior PIN — Familia completa y Conecta interior no abiertos por PIN v350
- **Estado:** A REVERIFICAR
- **Solución lista para que Chus suba:** Reverificar Familia/Conecta interior mismos criterios FA-01..30
- **Texto/audio faltante a agregar:** Audios faltantes interior
- **Evidencia de oído exigida:** Vídeo recorrido interior ES/EN
- **Supervisión Mariangel (móvil real):** Alcance real comprobado
- **Fuente:** Visual F48

## Lo que NO se afirma
- Interior Padres/Familia/Conecta no abierto por PIN: FA-31/FA-32 a reverificar con Mariangel/Darwin, sin adivinar PIN.
- Chasquidos aislados no son detectables fiables por métricas: se localizan por oído con timestamp (FA-09/AB-23); no hay clipping en los 13 MP3 auditados.
- Ninguna integración confirmada: no consta versión >v350 ni evidencia nueva; todo abierto hasta oído Mariangel.
- Decisiones Darwin/Mariangel pendientes: muestra voz hombre ES, libro 2 EN canónico/he-they/variante, idiomas lanzamiento, sí final cada audiolibro.
