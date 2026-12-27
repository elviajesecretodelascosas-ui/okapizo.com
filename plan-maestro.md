# Plan maestro OKAPIZO sin repetidos

**67 ítems únicos** de subida, deduplicados desde **768 comprobaciones** de las seis auditorías élite (visual 167 + audios 213 + funcionalidad 212 + seguridad 48 + accesibilidad 74 + contenido/legal 54). Ninguna comprobación se borra: cada ítem lista sus IDs fuente en el CSV y Chus las marca una por una dentro de la subida del ítem.

Sin publicar. Cuqui ya resolvió; Chus sube un ítem por vez con versión >v350 y evidencia; Mariangel supervisa en móvil real. Nada se cierra sin su ojo/oído.

## Orden de subida

| Sprint | Ítems únicos | Comprobaciones fuente | Lotes previos que ya traen la solución |
|---|---:|---:|---|
| 1 · Arquitectura y logo | 9 | 120 | Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1 |
| 2 · Audiolibros | 5 | 65 | Lote D audiolibros; audiolibros-edad; auditoría audiolibros familia |
| 3 · Idioma y voz | 7 | 69 | Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02 |
| 4 · Niños y comunicación por espacio | 8 | 118 | Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores |
| 5 · Juegos y vida diaria | 12 | 149 | Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos |
| 6 · Seguridad, legal y accesibilidad | 26 | 247 | Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20 |
| **Total** | **67** | **768** | Plan productivo 54 ítems queda absorbido en estos sprints |

## Reglas de cada subida (sin excepción)

1. **Copia de seguridad y vuelta atrás:** antes de cada sprint, copia completa de la versión vigente con etiqueta; si una subida rompe algo, se restaura esa copia y se reintenta solo ese ítem.
2. **Un ítem por subida:** versión >v350, ruta exacta y evidencia (captura/vídeo; audio si suena) por espacio, idioma y voz.
3. **Cierre:** Mariangel lo ve/oye en móvil real y da el sí. Si algo vuelve incompleto, Cuqui lo corrige y se reenvía; no se da por bueno por reporte de Chus.
4. **Seguridad infantil es puerta de publicación:** aunque va en el sprint 6, ningún niño debe llegar a Jóvenes/Adultos/Padres/Conecta en ninguna versión intermedia que se comparta.
5. **Interior Padres/Familia/Conecta:** a reverificar con PIN de Mariangel; no adivinar PIN ni inventar hallazgos.


## Decisiones pendientes Darwin/Mariangel

- Conecta Jóvenes: solo 18+ o supervisado (Darwin/Mariangel)
- Crédito público de Mariangel en app/página/beta (Darwin/Mariangel)
- Libro 2 EN: versión híbrida, frase retirada, he/they, US/UK (Darwin/Mariangel)
- Pictogramas propios o Mulberry con atribución; no ARASAAC comercial (Darwin/Mariangel)
- Revisión profesional RGPD/marca antes de publicar
- SOS Niños: incluir «Alguien me hace daño» (protección infantil)
- Idiomas de lanzamiento y reparto final de audiolibros; sí final de oído de cada audiolibro corregido antes de subirlo.

## Lista única en orden de subida

| Orden | ID | Sprint | Tema único | Prioridad | Espacios | Fuentes | Responsable |
|---:|---|---|---|---|---|---:|---|
| 1 | PM-001 | 1 | Arquitectura: una capa por espacio, sin residuos ni app vieja | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 26 | Chus sube/integra · Cuqui verifica |
| 2 | PM-002 | 1 | Arquitectura: selector, perfiles por edad y cambiar de espacio | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 21 | Chus sube/integra · Cuqui verifica |
| 3 | PM-003 | 1 | Identidad: un solo logo oficial, sin repetidos ni viejos | P0 | Adultos, Audiolibros (por edad), Familia/Padres, Jóvenes, Niños | 7 | Chus sube/integra · Cuqui verifica |
| 4 | PM-004 | 1 | Identidad: avatares del borrador por edad, dignos y sin solapar | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 8 | Chus sube/integra · Cuqui verifica |
| 5 | PM-005 | 1 | Identidad: Inter única, botones e iconos armoniosos | P1 | Adultos, Familia/Padres, Jóvenes, Niños | 12 | Chus sube/integra · Cuqui verifica |
| 6 | PM-006 | 1 | Entrada: bienvenida una sola vez, sin flotantes que tapen | P0 | Familia/Padres, Global, Niños | 9 | Chus sube/integra · Cuqui verifica |
| 7 | PM-007 | 1 | Entrada: clic = información completa (objetivo y función) | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 17 | Chus sube/integra · Cuqui verifica |
| 8 | PM-008 | 1 | Arquitectura: Volver y navegación que vuelven de verdad | P0 | Adultos, Familia/Padres, Jóvenes, Niños | 16 | Chus sube/integra · Cuqui verifica |
| 9 | PM-009 | 1 | Arquitectura: Jóvenes ≠ Adultos y barrera entre espacios | P0 | Adultos, Global | 4 | Chus sube/integra · Cuqui verifica |
| 10 | PM-010 | 2 | Audiolibros: catálogo y tarjetas por edad/categoría/voz | P0 | Adultos, Audiolibros (por edad), Jóvenes, Niños | 6 | Cuqui prepara/verifica audio · Chus sube |
| 11 | PM-011 | 2 | Audiolibros: inglés honesto y libro 2 EN (sin reproductor español) | P0 | Adultos, Audiolibros (por edad), Familia/Padres, Global, Jóvenes, Niños | 19 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 12 | PM-012 | 2 | Audiolibros: apertura/cierre y créditos únicos | P0 | Audiolibros (por edad), Global | 4 | Cuqui prepara/verifica audio · Chus sube |
| 13 | PM-013 | 2 | Audiolibros: grabaciones faltantes y regrabaciones por archivo | P0 | Audiolibros (por edad) | 3 | Cuqui prepara/verifica audio · Chus sube |
| 14 | PM-014 | 2 | Audiolibros: reproductor que suena (carga, capítulos, marcador, velocidad) | P0 | Adultos, Audiolibros (por edad), Familia/Padres, Jóvenes, Niños | 33 | Cuqui prepara/verifica audio · Chus sube |
| 15 | PM-015 | 3 | Audio: motor único Escuchar↔Parar, sin solapes ni cola | P0 | Adultos, Familia/Padres, Jóvenes, Niños | 17 | Cuqui prepara/verifica audio · Chus sube |
| 16 | PM-016 | 3 | Audio: una explicación = una bocina = un audio único | P0 | Adultos, Audiolibros (por edad), Jóvenes, Niños | 6 | Cuqui prepara/verifica audio · Chus sube |
| 17 | PM-017 | 3 | Audio: sin chasquidos (recorte, fundidos, normalización) | P0 | Adultos, Audiolibros (por edad), Familia/Padres, Jóvenes, Niños | 5 | Cuqui prepara/verifica audio · Chus sube |
| 18 | PM-018 | 3 | Voz: humana cálida mujer/hombre, fuera TTS robotizado | P0 | Adultos, Audiolibros (por edad), Familia/Padres, Global, Jóvenes, Niños | 12 | Cuqui prepara/verifica audio · Chus sube |
| 19 | PM-019 | 3 | Idioma: ES/EN espejo, inglés nativo mujer/hombre | P0 | Adultos, Audiolibros (por edad), Familia/Padres, Global, Jóvenes, Niños | 16 | Cuqui prepara/verifica audio · Chus sube |
| 20 | PM-020 | 3 | Audio: ningún altavoz mudo; volumen y claridad parejos | P1 | Adultos, Familia/Padres, Jóvenes, Niños | 5 | Cuqui prepara/verifica audio · Chus sube |
| 21 | PM-021 | 3 | Idioma: cambiar idioma sin perder partida ni salir | P0 | Audiolibros (por edad), Familia/Padres, Niños | 8 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 22 | PM-022 | 4 | Pictogramas: lista completa por edad, frío/calor, frase y favoritos | P0 | Adultos, Jóvenes, Niños | 4 | Chus sube/integra · Cuqui verifica |
| 23 | PM-023 | 4 | Pictogramas: acceso directo e icono = significado protagonista | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 36 | Chus sube/integra · Cuqui verifica |
| 24 | PM-024 | 4 | Mi amigo Niños: solo repetidor «Repite conmigo» | P0 | Niños | 2 | Chus sube/integra · Cuqui verifica |
| 25 | PM-025 | 4 | Mi amigo: seguridad y protocolo ante daño/crisis | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 7 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 26 | PM-026 | 4 | Mi amigo Jóvenes/Adultos/Padres: respuestas específicas, no genéricas | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 25 | Chus sube/integra · Cuqui verifica |
| 27 | PM-027 | 4 | Calma: hoja y ondas verde agua, colores elegibles | P1 | Adultos, Niños | 2 | Chus sube/integra · Cuqui verifica |
| 28 | PM-028 | 4 | Calma: pantalla propia alcanzable, sonidos y temporizador | P0 | Adultos, Familia/Padres, Jóvenes, Niños | 38 | Chus sube/integra · Cuqui verifica |
| 29 | PM-029 | 4 | Mi familia / Mi voz: acceso y audio por espacio | P0 | Familia/Padres | 4 | Chus sube/integra · Cuqui verifica |
| 30 | PM-030 | 5 | Juegos: catálogo carga en cada espacio, nunca vacío | P0 | Adultos, Jóvenes, Niños | 4 | Chus sube/integra · Cuqui verifica |
| 31 | PM-031 | 5 | Juegos: sin repetidos, diferenciados por edad y lógica | P1 | Adultos, Jóvenes, Niños | 8 | Chus sube/integra · Cuqui verifica |
| 32 | PM-032 | 5 | Juegos Niños: sumas/restas con ábaco o deditos | P1 | Niños | 4 | Chus sube/integra · Cuqui verifica |
| 33 | PM-033 | 5 | Juegos Niños: rompecabezas okapi funcional completo | P1 | Niños | 5 | Chus sube/integra · Cuqui verifica |
| 34 | PM-034 | 5 | Juegos Niños: sopa de letras funcional y hablada | P0 | Niños | 4 | Chus sube/integra · Cuqui verifica |
| 35 | PM-035 | 5 | Juegos: lógica con respuesta y qué sigue | P0 | Jóvenes, Niños | 6 | Chus sube/integra · Cuqui verifica |
| 36 | PM-036 | 5 | Juegos: explicación, cada toque responde, estrellas solo al completar | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 47 | Chus sube/integra · Cuqui verifica |
| 37 | PM-037 | 5 | Vida diaria: rutinas con pasos por edad | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 15 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 38 | PM-038 | 5 | Vida diaria: perfil sensorial real y programable | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 13 | Chus sube/integra · Cuqui verifica |
| 39 | PM-039 | 5 | Vida diaria: recetas completas, seguras y por edad | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 18 | Chus sube/integra · Cuqui verifica |
| 40 | PM-040 | 5 | Vida diaria: ajustes, favoritos, ayuda y perfil | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 23 | Chus sube/integra · Cuqui verifica |
| 41 | PM-041 | 5 | Juegos: ningún toque sin respuesta | P1 | Adultos, Jóvenes | 2 | Chus sube/integra · Cuqui verifica |
| 42 | PM-042 | 6 | Seguridad: PIN de Padres (crear, olvidar, intentos, sesión) | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 25 | Chus sube/integra · Cuqui verifica |
| 43 | PM-043 | 6 | Seguridad: Okapizo Conecta 18+ directo, moderación y datos mínimos | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 27 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 44 | PM-044 | 6 | Seguridad: SOS único con consejo por problema y confirmación | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 28 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 45 | PM-045 | 6 | Legal: consentimiento desmarcado y explícito | P0 | Familia/Padres, Global | 5 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 46 | PM-046 | 6 | Legal/privacidad: RGPD, menores y datos mínimos | P0 | Adultos, Global, Jóvenes | 11 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 47 | PM-047 | 6 | Legal: términos/privacidad ES/EN equivalentes y sincronizados | P0 | Adultos, Familia/Padres, Global, Jóvenes | 18 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 48 | PM-048 | 6 | Contenido: sin promesas médicas ni sustituir profesionales | P0 | Global | 4 | Chus sube/integra · Cuqui verifica |
| 49 | PM-049 | 6 | Contenido: créditos públicos Mariangel/Maikel | P0 | Audiolibros (por edad), Global | 2 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 50 | PM-050 | 6 | Contenido: misión en lectura fácil y por qué un okapi | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 17 | Chus sube/integra · Cuqui verifica |
| 51 | PM-051 | 6 | Legal: licencia de pictogramas y marca | P0 | Familia/Padres, Global, Niños | 5 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 52 | PM-052 | 6 | Accesibilidad: lector de pantalla, etiquetas y foco | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 5 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 53 | PM-053 | 6 | Accesibilidad: tamaño táctil mínimo por edad | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 6 | Chus sube/integra · Cuqui verifica |
| 54 | PM-054 | 6 | Accesibilidad: contraste AA y texto grande | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 9 | Chus sube/integra · Cuqui verifica |
| 55 | PM-055 | 6 | Accesibilidad: uso sin leer y sin hablar | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 7 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 56 | PM-056 | 6 | Accesibilidad: motricidad sin arrastres obligatorios | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 5 | Darwin/Mariangel deciden · Cuqui prepara · Chus sube |
| 57 | PM-057 | 6 | Accesibilidad: reducción de movimiento y ruido | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 5 | Chus sube/integra · Cuqui verifica |
| 58 | PM-058 | 6 | Accesibilidad: móvil estrecho 320-430px sin recortes | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 7 | Chus sube/integra · Cuqui verifica |
| 59 | PM-059 | 6 | Rendimiento: offline y descarga visible | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 17 | Chus sube/integra · Cuqui verifica |
| 60 | PM-060 | 6 | Rendimiento: errores y Loading con salida/reintentar | P0 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 10 | Chus sube/integra · Cuqui verifica |
| 61 | PM-061 | 6 | Rendimiento: peso, carga y presupuesto de velocidad | P1 | Adultos, Familia/Padres, Global, Jóvenes, Niños | 11 | Chus sube/integra · Cuqui verifica |
| 62 | PM-062 | 6 | Verificación: matriz de móviles reales y oído | P1 | Adultos, Familia/Padres, Jóvenes, Niños | 4 | Chus sube/integra · Cuqui verifica |
| 63 | PM-063 | 6 | Seguridad: enlaces externos, sin publicidad/rastreo | P0 | Adultos, Global, Jóvenes | 11 | Chus sube/integra · Cuqui verifica |
| 64 | PM-064 | 6 | Seguridad: micrófono y privacidad de la voz del niño | P0 | Global, Niños | 3 | Chus sube/integra · Cuqui verifica |
| 65 | PM-065 | 6 | Contenido: tono de empoderamiento sin lástima | P1 | Global | 1 | Chus sube/integra · Cuqui verifica |
| 66 | PM-066 | 6 | Verificación: datos correctos y móviles reales | P1 | Global | 3 | Chus sube/integra · Cuqui verifica |
| 67 | PM-067 | 6 | Seguridad: barrera visual entre espacios | P0 | Niños | 1 | Chus sube/integra · Cuqui verifica |

## Detalle por ítem


### Sprint 1 · Arquitectura y logo

#### PM-001 · Arquitectura: una capa por espacio, sin residuos ni app vieja (P0, 26 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Capas apiladas bienvenida/Familia/Niños se tapan; páginas viejas entrepuestas al entrar | Residuos de logos viejos, imágenes repetidas y páginas anteriores entrepuestas | Al entrar a Jóvenes quedan capas de bienvenida/Familia/Niños tapando o asomando debajo; se ven páginas viejas entrepuestas.
- **Solución ya planteada:** Renderizar solo Niños activo; retirar capas ajenas del DOM visible y de navegación; una ruta por espacio | Inventario y purga assets viejos; contar logos/imágenes por pantalla; caché versionada sin servir v337/v350 mezclada | Renderizar solo Jóvenes activo; desmontar del DOM capas ajenas (no display:none); una ruta por espacio; transición sin duplicar.
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N01; VIS-N:N44; VIS-JA:J-01; VIS-JA:A-01; VIS-F:F01; VIS-F:F02; VIS-F:F10; AUD-N:AN11; AUD-JA:JA-11; AUD-JA:JA-14; AUD-JA:AA-11; AUD-JA:AA-14; FUN-N:FN01; FUN-N:FN51; FUN-JA:FJ-01; FUN-JA:FJ-39; FUN-JA:FA-01; FUN-JA:FA-42; FUN-F:FF01; FUN-F:FF02; SEG:S29; ACC:G11; ACC:N09; ACC:J09; ACC:A09; ACC:F09
#### PM-002 · Arquitectura: selector, perfiles por edad y cambiar de espacio (P0, 21 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Entrada directa sin selector visible ni cambiar espacio/idioma | Perfil de 15 años dentro de Niños; nombre/edad/voz arrastrados entre espacios | Hueco 9-10 años y menores de 4 sin espacio claro
- **Solución ya planteada:** Botón visible Cambiar espacio/idioma en inicio Niños; cambio en máx. 2 toques y retorno exacto | Filtrar perfiles por rango; independizar nombre, edad, avatar, idioma y voz por espacio; validación al crear/editar | Rangos continuos Niños 2-10 con bandas 2-3 temprana, 4-8 principal, 9-10 puente; Jóvenes 11-17
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N02; VIS-N:N03; VIS-N:N04; VIS-N:N23; VIS-JA:J-03; VIS-JA:J-04; VIS-F:F04; AUD-FA:FA-28; AUD-FA:FA-30; FUN-N:FN03; FUN-N:FN04; FUN-N:FN05; FUN-JA:FJ-02; FUN-JA:FJ-05; FUN-JA:FJ-37; FUN-JA:FA-02; FUN-F:FF03; FUN-F:FF04; FUN-F:FF58; SEG:S06; SEG:S07
#### PM-003 · Identidad: un solo logo oficial, sin repetidos ni viejos (P0, 7 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Familia/Padres, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Logo okapi duplicado grande+pequeño, tercero en audiolibros/juegos, franja recortada; hasta 5 imágenes de logo | Logo grande+pequeño, tercero en tarjetas/juegos/audiolibros y franja recortada; residuos de logos viejos. | Logo duplicado, tercero tarjetas, franja recortada, logos viejos.
- **Solución ya planteada:** Un solo logo v304 emblema+wordmark por pantalla, tamaño fijo, object-fit contain, cabecera crema; eliminar duplicados/ocultos/viejos | Un solo logo v304 emblema+wordmark, bloque único OkapiLogo, object-fit:contain, aire ≥16px; home 132–144px, internas 104–120px; tarjetas con icono propio, nunca logo corporativo; borrar assets viejos del bundle. | Un logo v304 bloque único contain, home 132–144px internas 104–120px, tarjetas icono propio, borrar assets viejos.
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N05; VIS-JA:J-02; VIS-JA:A-02; VIS-F:F06; VIS-F:F07; VIS-F:F08; AUD-FA:AB-04
#### PM-004 · Identidad: avatares del borrador por edad, dignos y sin solapar (P0, 8 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Avatares diminutos/solapados; Mamá/Papá juveniles y etiquetas tapadas | Avatar diminuto/palito/solapado, no corresponde al borrador aceptado de gente joven bonita. | Avatar diminuto/solapado/infantilizado, no borrador adulto digno.
- **Solución ya planteada:** Avatares borrador aceptado niños bonitos amenos, grandes, misma paleta/trazo/caja; etiqueta fuera del círculo | Avatar ilustrado grande 96–112px selector, adolescente reconocible, etiqueta fuera del círculo, sin solapes a 360px; mismo estilo borrador. | Avatar adulto ilustrado grande 96–112px, etiqueta fuera, sin solapes 360px, diversidad digna.
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N26; VIS-JA:J-05; VIS-JA:A-05; VIS-F:F20; VIS-F:F21; VIS-F:F22; FUN-JA:FA-04; SEG:S33
#### PM-005 · Identidad: Inter única, botones e iconos armoniosos (P1, 12 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Botones degradados ruidosos, vacío visual y columna estrecha; letras sin armonía | Iconos mezclados emoji/línea; Food con diana; imagen no ayuda a la necesidad | Mezcla de tamaños/fuentes, letras pegadas Goal:to, ruido visual al leer.
- **Solución ya planteada:** Botones minimalistas crema/azul oscuro/dorado, Inter única, rejilla responsive, un primario por pantalla | Sistema único iconos literales mismo trazo/tamaño/color; cada icono = significado | Inter única 400/600/700; nada esencial <16px; título/frase objetivo/explicación recogible/Escuchar siempre visible; corregir cadenas ES/EN.
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N06; VIS-N:N25; VIS-JA:J-07; VIS-JA:J-08; VIS-JA:J-09; VIS-JA:A-06; VIS-JA:A-07; VIS-JA:A-08; VIS-F:F11; VIS-F:F12; VIS-F:F26; FUN-F:FF55
#### PM-006 · Entrada: bienvenida una sola vez, sin flotantes que tapen (P0, 9 comprobaciones fuente)

- **Espacios:** Familia/Padres, Global, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Bienvenida tardía/repetida y flotantes que tapan botones; versión tapa textos | Flotantes tapan botones/textos; sello v350 tapa contenido | Bienvenida tardía y repetida; aparece encima de lo ya abierto
- **Solución ya planteada:** Bienvenida solo primer arranque, modal real sin flotantes sobre formularios, versión discreta | Sin flotantes sobre formularios/botones; SOS no tapa acciones; versión discreta en pie Ajustes; safe-area inferior para barra acciones | Bienvenida solo primer arranque, antes de legal/selector; nunca reaparece en uso diario ni al tocar Persona confianza/Conecta; flujo lineal Bienvenida→Legal→Selector con Volver real
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N07; VIS-F:F14; VIS-F:F15; AUD-N:AN13; AUD-FA:FA-04; AUD-FA:FA-15; FUN-N:FN07; FUN-F:FF06; LEG:CL25
#### PM-007 · Entrada: clic = información completa (objetivo y función) (P0, 17 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Información larga de golpe/ruido; no se cumple limpio al abrir y detalle al clic | Juego sin explicación audible clara o beneficio genérico repetido en todos los juegos. | Tarjetas sin objetivo/función claro por enlace
- **Solución ya planteada:** Cada tarjeta: frase visible compacta + Escuchar siempre visible; detalle completo desplegable al clic/toque (objetivo, función, qué hará) y recogible; texto desplegado = texto de Escuchar | Una sola bocina Escuchar/Parar para «Explicación del juego (qué harás / para qué sirve)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Cada tarjeta frase qué harás/para qué + Escuchar
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-F:F16; AUD-N:AN32; AUD-N:AN36; AUD-N:AN40; AUD-N:AN44; FUN-N:FN13; FUN-JA:FJ-07; FUN-JA:FA-09; FUN-F:FF07; LEG:CL31; LEG:CL32; LEG:CL37; LEG:CL38; LEG:CL43; LEG:CL44; LEG:CL49; LEG:CL50
#### PM-008 · Arquitectura: Volver y navegación que vuelven de verdad (P0, 16 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Volver de pictogramas no sale / elimina recuadro | Volver no sale de pictogramas. | Volver no sale.
- **Solución ya planteada:** Volver regresa siempre a Niños; prueba automática navegación | Volver regresa a Jóvenes siempre, prueba automática navegación. | Volver a Adultos siempre + prueba navegación.
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N21; VIS-JA:J-15; VIS-JA:A-14; AUD-N:AN49; AUD-JA:JA-22; AUD-JA:JA-36; AUD-JA:AA-22; AUD-JA:AA-36; FUN-N:FN23; FUN-N:FN37; FUN-JA:FJ-06; FUN-JA:FJ-09; FUN-JA:FA-08; FUN-JA:FA-11; FUN-F:FF08; FUN-F:FF19
#### PM-009 · Arquitectura: Jóvenes ≠ Adultos y barrera entre espacios (P0, 4 comprobaciones fuente)

- **Espacios:** Adultos, Global. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Adultos casi idéntico a Jóvenes en estructura/contenido. | Adultos casi idéntico a Jóvenes, sin vida adulta propia | Capas viejas entrepuestas permiten ver Familia/Niños mezclados
- **Solución ya planteada:** Contenido adulto trabajo/salud/vivienda/dinero/relaciones/autonomía, tono digno, matriz distinta. | Contenido Adultos trabajo/salud/vivienda/dinero/relaciones; Jóvenes escuela/amigos/autonomía | Una ruta/capa por espacio, desmontar DOM anterior, guard de ruta por edad antes de renderizar
- **Lotes previos:** Lote A arquitectura/logo; logo-calma-pictogramas; botones-tipografía; plan productivo sprints 1.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:A-03; FUN-JA:FA-03; SEG:S08; SEG:S09

### Sprint 2 · Audiolibros

#### PM-010 · Audiolibros: catálogo y tarjetas por edad/categoría/voz (P0, 6 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Tarjeta audiolibro sin edad/categoría/voz/botón; duración inconsistente; portada-logo repetida | Libro 2 tarjeta sin edad/voz/botón, portada logo, duración inconsistente. | Libro3 tarjeta sin edad/voz/botón portada logo duración inestable.
- **Solución ya planteada:** Tarjeta edad 4-8, duración única, idioma, voz, portada real, botón Escuchar visible; un solo logo cabecera | Tarjeta 11–17, portada real, duración única, idioma/voz, botón Escuchar visible. | Tarjeta adultos portada real duración única idioma/voz Escuchar visible.
- **Lotes previos:** Lote D audiolibros; audiolibros-edad; auditoría audiolibros familia.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N36; VIS-JA:J-30; VIS-JA:A-30; AUD-FA:AB-09; FUN-JA:FJ-29; FUN-JA:FA-32
#### PM-011 · Audiolibros: inglés honesto y libro 2 EN (sin reproductor español) (P0, 19 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Inglés no subido pero abre reproductor español | Libro 2 ES 0:00 Loading mujer/hombre; EN abre reproductor español; sin capítulos/marcador/velocidad. | Libro3 ES 0:00 no suena mujer/hombre, EN abre ES, sin capítulos/continuar.
- **Solución ya planteada:** En EN 'English coming soon' sin reproductor ES hasta audio nativo mujer/hombre | Corregir fuente/MP3, estado real, EN coming soon sin reproductor ES, capítulos/marcador/velocidad/continuar. | Corregir fuente, EN coming soon, capítulos/marcador/velocidad/continuar.
- **Lotes previos:** Lote D audiolibros; audiolibros-edad; auditoría audiolibros familia.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Libro 2 EN: versión híbrida, frase retirada, he/they, US/UK (Darwin/Mariangel).
- **Fuentes:** VIS-N:N37; VIS-JA:J-31; VIS-JA:A-31; VIS-F:F39; AUD-JA:JA-43; AUD-JA:AA-42; AUD-FA:AB-15; AUD-FA:AB-19; AUD-FA:AB-20; AUD-FA:AB-21; AUD-FA:AB-22; AUD-FA:AB-24; FUN-N:FN45; FUN-JA:FJ-31; FUN-JA:FA-34; FUN-F:FF38; LEG:CL19; LEG:CL20; LEG:CL21
#### PM-012 · Audiolibros: apertura/cierre y créditos únicos (P0, 4 comprobaciones fuente)

- **Espacios:** Audiolibros (por edad), Global. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Capítulo oído es-2 mujer18/hombre10, es-3 25, es-4 13, en-5/6 anteriores 10+10 | Instrucciones editoriales leídas: app/reunión/recursos/viñetas37 es-3, cómo usar/repetir página es-1, nota temporal Nora es-6/en-6 | Falso final crédito duplicado es-2 ~59:07/64:51, es-3 ~82:19, es-4 ~51:00 luego recursos/epílogo y 2º crédito
- **Solución ya planteada:** Un audio continuo sin Capítulo/Chapter N; pausas naturales sin anunciar; capítulos solo tocables pantalla | Fuera aparato editorial del audiolibro o pieza separada aprobada; texto limpio narrar sin referencias visuales | Crédito solo final real: mensaje final+crédito completo nada después; recursos fuera o antes sin crédito
- **Lotes previos:** Lote D audiolibros; audiolibros-edad; auditoría audiolibros familia.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-FA:AB-11; AUD-FA:AB-12; AUD-FA:AB-14; LEG:CL18
#### PM-013 · Audiolibros: grabaciones faltantes y regrabaciones por archivo (P0, 3 comprobaciones fuente)

- **Espacios:** Audiolibros (por edad). **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Voz hombre ES no diferenciada: F0 156/143/144Hz ≈ mujer 153/148/149, duración +9,2-9,6% misma base ralentizada es-1/2/6 | es-2 mujer título suena No me cayó más 0:02 base+small | Faltan es-3 hombre, es-4 hombre, es-5 hombre; es-4 mujer rechazado mecanizado rehacer
- **Solución ya planteada:** Muestra voz hombre diferenciada aprobada oído antes regrabar; regenerar es-1/2/6 hombre y grabar 3/4/5 hombre con esa identidad | Verificar oído y regrabar intro callo acentuado si confirma | Grabar hombre diferenciado 3/4/5, rehacer es-4 mujer natural; no anunciar selector completo hasta matriz cerrada
- **Lotes previos:** Lote D audiolibros; audiolibros-edad; auditoría audiolibros familia.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-FA:AB-10; AUD-FA:AB-16; AUD-FA:AB-18
#### PM-014 · Audiolibros: reproductor que suena (carga, capítulos, marcador, velocidad) (P0, 33 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Familia/Padres, Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Audiolibro Niños único ~24 min, Loading atascado 0:07/0:00 y reproductor español dentro de inglés | Audiolibro largo sin capítulos, marcador continuar, velocidad ni temporizador | Tarjetas sin edad/voz/botón, duración inconsistente, portada logo
- **Solución ya planteada:** Corregir fuente/precarga, estado cargando/reproduciendo/pausa/error/reintentar; reproductor en idioma activo | Capítulos cortos visuales, continuar donde ibas, velocidad, temporizador sueño; sin capítulos hablados | Familia/Padres libros 5 «La carta que nunca quise escribir», 6 «Dos sillas en la ventana» y 4 «La ciudad donde nadie sobra» familiar; tarjeta portada propia+título+edad+categoría+duración única+idioma+voz+botón Escuchar visible
- **Lotes previos:** Lote D audiolibros; audiolibros-edad; auditoría audiolibros familia.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N35; VIS-N:N38; VIS-F:F38; AUD-N:AN50; AUD-N:AN51; AUD-JA:JA-40; AUD-JA:JA-41; AUD-JA:JA-42; AUD-JA:AA-40; AUD-JA:AA-41; AUD-FA:AB-01; AUD-FA:AB-02; AUD-FA:AB-03; AUD-FA:AB-05; AUD-FA:AB-06; AUD-FA:AB-07; AUD-FA:AB-26; FUN-N:FN43; FUN-N:FN44; FUN-N:FN46; FUN-JA:FJ-30; FUN-JA:FJ-38; FUN-JA:FA-33; FUN-F:FF34; FUN-F:FF35; FUN-F:FF36; FUN-F:FF37; FUN-F:FF39; FUN-F:FF56; ACC:N08; ACC:J08; ACC:A08; ACC:F08

### Sprint 3 · Idioma y voz

#### PM-015 · Audio: motor único Escuchar↔Parar, sin solapes ni cola (P0, 17 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Escuchar nunca pasa a Parar; riesgo de solapes/cola | Texto largo inline tapa contenido; clic no despliega limpio; Escuchar no siempre visible ni pasa a Parar. | Texto largo inline, clic no despliega, Escuchar/Parar no visible.
- **Solución ya planteada:** Escuchar alterna a Parar con estado visible; tocar otro audio detiene anterior sin cola; nada suena solo | Frase objetivo 1 línea + Ver explicación recogible al clic + Escuchar siempre visible que alterna Parar, sin cola/solapes. | Frase objetivo, explicación recogible clic, Escuchar siempre visible alterna Parar sin cola.
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N12; VIS-JA:J-18; VIS-JA:A-17; VIS-F:F44; AUD-N:AN04; AUD-N:AN05; AUD-JA:JA-01; AUD-JA:JA-02; AUD-JA:AA-01; AUD-JA:AA-02; AUD-FA:FA-01; AUD-FA:FA-02; AUD-FA:FA-03; FUN-N:FN12; FUN-JA:FJ-08; FUN-JA:FA-10; FUN-F:FF51
#### PM-016 · Audio: una explicación = una bocina = un audio único (P0, 6 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Bocinas/altavoces e información repetidos en Niños; la misma explicación puede aparecer/sonar más de una vez por capas viejas entrepuestas. | Audios que se repiten al tocar/navegar: riesgo de cola de audios atrasados y doble reproducción del mismo toque. | Familia mezclada/tapada; explicación repetida por capa vieja.
- **Solución ya planteada:** Un solo registro de audio por pantalla: ID único ninos.<area>.<pieza>.<idioma>.<voz>; desmontar capas DOM viejas; deduplicar por hash de archivo y por texto; una sola bocina Escuchar visible por explicación. | Un único reproductor global (singleton): cada toque cancela el anterior, limpia cola, debounce 300 ms e ignora doble toque; al navegar, stop+unload. | Una sola bocina Escuchar/Parar para «Explicación Familia», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN01; AUD-N:AN02; AUD-N:AN20; AUD-JA:JA-03; AUD-JA:AA-03; AUD-FA:AB-25
#### PM-017 · Audio: sin chasquidos (recorte, fundidos, normalización) (P0, 5 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Familia/Padres, Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Se escuchan muchos chasquidos al reproducir/parar/cambiar de audio. | Se escuchan muchos chasquidos; cortes al empezar/parar y en bucles. | Chasquidos/clics al empezar/parar/cambiar altavoz y cortes bruscos (reportado Mariangel 2026-12-27); en audiolibros no detectables fiables por métricas
- **Solución ya planteada:** Revisar cada archivo: recorte sin clic inicial/final, fundido 30-50 ms entrada/salida, normalizar volumen, sin cortes a mitad de palabra; precargar y reproducir tras gesto, no crear/destruir reproductor por toque; Parar con fundido corto, no corte seco. | Remasterizar cada archivo: quitar DC/clics con de-click, recortar silencios, fundido 8–15 ms inicio/fin, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, sin clipping; bucles Calma crossfade 3–5 s; entregar hash, duración y medición por archivo. | Fade in/out 30-80ms, sin cortes a cero, room tone, normalizar -20 LUFS aprox, de-click/de-esser suave, reexportar desde fuente no MP3; registrar timestamp de cada chasquido oído
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN03; AUD-JA:JA-05; AUD-JA:AA-05; AUD-FA:FA-09; AUD-FA:AB-23
#### PM-018 · Voz: humana cálida mujer/hombre, fuera TTS robotizado (P0, 12 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Woman marcado pero suena Man en Mi amigo; etiquetas voz no coinciden. | Woman/Man no coincide pantalla/sonido. | Voces mecanizadas/robotizadas tipo TTS del dispositivo, no cálidas.
- **Solución ya planteada:** Fuente única voz mujer/hombre persistente Jóvenes, etiqueta en idioma activo, aplicada a todo audio. | Fuente única voz persistente Adultos todo audio. | Sustituir TTS por voz natural cálida grabada mujer y hombre ES; inglés nativo mujer y hombre (en-GB fijado en lote A); misma pareja de voces en todo Niños.
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:J-20; VIS-JA:A-19; AUD-N:AN06; AUD-N:AN07; AUD-JA:JA-06; AUD-JA:JA-07; AUD-JA:AA-06; AUD-JA:AA-07; AUD-FA:AB-17; FUN-JA:FJ-04; FUN-F:FF50; SEG:S41
#### PM-019 · Idioma: ES/EN espejo, inglés nativo mujer/hombre (P0, 16 comprobaciones fuente)

- **Espacios:** Adultos, Audiolibros (por edad), Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Inglés con español visible y español con inglés de fondo en Niños | Espacios perdidos tipo Goal:to / ChooseInstall; palabras pegadas | Inglés con español visible y español con inglés de fondo.
- **Solución ya planteada:** Diccionario i18n completo 614 cadenas; QA que busque cadenas ES en EN y viceversa | Corregir plantillas y revisar cada cadena ES/EN letra a letra, Inter y ritmo de lectura fácil | Diccionario i18n completo en-GB, QA automática cero cadenas ajenas, avisos/recompensas traducidos.
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N09; VIS-N:N10; VIS-JA:J-19; VIS-JA:A-18; VIS-F:F46; AUD-N:AN08; AUD-JA:JA-08; AUD-JA:JA-09; AUD-JA:AA-08; AUD-JA:AA-09; AUD-FA:AB-27; FUN-JA:FJ-03; FUN-JA:FA-05; ACC:G18; LEG:CL07; LEG:CL08
#### PM-020 · Audio: ningún altavoz mudo; volumen y claridad parejos (P1, 5 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Jóvenes, Niños. **Responsable:** Cuqui prepara/verifica audio · Chus sube.
- **Problema unificado:** Donde falta audio, la bocina queda muda o no existe: niño no lector/no verbal sin voz. | Sin estándar de volumen/velocidad: piezas que se oyen bajo, rápido o tapadas por sonidos de juego/Calma. | Saltos de volumen entre explicación, pictograma, Calma, juego y audiolibro obligan a reajustar.
- **Solución ya planteada:** Toda acción tocable con significado tiene audio único; si un archivo falta, no mostrar bocina muda: registrar faltante y grabar texto exacto de esta auditoría antes de subir. | Normalizar voz, velocidad pausada infantil, bajar sonidos de fondo al hablar (ducking) y nunca voz+sonido compitiendo. | Remasterizar cada archivo: quitar DC/clics con de-click, recortar silencios, fundido 8–15 ms inicio/fin, true-peak ≤-1 dBTP, sonoridad uniforme aprox. -16 LUFS voz, sin clipping; bucles Calma crossfade 3–5 s; entregar hash, duración y medición por archivo. Calma inicio bajo con fundido y máximo interno limitado.
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN09; AUD-N:AN10; AUD-JA:JA-12; AUD-JA:AA-12; AUD-FA:FA-10
#### PM-021 · Idioma: cambiar idioma sin perder partida ni salir (P0, 8 comprobaciones fuente)

- **Espacios:** Audiolibros (por edad), Familia/Padres, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Orientación larga repetida; información completa no aparece limpia al hacer clic | Inglés con español visible/audible y español con inglés de fondo en Familia/legal/Mi amigo | Palabras pegadas/espacios perdidos tipo Goal:to, ChooseInstall; texto Escuchar ≠ texto visible
- **Solución ya planteada:** Frase visible compacta + explicación desplegable/recogible al clic + Escuchar siempre visible | Diccionario i18n único 614 cadenas; un idioma por pantalla/audio; QA automática cadenas ES en EN y viceversa; EN en-GB nativo | Plantillas letra a letra; texto desplegado = texto exacto Escuchar; revisión espacios/puntuación antes integrar
- **Lotes previos:** Lote A idioma/voz (diccionario 614, matriz oído 1.420); altavoces; cinco tareas 02.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Revisión profesional RGPD/marca antes de publicar.
- **Fuentes:** VIS-N:N08; AUD-FA:FA-06; AUD-FA:FA-07; AUD-FA:AB-08; FUN-N:FN08; FUN-N:FN09; FUN-N:FN10; FUN-F:FF49

### Sprint 4 · Niños y comunicación por espacio

#### PM-022 · Pictogramas: lista completa por edad, frío/calor, frase y favoritos (P0, 4 comprobaciones fuente)

- **Espacios:** Adultos, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Bocina «Sensación: Tengo frío» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja. | Bocina «Sensación: Tengo calor» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja. | Tengo frío, Tengo calor y Mi familia sin audio verificado/reflejado.
- **Solución ya planteada:** Una sola bocina Escuchar/Parar para «Sensación: Tengo frío», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. Deduplicar: este audio existe también como pictograma individual; usar un solo archivo/ID compartido, no dos bocinas ni dos grabaciones. | Una sola bocina Escuchar/Parar para «Sensación: Tengo calor», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. Deduplicar: este audio existe también como pictograma individual; usar un solo archivo/ID compartido, no dos bocinas ni dos grabaciones. | Agregar/reflejar audios ES/EN mujer/hombre y probar en móvil.
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN18; AUD-N:AN19; AUD-JA:JA-20; AUD-JA:AA-20
#### PM-023 · Pictogramas: acceso directo e icono = significado protagonista (P0, 36 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Icono pictogramas pequeño/genérico igual por edad; no protagonista | Pictogramas escondidos tras Mi voz | Pictogramas ambiguos Jugar/Terminado/Feliz/Dolor, solo 20, sin categorías/frase/favoritos; faltan Tengo frío/calor
- **Solución ya planteada:** Logo pictogramas grande bocadillo azul rejilla 2x2 corazón/gota/mano/casa arcos dorados, variante niños atractiva | Pictogramas directo a cuadrícula en un toque; Mi voz pestaña secundaria | Set claro por edad icono=significado, categorías, barra de frase, favoritos, frío/calor, etiqueta visible sin tapar
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N14; VIS-N:N19; VIS-N:N20; VIS-JA:J-06; VIS-JA:J-13; VIS-JA:J-14; VIS-JA:A-04; VIS-JA:A-12; VIS-JA:A-13; VIS-F:F23; VIS-F:F24; VIS-F:F25; AUD-N:AN12; AUD-N:AN14; AUD-N:AN15; AUD-N:AN16; AUD-N:AN17; AUD-N:AN23; AUD-JA:JA-19; AUD-JA:JA-21; AUD-JA:AA-19; AUD-JA:AA-21; AUD-FA:FA-13; FUN-N:FN19; FUN-N:FN20; FUN-N:FN21; FUN-N:FN22; FUN-JA:FJ-13; FUN-JA:FJ-14; FUN-JA:FJ-15; FUN-JA:FA-06; FUN-JA:FA-15; FUN-JA:FA-16; FUN-JA:FA-17; FUN-F:FF18; LEG:CL23
#### PM-024 · Mi amigo Niños: solo repetidor «Repite conmigo» (P0, 2 comprobaciones fuente)

- **Espacios:** Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Mi amigo Niños pide escribir, no repite y da opciones adultas/crisis | Mi amigo pide escribir, no repite y da opciones adultas; falta saludo repetidor.
- **Solución ya planteada:** Solo repetidor 'Repite conmigo / Say it with me' con micrófono; todo lo que diga el niño OKAPIZO lo repite; sin textos largos | Una sola bocina Escuchar/Parar para «Saludo repetidor «Repite conmigo»», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N15; AUD-N:AN21
#### PM-025 · Mi amigo: seguridad y protocolo ante daño/crisis (P0, 7 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Seguridad ante daño sin protocolo claro y en idioma equivocado. | Daño sin protocolo; autodaño en inglés | Ante daño no hay protocolo claro ni paso a adulto confianza/SOS
- **Solución ya planteada:** Texto lectura fácil lote B + Persona de confianza + SOS grande; nunca llamada automática. | Protocolo protección infantil en idioma elegido, adulto confianza, sin consejo médico | Texto lectura fácil, botón adulto confianza y SOS; sin prometer terapia; registro solo con consentimiento
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** SOS Niños: incluir «Alguien me hace daño» (protección infantil).
- **Fuentes:** AUD-JA:JA-18; AUD-JA:AA-18; FUN-N:FN17; FUN-JA:FJ-12; FUN-JA:FA-14; FUN-F:FF16; SEG:S17
#### PM-026 · Mi amigo Jóvenes/Adultos/Padres: respuestas específicas, no genéricas (P0, 25 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Respuestas genéricas iguales para hambre/miedo/ruido/dolor | Diálogo Mi amigo cortado y sin avatar OKAPIZO/Okapi amigo | Diálogo cortado, sin avatar OKAPIZO, título/campo/Enviar no siempre visibles.
- **Solución ya planteada:** Respuesta específica breve por idea con pictograma y botón de acción, 17 ideas exactas | Diálogo dentro del viewport, cabecera fija con Okapi amigo, marcador corto, título/campo/Enviar visibles | Ventana dentro viewport, cabecera fija avatar okapi, campo y Enviar fijos, marcador corto.
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N16; VIS-N:N18; VIS-JA:J-16; VIS-JA:J-17; VIS-JA:A-15; VIS-JA:A-16; AUD-N:AN22; AUD-JA:JA-15; AUD-JA:JA-16; AUD-JA:JA-17; AUD-JA:AA-15; AUD-JA:AA-16; AUD-JA:AA-17; AUD-FA:FA-17; FUN-N:FN14; FUN-N:FN16; FUN-N:FN18; FUN-JA:FJ-10; FUN-JA:FJ-11; FUN-JA:FA-12; FUN-JA:FA-13; FUN-F:FF15; SEG:S18; SEG:S19; LEG:CL02
#### PM-027 · Calma: hoja y ondas verde agua, colores elegibles (P1, 2 comprobaciones fuente)

- **Espacios:** Adultos, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Calma es luna pálida confundible con Noche: imagen no corresponde a calma | Calma luna igual Noche, imagen no corresponde.
- **Solución ya planteada:** Logo Calma hoja/ondas verde agua #DCEFEA/#256B66 dorado #D9A441, sin luna; variantes por edad | Hoja+ondas verde agua sin luna, variante adulta sobria.
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N13; VIS-JA:A-09
#### PM-028 · Calma: pantalla propia alcanzable, sonidos y temporizador (P0, 38 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Calma se abre debajo del inicio, inalcanzable; parece que no pasa nada | Calma luna pálida igual que Noche: imagen de otra cosa. | Calma se abre debajo del inicio, parece que no pasa nada.
- **Solución ya planteada:** Calma pantalla propia que sustituye inicio, scroll al abrir, Volver claro | Calma hoja+ondas verde agua #dcefea/#256b66 dorado suave, sin luna; Noche luna separada. | Pantalla propia que sustituye home, scroll arriba, Volver claro, Escuchar/Parar visible.
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N22; VIS-JA:J-10; VIS-JA:J-11; VIS-JA:J-12; VIS-JA:A-10; VIS-JA:A-11; AUD-N:AN25; AUD-N:AN26; AUD-N:AN27; AUD-N:AN28; AUD-N:AN29; AUD-N:AN30; AUD-N:AN31; AUD-JA:JA-23; AUD-JA:JA-24; AUD-JA:JA-25; AUD-JA:JA-26; AUD-JA:JA-27; AUD-JA:JA-28; AUD-JA:JA-29; AUD-JA:AA-23; AUD-JA:AA-24; AUD-JA:AA-25; AUD-JA:AA-26; AUD-JA:AA-27; AUD-JA:AA-28; AUD-JA:AA-29; AUD-FA:FA-18; FUN-N:FN24; FUN-N:FN25; FUN-N:FN26; FUN-JA:FJ-16; FUN-JA:FJ-17; FUN-JA:FA-18; FUN-JA:FA-19; FUN-F:FF20; FUN-F:FF21; FUN-F:FF29
#### PM-029 · Mi familia / Mi voz: acceso y audio por espacio (P0, 4 comprobaciones fuente)

- **Espacios:** Familia/Padres. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Pictograma Familia sin audio en todos los espacios (ALT-055..062 falla) y explicación Familia falla (ALT-075..082) | Frases familia y nombres personalizados sin audio garantizado; foto solo editable Padres PIN no verificado interior | Explicación Mi voz, cada pictograma y frase completa sin verificar (ALT-049..054)
- **Solución ya planteada:** Tocar foto/pictograma dice nombre exacto ES/EN mujer/hombre, 2º toque para; explicación propia; nunca mudo | Frases rápidas por rol con altavoz propio, tocar otra cancela; nombres/fotos solo Padres PIN, guardados en dispositivo, borrado con confirmación | Pictogramas directo protagonistas, categorías/frase/favoritos, voz ES/EN mujer/hombre, Volver vuelve
- **Lotes previos:** Lote B Mi amigo/pictogramas/Calma; paquete-ninos; cinco tareas 03-04; calma-colores.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-FA:FA-11; AUD-FA:FA-12; AUD-FA:FA-16; FUN-F:FF17

### Sprint 5 · Juegos y vida diaria

#### PM-030 · Juegos: catálogo carga en cada espacio, nunca vacío (P0, 4 comprobaciones fuente)

- **Espacios:** Adultos, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Juegos Niños sale vacío en ES/EN | Juegos Niños vacío ES/EN | Juegos salen a formato viejo /app/juegos/, imagen rota y sin beneficio por juego
- **Solución ya planteada:** Corregir render/datos space=nino; cargar 4 juegos Niños; si no hay, mensaje claro nunca blanco | Cargar 4 juegos hereda space/lang sin preguntar idioma | Lista dentro de app nueva, logo/nombre por juego, beneficio y objetivo antes de jugar
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N24; FUN-N:FN27; FUN-JA:FJ-18; FUN-JA:FA-20
#### PM-031 · Juegos: sin repetidos, diferenciados por edad y lógica (P1, 8 comprobaciones fuente)

- **Espacios:** Adultos, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Juegos repetidos / misma mecánica con otro nombre; energía repetida en catálogo | Ruta corazón/Misión autonomía/energía se repiten en mecánica/objetivo. | Jardín interior y Ciudad tranquila iguales sin lógica.
- **Solución ya planteada:** Diferenciar mecánica/objetivo en pantalla o sustituir duplicado; Niños: rompecabezas, sopa, sumas ábaco, lógica distintos | Diferenciar: corazón=emociones, mundo=crear entorno, lógica=reto, autonomía=pasos vida diaria; imágenes según necesidad adolescente. | Jardín mirar dentro energía/calma; Ciudad mirar fuera autonomía/mapa, mecánica/imagen distintas.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N28; VIS-JA:J-23; VIS-JA:A-21; VIS-JA:A-22; VIS-JA:A-23; AUD-JA:AA-34; FUN-N:FN29; FUN-JA:FA-24
#### PM-032 · Juegos Niños: sumas/restas con ábaco o deditos (P1, 4 comprobaciones fuente)

- **Espacios:** Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Bocina «Instrucción / qué sigue» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja. | Bocina «Respuesta, valoración y solución (regla)» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja. | Bocina «Cierre, gratificación y mensaje OKAPIZO» lista sin reflejar en app y audio sin verificar: en Niños puede faltar o sonar la versión vieja.
- **Solución ya planteada:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN41; AUD-N:AN42; AUD-N:AN43; FUN-N:FN35
#### PM-033 · Juegos Niños: rompecabezas okapi funcional completo (P1, 5 comprobaciones fuente)

- **Espacios:** Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Rompecabezas debe ser okapi real bonito reconocible y todo funcional; colores armoniosos | Bocina «Instrucción / qué sigue» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre. | Bocina «Respuesta, valoración y solución (regla)» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre.
- **Solución ya planteada:** Piezas grandes, imagen okapi real, colores crema/azul/dorado sin ruido, pista, celebración, Escuchar/Parar | Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N32; AUD-N:AN33; AUD-N:AN34; AUD-N:AN35; FUN-N:FN33
#### PM-034 · Juegos Niños: sopa de letras funcional y hablada (P0, 4 comprobaciones fuente)

- **Espacios:** Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Bocina «Instrucción / qué sigue» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta. | Bocina «Respuesta, valoración y solución (regla)» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta. | Bocina «Cierre, gratificación y mensaje OKAPIZO» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Solución ya planteada:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN37; AUD-N:AN38; AUD-N:AN39; FUN-N:FN34
#### PM-035 · Juegos: lógica con respuesta y qué sigue (P0, 6 comprobaciones fuente)

- **Espacios:** Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Bocina «Instrucción / qué sigue» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta. | Bocina «Respuesta, valoración y solución (regla)» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta. | Bocina «Cierre, gratificación y mensaje OKAPIZO» con falla reportada: no suena, suena robotizada/repetida o no coincide con su texto; a reverificar de oído pieza exacta.
- **Solución ya planteada:** Una sola bocina Escuchar/Parar para «Instrucción / qué sigue», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Respuesta, valoración y solución (regla)», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Una sola bocina Escuchar/Parar para «Cierre, gratificación y mensaje OKAPIZO», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN45; AUD-N:AN46; AUD-N:AN47; AUD-JA:JA-33; FUN-N:FN36; FUN-JA:FJ-21
#### PM-036 · Juegos: explicación, cada toque responde, estrellas solo al completar (P0, 47 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Beneficio genérico idéntico; no se sabe para qué están los juegos | Estrellas Completed antes de jugar y suman por navegar/escuchar; toasts solapados | Tocar pieza/opción no da respuesta/solución/qué sigue; avatar roto; imágenes rotas
- **Solución ya planteada:** Por juego: qué harás, función, objetivo, qué ganas; frase visible + explicación desplegable = Escuchar ES/EN | Estrellas solo al completar; contador único; aviso no bloqueante sin solape | OKAPIZO interactúa cada toque: valora, da solución, dice qué sigue, celebra con voz; reparar avatar/imágenes
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N27; VIS-N:N29; VIS-N:N30; VIS-N:N31; VIS-JA:J-21; VIS-JA:J-22; VIS-JA:J-24; VIS-JA:J-26; VIS-JA:A-20; VIS-JA:A-24; VIS-JA:A-26; VIS-F:F43; AUD-N:AN48; AUD-JA:JA-10; AUD-JA:JA-30; AUD-JA:JA-31; AUD-JA:JA-32; AUD-JA:JA-35; AUD-JA:AA-10; AUD-JA:AA-30; AUD-JA:AA-31; AUD-JA:AA-32; AUD-JA:AA-33; AUD-JA:AA-35; AUD-FA:FA-19; FUN-N:FN28; FUN-N:FN30; FUN-N:FN31; FUN-N:FN32; FUN-N:FN38; FUN-N:FN58; FUN-JA:FJ-19; FUN-JA:FJ-20; FUN-JA:FJ-23; FUN-JA:FJ-24; FUN-JA:FA-21; FUN-JA:FA-22; FUN-JA:FA-23; FUN-JA:FA-25; FUN-JA:FA-26; FUN-F:FF27; FUN-F:FF28; FUN-F:FF30; FUN-F:FF31; FUN-F:FF32; FUN-F:FF33; SEG:S37
#### PM-037 · Vida diaria: rutinas con pasos por edad (P1, 15 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Rutinas prometen pasos y dan una frase; 'school or work' en Niños mezcla adulta | Rutinas prometen pasos y dan una frase; mezcla school/work adulta. | Rutinas una frase, mezcla escuela.
- **Solución ya planteada:** Pasos numerados con pictograma, marcar hecho, progreso; rutinas casa/escuela por banda edad | Pasos numerados pictograma escuela/amigos/mañana/noche, marcar hecho, progreso. | Pasos trabajo/casa/salud/mañana/noche pictograma marcar hecho progreso.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** SOS Niños: incluir «Alguien me hace daño» (protección infantil).
- **Fuentes:** VIS-N:N33; VIS-JA:J-27; VIS-JA:A-27; VIS-F:F41; AUD-N:AN52; AUD-N:AN53; AUD-JA:JA-37; AUD-JA:AA-37; AUD-FA:FA-20; FUN-N:FN39; FUN-N:FN40; FUN-JA:FJ-27; FUN-JA:FA-30; FUN-F:FF22; LEG:CL24
#### PM-038 · Vida diaria: perfil sensorial real y programable (P0, 13 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Sensorial promete texturas/compartir y solo hay interruptores | Promete texturas/compartir y solo hay interruptores. | Promete campos/compartir solo interruptores.
- **Solución ya planteada:** Campos qué calma, texturas, sonidos, guardar/compartir, audio de práctica programada | Campos qué calma/texturas/sonidos, guardar/compartir, audio práctica, estado visible. | Qué calma/texturas/sonidos guardar/compartir audio práctica estado visible.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N34; VIS-JA:J-28; VIS-JA:A-28; VIS-F:F42; AUD-N:AN55; AUD-JA:JA-38; AUD-JA:AA-38; AUD-FA:FA-22; FUN-N:FN41; FUN-JA:FJ-28; FUN-JA:FA-31; FUN-F:FF23; SEG:S35
#### PM-039 · Vida diaria: recetas completas, seguras y por edad (P0, 18 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Sin tiempo/alérgenos/supervisión; imagen no ayuda a cocinar seguro. | Recetas Adultos igual simples que Adolescentes, sin tiempo/alérgenos/seguridad. | Recetas sin tiempo/alérgenos/supervisión visibles; alcance seguridad
- **Solución ya planteada:** Ficha tiempo/dificultad/alérgenos/supervisión, pasos pictograma, snacks adolescentes seguros. | Recetas adultas más completas sencillas, tiempo/dificultad/alérgenos/seguridad pasos audio. | Ficha receta: tiempo, dificultad, alérgenos, supervisión/seguridad, pasos numerados con pictograma y Escuchar/Parar ES/EN; detalle al clic, tarjeta limpia al abrir
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:J-29; VIS-JA:A-29; VIS-F:F40; AUD-N:AN54; AUD-JA:JA-39; AUD-JA:AA-39; AUD-FA:FA-21; FUN-N:FN42; FUN-JA:FJ-25; FUN-JA:FJ-26; FUN-JA:FA-27; FUN-JA:FA-28; FUN-JA:FA-29; FUN-F:FF24; FUN-F:FF25; FUN-F:FF26; SEG:S36; LEG:CL15
#### PM-040 · Vida diaria: ajustes, favoritos, ayuda y perfil (P0, 23 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Imágenes infantiles/genéricas no ayudan escuela, amigos, autonomía adolescente. | Imágenes juveniles/genéricas no ayudan trabajo/salud/vivienda/dinero. | Sin ajustes/idioma propios; todo pasa por Padres PIN
- **Solución ya planteada:** Imágenes literales adolescentes escuela/amistad/transporte/autocuidado, bonitas sin ruido. | Imágenes literales adultas dignas según necesidad, bonitas sin ruido. | Ajustes locales por espacio (idioma, voz mujer/hombre, tamaño texto); Padres PIN solo para configurar perfiles/fotos/persona confianza; Adultos sin PIN padres
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:J-37; VIS-JA:A-37; VIS-F:F05; AUD-N:AN56; AUD-N:AN57; AUD-N:AN58; AUD-JA:JA-46; AUD-JA:AA-45; AUD-FA:FA-23; FUN-N:FN53; FUN-JA:FJ-36; FUN-JA:FJ-42; FUN-JA:FJ-45; FUN-JA:FJ-47; FUN-JA:FA-07; FUN-JA:FA-39; FUN-JA:FA-44; FUN-JA:FA-47; FUN-JA:FA-48; FUN-JA:FA-49; FUN-F:FF52; SEG:S31; SEG:S47
#### PM-041 · Juegos: ningún toque sin respuesta (P1, 2 comprobaciones fuente)

- **Espacios:** Adultos, Jóvenes. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Tocar opción no da solución/valoración/qué sigue. | Tocar no da solución/qué sigue.
- **Solución ya planteada:** OKAPIZO interactúa cada toque: valora, da solución, dice qué sigue, celebra con voz/texto. | OKAPIZO valora/soluciona/qué sigue voz+texto cada toque.
- **Lotes previos:** Lote C juegos/rutinas/sensorial/recetas; juegos-estudio-exhaustivo; cinco tareas 05; explicaciones-app-juegos.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:J-25; VIS-JA:A-25

### Sprint 6 · Seguridad, legal y accesibilidad

#### PM-042 · Seguridad: PIN de Padres (crear, olvidar, intentos, sesión) (P0, 25 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Sin ajustes/idioma propios; todo pasa por Padres PIN. | Adultos sin ajustes propios, pasa por Padres PIN infantiliza. | PIN sin crear primera vez
- **Solución ya planteada:** Ajustes/idioma/voz Jóvenes locales persistentes, PIN solo protección padres. | Ajustes/idioma/voz Adultos sin PIN padres, persistentes. | Primera vez ES «Crea tu PIN de padres (4 dígitos)»+«Repite tu PIN»+«Guardar PIN»; EN “Create your parents' PIN (4 digits)”/“Repeat your PIN”/“Save PIN”; alta separada del uso diario
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:J-35; VIS-JA:A-35; VIS-F:F27; VIS-F:F28; VIS-F:F29; VIS-F:F30; VIS-F:F47; AUD-FA:FA-14; AUD-FA:FA-31; AUD-FA:FA-32; FUN-N:FN02; FUN-N:FN06; FUN-F:FF43; FUN-F:FF44; FUN-F:FF45; FUN-F:FF53; FUN-F:FF54; SEG:S01; SEG:S02; SEG:S03; SEG:S04; SEG:S05; SEG:S42; SEG:S48; ACC:G02
#### PM-043 · Seguridad: Okapizo Conecta 18+ directo, moderación y datos mínimos (P0, 27 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Conecta abre bienvenida y re-pide datos, mezcla edades. | Conecta abre bienvenida re-pide datos, mezcla Familia. | Familia mezcla niño, Conecta 18+ y SOS sin señalizar edad/rol
- **Solución ya planteada:** Conecta Jóvenes directo, sin onboarding repetido, señalización edad y seguridad. | Conecta Adultos 18+ directo señalizado sin onboarding repetido. | Mapa Familia solo familiar: Mi familia, Rutinas, Recetas, Sensorial, Colección/audiolibros familia y enlaces claros a espacios; Conecta tarjeta 18+ separada; SOS único secundario
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Conecta Jóvenes: solo 18+ o supervisado (Darwin/Mariangel); SOS Niños: incluir «Alguien me hace daño» (protección infantil).
- **Fuentes:** VIS-JA:J-33; VIS-JA:A-33; VIS-F:F03; VIS-F:F37; VIS-F:F48; AUD-N:AN59; AUD-JA:JA-45; AUD-JA:AA-44; AUD-FA:FA-26; FUN-N:FN54; FUN-JA:FJ-33; FUN-JA:FJ-34; FUN-JA:FA-36; FUN-JA:FA-37; FUN-F:FF05; FUN-F:FF11; FUN-F:FF12; FUN-F:FF13; FUN-F:FF14; SEG:S10; SEG:S11; SEG:S12; SEG:S13; SEG:S43; SEG:S46; LEG:CL14; LEG:CL28
#### PM-044 · Seguridad: SOS único con consejo por problema y confirmación (P0, 28 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** SOS duplicado, lista emergencias dos veces, lista adulta en Niños y números tocables sin confirmación ni país preajustado | Persona de confianza abre bienvenida | SOS genérico sin consejo según problema
- **Solución ya planteada:** Un SOS niño simple: 112 España primero en ES, adulto de confianza, pictogramas; confirmación antes de llamar; lista completa solo Padres/Adultos | Enlazar a tarjeta contacto configurada por padres dentro de Niños | SOS pregunta qué pasa (ruido/miedo/dolor/perdido) y aconseja paso a paso con calma y pictogramas escuchable
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** SOS Niños: incluir «Alguien me hace daño» (protección infantil).
- **Fuentes:** VIS-N:N39; VIS-N:N40; VIS-N:N41; VIS-JA:J-32; VIS-JA:A-32; VIS-F:F35; VIS-F:F36; AUD-N:AN60; AUD-N:AN61; AUD-JA:JA-44; AUD-JA:AA-43; AUD-FA:FA-24; AUD-FA:FA-25; FUN-N:FN47; FUN-N:FN48; FUN-N:FN49; FUN-N:FN50; FUN-JA:FJ-32; FUN-JA:FA-35; FUN-F:FF40; FUN-F:FF41; FUN-F:FF42; SEG:S14; SEG:S15; SEG:S16; SEG:S32; SEG:S40; LEG:CL03
#### PM-045 · Legal: consentimiento desmarcado y explícito (P0, 5 comprobaciones fuente)

- **Espacios:** Familia/Padres, Global. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Consentimiento con casillas ya premarcadas | Casillas consentimiento premarcadas | Riesgo guardar/transmitir voz menor sin consentimiento
- **Solución ya planteada:** Casillas desmarcadas por defecto; «Aceptar/Accept» desactivado hasta marcar obligatorias; texto ES/EN «Antes de empezar, lee y acepta las condiciones. Puedes escucharlas tocando Escuchar.» / equivalente EN | Desmarcadas, elección libre, guardar/revocar | Procesar en dispositivo si posible, no almacenar audio, borrar al salir, aviso Padres claro
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Revisión profesional RGPD/marca antes de publicar.
- **Fuentes:** VIS-F:F31; FUN-F:FF46; SEG:S21; SEG:S22; LEG:CL12
#### PM-046 · Legal/privacidad: RGPD, menores y datos mínimos (P0, 11 comprobaciones fuente)

- **Espacios:** Adultos, Global, Jóvenes. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Datos perfil/sensorial/Conecta sin ver qué se guarda ni borrar | Qué se guarda/borrar no claro | Datos menores pueden pedirse de más en perfiles
- **Solución ya planteada:** Pantalla Mis datos: ver, exportar, borrar; consentimiento desmarcado | Mis datos ver/exportar/borrar consentimiento desmarcado | Solo alias/nombre pila, banda edad, avatar, idioma, voz; sin apellidos, dirección, cole, diagnóstico, foto obligatoria
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Revisión profesional RGPD/marca antes de publicar.
- **Fuentes:** FUN-JA:FJ-43; FUN-JA:FA-45; SEG:S24; SEG:S25; SEG:S26; LEG:CL13; LEG:CL27; LEG:CL34; LEG:CL40; LEG:CL46; LEG:CL52
#### PM-047 · Legal: términos/privacidad ES/EN equivalentes y sincronizados (P0, 18 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Logos que no cargan en legal | Legal v344 frente a app v350: versión desincronizada | Legal ES/EN no equivalentes (apartados distintos)
- **Solución ya planteada:** Un logo local empaquetado (sin dependencia red) alt=OKAPIZO; si falla imagen, wordmark texto Inter mismo tamaño; QA enlaces imagen legal ES/EN | Una sola fuente versión/fecha: legal sincronizado con versión app >v350, misma fecha ES/EN visible discreta al pie legal | Términos y privacidad misma estructura numerada ES y EN, mismos apartados, un idioma por pantalla con selector visible, sin flotantes sobre formulario
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Revisión profesional RGPD/marca antes de publicar.
- **Fuentes:** VIS-F:F09; VIS-F:F32; VIS-F:F33; VIS-F:F34; VIS-F:F45; AUD-FA:FA-27; FUN-JA:FJ-35; FUN-JA:FA-38; FUN-F:FF47; FUN-F:FF48; SEG:S23; LEG:CL10; LEG:CL11; LEG:CL26; LEG:CL33; LEG:CL39; LEG:CL45; LEG:CL51
#### PM-048 · Contenido: sin promesas médicas ni sustituir profesionales (P0, 4 comprobaciones fuente)

- **Espacios:** Global. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Claims tipo terapia/diagnóstico/cura en áreas (Mi amigo, Calma, sensorial, juegos) sin disclaimer visible | Sensorial promete texturas/compartir, solo interruptores; claims calma garantizada | Calma luna=Noche, sin colores/temporizador, promesa implícita
- **Solución ya planteada:** Retirar verbos curar/tratar/diagnosticar; sustituir por acompañar/orientar/practicar; disclaimer fijo en Acerca de, Mi amigo, Calma, Sensorial | Describir práctica sin garantizar efecto; perfil real guardable PIN | Hoja/ondas, colores, temporizador, lenguaje puede ayudar
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** LEG:CL01; LEG:CL16; LEG:CL17; LEG:CL22
#### PM-049 · Contenido: créditos públicos Mariangel/Maikel (P0, 2 comprobaciones fuente)

- **Espacios:** Audiolibros (por edad), Global. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Apertura inconsistente: omiten fundadores CEO escritores es-1/2/3/4 mujer; es-3/4 sin prefijo OKAPIZO, URL fundida okapizopunto.com | Página crédito solo Maikel; Mariangel pendiente página/app/beta
- **Solución ya planteada:** Plantilla única apertura título+De Maikel Duran y Mariangel Cañizalez, fundadores, CEO y escritores de OKAPIZO. okapizo punto com. Familia OKAPIZO. | Crédito público ambos donde Darwin/Mariangel decidan, sin inventar
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Crédito público de Mariangel en app/página/beta (Darwin/Mariangel).
- **Fuentes:** AUD-FA:AB-13; LEG:CL09
#### PM-050 · Contenido: misión en lectura fácil y por qué un okapi (P1, 17 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Misión larga sin lectura fácil y sin explicar por qué un okapi | Misión larga repetida inline sin lectura fácil ni por qué okapi. | Misión larga inline sin lectura fácil/okapi.
- **Solución ya planteada:** Lectura fácil con pictogramas, Escuchar/Parar y bloque: okapi animal real único/diferente, ser diferente no es ser menos | Misión página separada lectura fácil, Escuchar/Parar, okapi único diferente no es menos, home limpio. | Página separada lectura fácil Escuchar/Parar por qué okapi, home limpio.
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N42; VIS-JA:J-34; VIS-JA:A-34; VIS-F:F17; VIS-F:F18; VIS-F:F19; AUD-JA:JA-04; AUD-JA:JA-34; AUD-JA:JA-47; AUD-JA:AA-04; AUD-JA:AA-46; AUD-FA:FA-08; FUN-N:FN52; FUN-JA:FJ-22; FUN-F:FF10; LEG:CL05; LEG:CL06
#### PM-051 · Legal: licencia de pictogramas y marca (P0, 5 comprobaciones fuente)

- **Espacios:** Familia/Padres, Global, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Voz contradictoria Woman marcado / Man en Mi amigo; etiqueta no coincide con sonido | Voz contradictoria: marcado Woman suena Man (Mi amigo) y voz no persiste entre pantallas | Woman marcado pero suena Man; voz no persiste
- **Solución ya planteada:** Una sola fuente de voz mujer/hombre, etiquetas en idioma activo, persistente por perfil | Fuente única de verdad voz por perfil/espacio; ningún módulo usa voz sistema; cambiar detiene audio y confirma; muestra suena con voz elegida | Voz mujer/hombre persiste por perfil y etiqueta=sonido, ejemplos reales
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Libro 2 EN: versión híbrida, frase retirada, he/they, US/UK (Darwin/Mariangel); Pictogramas propios o Mulberry con atribución; no ARASAAC comercial (Darwin/Mariangel); Revisión profesional RGPD/marca antes de publicar.
- **Fuentes:** VIS-N:N11; AUD-FA:FA-05; FUN-N:FN11; LEG:CL29; LEG:CL30
#### PM-052 · Accesibilidad: lector de pantalla, etiquetas y foco (P0, 5 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Etiquetas/roles/foco no verificados; iconos y tarjetas pueden leerse como imagen/botón sin nombre | Etiquetas/foco/orden sin verificar en repetidor Repite conmigo, pictogramas 70, Calma, 4 juegos, audiolibro trampa ruido, rutinas, SOS simple | Etiquetas/foco/orden sin verificar en Mi amigo texto, pictogramas, Calma, juegos autonomía, recetas snacks, libro 2/Ciudad, SOS, Conecta supervisado/18+ decisión
- **Solución ya planteada:** HTML semántico, aria-label ES/EN en cada control, alt significativo o vacío decorativo, roles correctos, orden DOM=visual, foco visible dorado/azul 3px | Etiqueta ES/EN acción+resultado, encabezados jerárquicos, foco visible, anuncios aria-live solo importantes
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Conecta Jóvenes: solo 18+ o supervisado (Darwin/Mariangel); Revisión profesional RGPD/marca antes de publicar.
- **Fuentes:** ACC:G01; ACC:N01; ACC:J01; ACC:A01; ACC:F01
#### PM-053 · Accesibilidad: tamaño táctil mínimo por edad (P0, 6 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Objetivos pequeños, dorado sobre crema bajo contraste, letra sistema rompe solapes. | Objetivos pequeños/etiquetas tapadas a 360px | Botones/tarjetas pequeños o etiqueta tapada en Niños
- **Solución ya planteada:** Objetivos ≥48px, contraste texto ≥4.5:1 icono ≥3:1, dorado no texto pequeño, prueba letra grande 360px. | Mínimo 48x48px, Niños 56-64px, separación 8px, etiqueta fuera imagen, zona toque mayor que icono | 48px mínimo (Niños 56-64), separación 8px, etiqueta fuera, feedback toque
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-JA:J-36; ACC:G03; ACC:N02; ACC:J02; ACC:A02; ACC:F02
#### PM-054 · Accesibilidad: contraste AA y texto grande (P1, 9 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Etiquetas tapadas/pequeñas y contraste no garantizado a 360px | Objetivos pequeños, contraste dorado/crema, letra grande solapa. | Etiquetas tapadas/pequeñas contraste 360px no garantizado
- **Solución ya planteada:** Inter, tamaños por edad, contraste AA ≥4.5:1, objetivos táctiles grandes, etiqueta fuera de imagen | ≥48px, contraste AA, dorado no texto pequeño, prueba 360px letra grande. | Botones grandes Inter armonía crema/azul/dorado contraste AA, sin solapes
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N45; VIS-JA:A-36; FUN-N:FN57; ACC:G04; ACC:G05; ACC:N03; ACC:J03; ACC:A03; ACC:F03
#### PM-055 · Accesibilidad: uso sin leer y sin hablar (P0, 7 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Niño no lector / no verbal depende de texto largo; pictogramas no protagonistas | Depende texto largo, pictogramas no protagonistas | Dependencia texto largo; pictogramas no protagonistas en v350
- **Solución ya planteada:** Home Niños visual primero: pictogramas, repetidor, Calma, juegos con imagen+etiqueta corta+Escuchar; texto completo al clic | Todo flujo usable pictograma+Escuchar sin leer/escribir | Visual primero imagen+etiqueta corta+Escuchar, pictogramas 1 toque, frase/favoritos, clic detalle
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** Conecta Jóvenes: solo 18+ o supervisado (Darwin/Mariangel).
- **Fuentes:** VIS-N:N43; FUN-N:FN55; ACC:G06; ACC:N04; ACC:J04; ACC:A04; ACC:F04
#### PM-056 · Accesibilidad: motricidad sin arrastres obligatorios (P1, 5 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Darwin/Mariangel deciden · Cuqui prepara · Chus sube.
- **Problema unificado:** Arrastrar rompecabezas/toques precisos sin alternativa | Gestos precisos/arrastre/tiempo en Niños | Gestos precisos/arrastre/tiempo en Jóvenes
- **Solución ya planteada:** Alternativa tocar-tocar, imán amplio, deshacer, sin doble toque/arrastre obligatorio, tiempo ilimitado | Tocar-tocar, deshacer, sin temporizador punitivo, objetivos amplios
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Decisión pendiente:** SOS Niños: incluir «Alguien me hace daño» (protección infantil).
- **Fuentes:** ACC:G07; ACC:N05; ACC:J05; ACC:A05; ACC:F05
#### PM-057 · Accesibilidad: reducción de movimiento y ruido (P1, 5 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Animaciones/toasts solapados/estrellas pueden saturar | Animación/sonido/toast saturan Niños | Animación/sonido/toast saturan Jóvenes
- **Solución ya planteada:** prefers-reduced-motion, ajuste Calma visual, sin parpadeo/autoplay, un toast, volumen y silencio | Reducción movimiento, silencio, un aviso, Calma colores, nada autoplay
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** ACC:G08; ACC:N06; ACC:J06; ACC:A06; ACC:F06
#### PM-058 · Accesibilidad: móvil estrecho 320-430px sin recortes (P0, 7 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Vacío visual, columna estrecha, huecos y scroll confuso | Botones/contraste/foco no comprobados | Columna estrecha, vacío, tarjetas recortadas, diálogo cortado
- **Solución ya planteada:** Página max-width 560px móvil/720px escritorio, rejilla 2 col (1 col <360px, 3 col ≥700px), gap 12-16px, una barra scroll, sin scroll horizontal ni media fila vacía grande | ≥48px, AA, foco, pictograma+audio esencial | Responsive 320-430px, una columna, safe-area, cabecera/pie fijos sin tapar, un scroll
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-F:F13; FUN-JA:FA-40; ACC:G09; ACC:N07; ACC:J07; ACC:A07; ACC:F07
#### PM-059 · Rendimiento: offline y descarga visible (P1, 17 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Descargar/instalar y offline: audio descargado no garantizado, caché sirve versión antigua v337/v350 | Caché sirve versión/audio viejo tras actualizar | Offline no comprobado en juegos/pictogramas/rutinas
- **Solución ya planteada:** App nueva siempre, aviso actualización, descargado suena sin internet sin publicidad, invalidar caché audio viejo | Versionado sin caché vieja, aviso actualización, juegos offline sin anuncios | Juegos y pictogramas esenciales offline; aviso claro si audio/libro necesita descarga
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-FA:FA-29; FUN-N:FN56; FUN-JA:FJ-40; FUN-JA:FJ-41; FUN-JA:FA-43; FUN-F:FF09; SEG:S28; SEG:S30; ACC:G12; ACC:N10; ACC:J10; ACC:A10; ACC:F10; LEG:CL36; LEG:CL42; LEG:CL48; LEG:CL54
#### PM-060 · Rendimiento: errores y Loading con salida/reintentar (P0, 10 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Si audio falla queda Loading/silencio sin explicación ni Reintentar. | Loading atascado sin reintentar | Sin mensajes error/recuperación claros si falla carga/audio
- **Solución ya planteada:** Estado real Cargando/Reproduciendo/Pausa/Error; error visible + Reintentar; nunca bocina muda sin aviso. | Reintentar, error humano, Volver, nunca muerta | Error humano ES/EN, reintentar, Volver, nunca Loading eterno
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-JA:JA-13; AUD-JA:AA-13; FUN-JA:FA-41; FUN-F:FF57; ACC:G10; ACC:G15; ACC:N12; ACC:J12; ACC:A12; ACC:F12
#### PM-061 · Rendimiento: peso, carga y presupuesto de velocidad (P1, 11 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Global, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Audios largos/repetidos/chasquidos, formato no optimizado | Logos repetidos/imágenes rotas/grandes | Inicio pesado por capas DOM ocultas y precargas
- **Solución ya planteada:** MP3/AAC voz 64kbps mono normalizado de-click fade, deduplicar bocinas, precarga solo necesaria | SVG iconos, WebP/AVIF portadas responsive, lazy load, placeholder, purga viejos | Desmontar capas no activas, code-split por espacio, LCP<2.5s 4G, INP<200ms, CLS<0.1
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** ACC:G13; ACC:G14; ACC:G16; ACC:N11; ACC:N13; ACC:J11; ACC:J13; ACC:A11; ACC:A13; ACC:F11; ACC:F13
#### PM-062 · Verificación: matriz de móviles reales y oído (P1, 4 comprobaciones fuente)

- **Espacios:** Adultos, Familia/Padres, Jóvenes, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Sin evidencia móvil real/oído Niños | Sin evidencia móvil real/oído Jóvenes | Sin evidencia móvil real/oído Adultos
- **Solución ya planteada:** Prueba Android/iPhone/tablet, lector, datos/avión, ojo/oído Mariangel
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** ACC:N14; ACC:J14; ACC:A14; ACC:F14
#### PM-063 · Seguridad: enlaces externos, sin publicidad/rastreo (P0, 11 comprobaciones fuente)

- **Espacios:** Adultos, Global, Jóvenes. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Enlaces salen sin aviso ni vuelta clara | Recordatorios rutinas/Calma no verificados ni controlables | Salen sin aviso/vuelta
- **Solución ya planteada:** Aviso antes de salir, Volver a OKAPIZO y sin perder flujo | Opt-in por perfil, hora, Parar/desactivar fácil, sin ruido ansioso | Aviso, vuelta sin perder flujo
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** FUN-JA:FJ-44; FUN-JA:FJ-46; FUN-JA:FA-46; SEG:S27; SEG:S38; SEG:S44; SEG:S45; LEG:CL35; LEG:CL41; LEG:CL47; LEG:CL53
#### PM-064 · Seguridad: micrófono y privacidad de la voz del niño (P0, 3 comprobaciones fuente)

- **Espacios:** Global, Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Bocina «Micrófono no escuchó» sin verificar de oído: no consta que suene una sola vez, natural y sin chasquido en ES/EN mujer/hombre. | Micrófono/repetición no comunica ni estimula lenguaje | Permiso micrófono repetidor sin explicación ni alternativa
- **Solución ya planteada:** Una sola bocina Escuchar/Parar para «Micrófono no escuchó», audio único por idioma/voz, nada suena solo, cancela cualquier audio anterior sin cola ni chasquido. | Todo lo que diga el niño OKAPIZO lo repite cálido; permiso micrófono claro padres | Explicar antes para qué, pedir permiso solo al tocar, alternativa tocar pictograma, no grabar/guardar voz niño
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** AUD-N:AN24; FUN-N:FN15; SEG:S20
#### PM-065 · Contenido: tono de empoderamiento sin lástima (P1, 1 comprobaciones fuente)

- **Espacios:** Global. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Riesgo lenguaje lástima/deficit (pobre, sufre, trastorno como etiqueta persona)
- **Solución ya planteada:** Lenguaje identidad primero según preferencia, empoderamiento, sin lástima ni romanticismo
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** LEG:CL04
#### PM-066 · Verificación: datos correctos y móviles reales (P1, 3 comprobaciones fuente)

- **Espacios:** Global. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Nombre completo visible en pantallas compartidas | Error/Loading puede exponer datos o dejar pantalla vieja | Pruebas navegador no equivalen móvil/oído real
- **Solución ya planteada:** Mostrar solo nombre pila/alias, ocultar en Conecta, pantalla bloqueo sin datos sensibles | Estados error limpios sin datos otro perfil, reintentar/volver, nunca Loading infinito | Matriz Android gama media/alta, iPhone, tablet, Chrome/Safari, TalkBack/VoiceOver, datos/wifi/avión
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** SEG:S34; SEG:S39; ACC:G17
#### PM-067 · Seguridad: barrera visual entre espacios (P0, 1 comprobaciones fuente)

- **Espacios:** Niños. **Responsable:** Chus sube/integra · Cuqui verifica.
- **Problema unificado:** Daño sin protocolo claro; autodaño responde en inglés
- **Solución ya planteada:** Protocolo lectura fácil: adulto de confianza, SOS grande, idioma activo, confirmación adulta
- **Lotes previos:** Lote D SOS/Conecta/Padres/legal; sos-funcional; cinco tareas 01; puntos 11-20.
- **Evidencia:** Versión >v350 + ruta exacta + captura/vídeo (y audio si suena) por espacio/idioma/voz; checklist de fuentes del ítem marcado uno por uno.
- **Cierre:** Mariangel lo ve/oye en móvil real y da el sí; sin su ojo/oído no se cierra. **Copia/vuelta atrás:** Antes del sprint: copia completa de la versión vigente + etiqueta de vuelta atrás; si rompe algo, restaurar esa copia y reintentar solo este ítem.
- **Fuentes:** VIS-N:N17
