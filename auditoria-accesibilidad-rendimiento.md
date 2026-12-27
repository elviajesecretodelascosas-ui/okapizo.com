# OKAPIZO · Auditoría élite accesibilidad y rendimiento

**74 problemas** principio a fin, sin publicar. Cuqui resuelve; Chus solo sube una corrección por vez con versión >v350 y evidencia. Nada cerrado sin ojo/oído de Mariangel en móvil real.

## Reglas fijas
- Lector pantalla ES/EN, foco visible, orden DOM=visual, aria-live solo importante.
- Táctil ≥48px (Niños 56-64px), contraste AA, texto 200% sin solapes, 320-430px.
- No lector/no verbal: imagen+etiqueta corta+Escuchar/Parar, pictogramas protagonistas.
- Motricidad tocar-tocar, reducción movimiento/ruido, nada autoplay.
- Loading con timeout/error/reintentar; caché versionada sin residuos; offline/descarga visible.
- Voz 64kbps de-click, SVG/WebP, lazy load; LCP<2.5s, INP<200ms, CLS<0.1 en 4G gama media.

## Orden subida Chus
1. G10/G11/G15 carga/caché/errores. 2. G01-G09 accesibilidad base. 3. Niños. 4. Jóvenes/Adultos. 5. Familia/Padres. 6. G12-G17 offline/peso/rendimiento/móviles. Una por vez, avisar Mariangel.

## Global

### G01. [P0] Lector pantalla — Etiquetas/roles/foco no verificados; iconos y tarjetas pueden leerse como imagen/botón sin nombre
- **Estado:** a reverificar
- **Solución lista:** HTML semántico, aria-label ES/EN en cada control, alt significativo o vacío decorativo, roles correctos, orden DOM=visual, foco visible dorado/azul 3px
- **Entregable:** Inventario etiquetas TalkBack/VoiceOver por pantalla
- **Evidencia:** Vídeo TalkBack Android + VoiceOver iOS ES/EN versión>v350
- **Supervisión Mariangel:** Activar lector y recorrer inicio, pictogramas, juego, SOS

### G02. [P0] Foco teclado — Foco puede perderse tras capas viejas/modales bienvenida/PIN
- **Estado:** a reverificar
- **Solución lista:** Una capa por ruta, trampa foco solo modal real, retorno foco al cerrar, skip link, nunca foco en ocultos
- **Entregable:** Reglas foco modales/rutas
- **Evidencia:** Vídeo teclado/switch recorrer y cerrar modal
- **Supervisión Mariangel:** Abrir/cerrar bienvenida y PIN sin perder sitio

### G03. [P0] Tamaño táctil — Objetivos pequeños/etiquetas tapadas a 360px
- **Estado:** verificado v350
- **Solución lista:** Mínimo 48x48px, Niños 56-64px, separación 8px, etiqueta fuera imagen, zona toque mayor que icono
- **Entregable:** Sistema botones 48/56/64
- **Evidencia:** Capturas medidas 360px ES/EN letra grande
- **Supervisión Mariangel:** Tocar cada botón sin pulsar vecino

### G04. [P1] Contraste — Dorado sobre crema y luna pálida bajo contraste
- **Estado:** verificado v350
- **Solución lista:** Texto AA ≥4.5:1, grande/icono ≥3:1, dorado solo acento/borde, azul oscuro texto, estados no solo color
- **Entregable:** Paleta AA tokens
- **Evidencia:** Tabla ratios + capturas
- **Supervisión Mariangel:** Leer al sol/interior sin esfuerzo

### G05. [P1] Texto grande — Letra sistema grande puede solapar tarjetas/Mamá-Papá/Mi amigo
- **Estado:** a reverificar
- **Solución lista:** Layout fluido rem, sin alturas fijas, wrap, prueba 100/130/200%, Inter única
- **Entregable:** Checklist texto grande
- **Evidencia:** Capturas 360px 200% ES/EN
- **Supervisión Mariangel:** Poner letra grande y recorrer

### G06. [P0] No lector/no verbal — Dependencia texto largo; pictogramas no protagonistas en v350
- **Estado:** verificado v350
- **Solución lista:** Visual primero imagen+etiqueta corta+Escuchar, pictogramas 1 toque, frase/favoritos, clic detalle
- **Entregable:** Home visual por edad
- **Evidencia:** Vídeo sin leer hasta comunicar/calma/SOS
- **Supervisión Mariangel:** Llegar tocando imágenes

### G07. [P1] Motricidad — Arrastrar rompecabezas/toques precisos sin alternativa
- **Estado:** a reverificar
- **Solución lista:** Alternativa tocar-tocar, imán amplio, deshacer, sin doble toque/arrastre obligatorio, tiempo ilimitado
- **Entregable:** Modo toque juegos
- **Evidencia:** Vídeo completar con toques simples
- **Supervisión Mariangel:** Completar rompecabezas sin arrastrar

### G08. [P1] Movimiento/ruido — Animaciones/toasts solapados/estrellas pueden saturar
- **Estado:** verificado v350
- **Solución lista:** prefers-reduced-motion, ajuste Calma visual, sin parpadeo/autoplay, un toast, volumen y silencio
- **Entregable:** Ajuste movimiento/sonido
- **Evidencia:** Vídeo reducido + toasts
- **Supervisión Mariangel:** Activar reducción y jugar

### G09. [P0] 360px — Columna estrecha, vacío, tarjetas recortadas, diálogo cortado
- **Estado:** verificado v350
- **Solución lista:** Responsive 320-430px, una columna, safe-area, cabecera/pie fijos sin tapar, un scroll
- **Entregable:** Plantilla 360px
- **Evidencia:** Capturas 320/360/430 ES/EN
- **Supervisión Mariangel:** Móvil estrecho recorrer todo

### G10. [P0] Loading infinito — Audiolibros Loading 0:00, juegos vacío/avatar roto
- **Estado:** verificado v350
- **Solución lista:** Estados cargando con progreso/timeout 10s/error/reintentar, skeleton, nunca spinner eterno
- **Entregable:** Estados carga/error globales
- **Evidencia:** Vídeo red lenta y fallo simulado
- **Supervisión Mariangel:** Abrir audiolibro/juego con datos lentos

### G11. [P0] Caché versiones — Caché sirvió v337/v350 mezclada, residuos/logos viejos
- **Estado:** verificado v350
- **Solución lista:** Service worker versionado, purga assets viejos, aviso actualización, versión visible discreta, no mezclar HTML/JS
- **Entregable:** Política caché/actualización
- **Evidencia:** Vídeo actualizar sin borrar perfil
- **Supervisión Mariangel:** Entrar tras actualización: una versión limpia

### G12. [P1] Offline/descarga — Descarga enterrada, offline no garantizado
- **Estado:** verificado v350
- **Solución lista:** Descargar por espacio/audiolibro visible, tamaño, progreso, borrar, pictogramas/Calma offline
- **Entregable:** Centro descargas
- **Evidencia:** Vídeo modo avión tras descargar
- **Supervisión Mariangel:** Descargar y usar sin internet

### G13. [P1] Peso audios — Audios largos/repetidos/chasquidos, formato no optimizado
- **Estado:** verificado/a reverificar
- **Solución lista:** MP3/AAC voz 64kbps mono normalizado de-click fade, deduplicar bocinas, precarga solo necesaria
- **Entregable:** Inventario peso audios
- **Evidencia:** Lista MB antes/después + muestras
- **Supervisión Mariangel:** Escuchar sin cortes ni espera

### G14. [P1] Peso imágenes — Logos repetidos/imágenes rotas/grandes
- **Estado:** verificado v350
- **Solución lista:** SVG iconos, WebP/AVIF portadas responsive, lazy load, placeholder, purga viejos
- **Entregable:** Inventario imágenes optimizadas
- **Evidencia:** Peso página + capturas
- **Supervisión Mariangel:** Abrir con datos lentos sin rotos

### G15. [P0] Errores recuperación — Volver falla, capas debajo, enlaces a bienvenida
- **Estado:** verificado v350
- **Solución lista:** Ruta única, Volver historial real, error amable ES/EN con Reintentar/Inicio, conservar perfil/partida
- **Entregable:** Mapa rutas/errores
- **Evidencia:** Vídeo error y recuperación
- **Supervisión Mariangel:** Provocar volver/error y recuperar

### G16. [P1] Rendimiento — Inicio pesado por capas DOM ocultas y precargas
- **Estado:** a reverificar
- **Solución lista:** Desmontar capas no activas, code-split por espacio, LCP<2.5s 4G, INP<200ms, CLS<0.1
- **Entregable:** Presupuesto rendimiento
- **Evidencia:** Lighthouse/WebPageTest móvil
- **Supervisión Mariangel:** Abrir en móvil gama media

### G17. [P1] Móviles reales — Pruebas navegador no equivalen móvil/oído real
- **Estado:** verificado proceso
- **Solución lista:** Matriz Android gama media/alta, iPhone, tablet, Chrome/Safari, TalkBack/VoiceOver, datos/wifi/avión
- **Entregable:** Matriz dispositivos
- **Evidencia:** Vídeos por dispositivo
- **Supervisión Mariangel:** Mariangel verifica su móvil primero

### G18. [P1] Idioma accesible — Mezcla ES/EN, palabras pegadas, lang no garantizado
- **Estado:** verificado v350
- **Solución lista:** lang dinámico es/en-GB, diccionario único, lector pronuncia idioma correcto, sin mezcla
- **Entregable:** Diccionario + lang
- **Evidencia:** Vídeo lector ES/EN
- **Supervisión Mariangel:** Cambiar idioma y escuchar lector

## Niños

### N01. [P0] Lector pantalla — Etiquetas/foco/orden sin verificar en repetidor Repite conmigo, pictogramas 70, Calma, 4 juegos, audiolibro trampa ruido, rutinas, SOS simple
- **Estado:** a reverificar
- **Solución lista:** Etiqueta ES/EN acción+resultado, encabezados jerárquicos, foco visible, anuncios aria-live solo importantes
- **Entregable:** Mapa lector Niños
- **Evidencia:** TalkBack/VoiceOver recorrido completo versión>v350
- **Supervisión Mariangel:** Recorrer con lector sin ver pantalla

### N02. [P0] Táctil 48px — Botones/tarjetas pequeños o etiqueta tapada en Niños
- **Estado:** verificado v350
- **Solución lista:** 48px mínimo (Niños 56-64), separación 8px, etiqueta fuera, feedback toque
- **Entregable:** Botones Niños
- **Evidencia:** Captura 360px medidas versión>v350
- **Supervisión Mariangel:** Tocar rápido sin errores

### N03. [P1] Contraste/texto — Contraste y letra grande no garantizados Niños
- **Estado:** verificado/a reverificar
- **Solución lista:** AA 4.5:1, Inter, fluido 200%, dorado no texto pequeño
- **Entregable:** Tokens Niños
- **Evidencia:** Capturas letra grande versión>v350
- **Supervisión Mariangel:** Leer con letra grande

### N04. [P0] No lector — Flujo depende de leer en repetidor Repite conmigo, pictogramas 70, Calma, 4 juegos, audiolibro trampa ruido, rutinas, SOS simple
- **Estado:** verificado v350
- **Solución lista:** Imagen+etiqueta corta+Escuchar/Parar, pictograma protagonista, detalle al clic
- **Entregable:** Flujo visual Niños
- **Evidencia:** Vídeo sin leer versión>v350
- **Supervisión Mariangel:** Completar tocando imágenes

### N05. [P1] Motricidad — Gestos precisos/arrastre/tiempo en Niños
- **Estado:** a reverificar
- **Solución lista:** Tocar-tocar, deshacer, sin temporizador punitivo, objetivos amplios
- **Entregable:** Alternativas motrices
- **Evidencia:** Vídeo completar simple versión>v350
- **Supervisión Mariangel:** Completar sin arrastrar

### N06. [P1] Movimiento/ruido — Animación/sonido/toast saturan Niños
- **Estado:** verificado v350
- **Solución lista:** Reducción movimiento, silencio, un aviso, Calma colores, nada autoplay
- **Entregable:** Ajustes sensoriales Niños
- **Evidencia:** Vídeo reducido versión>v350
- **Supervisión Mariangel:** Jugar en modo tranquilo

### N07. [P0] 360px — Recortes/solapes/diálogo cortado Niños
- **Estado:** verificado v350
- **Solución lista:** Responsive 320-430, safe-area, un scroll, pie fijo no tapa
- **Entregable:** Plantilla Niños
- **Evidencia:** Capturas 320/360/430 versión>v350
- **Supervisión Mariangel:** Recorrer móvil estrecho

### N08. [P0] Loading — Loading/0:00/vacío sin salida en repetidor Repite conmigo, pictogramas 70, Calma, 4 juegos, audiolibro trampa ruido, rutinas, SOS simple
- **Estado:** verificado v350
- **Solución lista:** Timeout, progreso, error/reintentar, conservar estado
- **Entregable:** Estados carga Niños
- **Evidencia:** Vídeo red lenta/fallo versión>v350
- **Supervisión Mariangel:** Abrir con datos lentos

### N09. [P0] Caché — Versión vieja/residuos mezclados Niños
- **Estado:** verificado v350
- **Solución lista:** Caché versionada, purga, actualización limpia sin perder perfil
- **Entregable:** Actualización Niños
- **Evidencia:** Vídeo antes/después versión versión>v350
- **Supervisión Mariangel:** Entrar tras actualizar

### N10. [P1] Offline — Sin offline/descarga clara repetidor Repite conmigo, pictogramas 70, Calma, 4 juegos, audiolibro trampa ruido, rutinas, SOS simple
- **Estado:** a reverificar
- **Solución lista:** Descarga visible tamaño/progreso, uso avión, borrar
- **Entregable:** Descargas Niños
- **Evidencia:** Vídeo modo avión versión>v350
- **Supervisión Mariangel:** Usar descargado sin internet

### N11. [P1] Peso audio/imagen — Audios/imágenes pesados, repetidos o rotos Niños
- **Estado:** verificado v350
- **Solución lista:** Voz 64kbps de-click, SVG/WebP, lazy, deduplicar, placeholder
- **Entregable:** Assets optimizados Niños
- **Evidencia:** Peso antes/después versión>v350
- **Supervisión Mariangel:** Abrir datos lentos

### N12. [P0] Error recuperación — Volver/enlace lleva a bienvenida o capa vieja Niños
- **Estado:** verificado v350
- **Solución lista:** Ruta única, Volver real, error amable reintentar/inicio, conservar partida
- **Entregable:** Rutas Niños
- **Evidencia:** Vídeo error/recuperar versión>v350
- **Supervisión Mariangel:** Volver desde cada área

### N13. [P1] Rendimiento — Inicio/áreas lentas por capas/precarga Niños
- **Estado:** a reverificar
- **Solución lista:** Desmontar inactivo, precarga selectiva, LCP/INP/CLS presupuesto
- **Entregable:** Rendimiento Niños
- **Evidencia:** Lighthouse móvil versión>v350
- **Supervisión Mariangel:** Abrir gama media 4G

### N14. [P1] Móvil real — Sin evidencia móvil real/oído Niños
- **Estado:** verificado proceso
- **Solución lista:** Prueba Android/iPhone/tablet, lector, datos/avión, ojo/oído Mariangel
- **Entregable:** Matriz Niños
- **Evidencia:** Vídeos dispositivos versión>v350
- **Supervisión Mariangel:** Mariangel verifica primero

## Jóvenes

### J01. [P0] Lector pantalla — Etiquetas/foco/orden sin verificar en Mi amigo texto, pictogramas, Calma, juegos autonomía, recetas snacks, libro 2/Ciudad, SOS, Conecta supervisado/18+ decisión
- **Estado:** a reverificar
- **Solución lista:** Etiqueta ES/EN acción+resultado, encabezados jerárquicos, foco visible, anuncios aria-live solo importantes
- **Entregable:** Mapa lector Jóvenes
- **Evidencia:** TalkBack/VoiceOver recorrido completo versión>v350
- **Supervisión Mariangel:** Recorrer con lector sin ver pantalla

### J02. [P0] Táctil 48px — Botones/tarjetas pequeños o etiqueta tapada en Jóvenes
- **Estado:** verificado v350
- **Solución lista:** 48px mínimo (Niños 56-64), separación 8px, etiqueta fuera, feedback toque
- **Entregable:** Botones Jóvenes
- **Evidencia:** Captura 360px medidas versión>v350
- **Supervisión Mariangel:** Tocar rápido sin errores

### J03. [P1] Contraste/texto — Contraste y letra grande no garantizados Jóvenes
- **Estado:** verificado/a reverificar
- **Solución lista:** AA 4.5:1, Inter, fluido 200%, dorado no texto pequeño
- **Entregable:** Tokens Jóvenes
- **Evidencia:** Capturas letra grande versión>v350
- **Supervisión Mariangel:** Leer con letra grande

### J04. [P0] No lector — Flujo depende de leer en Mi amigo texto, pictogramas, Calma, juegos autonomía, recetas snacks, libro 2/Ciudad, SOS, Conecta supervisado/18+ decisión
- **Estado:** verificado v350
- **Solución lista:** Imagen+etiqueta corta+Escuchar/Parar, pictograma protagonista, detalle al clic
- **Entregable:** Flujo visual Jóvenes
- **Evidencia:** Vídeo sin leer versión>v350
- **Supervisión Mariangel:** Completar tocando imágenes

### J05. [P1] Motricidad — Gestos precisos/arrastre/tiempo en Jóvenes
- **Estado:** a reverificar
- **Solución lista:** Tocar-tocar, deshacer, sin temporizador punitivo, objetivos amplios
- **Entregable:** Alternativas motrices
- **Evidencia:** Vídeo completar simple versión>v350
- **Supervisión Mariangel:** Completar sin arrastrar

### J06. [P1] Movimiento/ruido — Animación/sonido/toast saturan Jóvenes
- **Estado:** verificado v350
- **Solución lista:** Reducción movimiento, silencio, un aviso, Calma colores, nada autoplay
- **Entregable:** Ajustes sensoriales Jóvenes
- **Evidencia:** Vídeo reducido versión>v350
- **Supervisión Mariangel:** Jugar en modo tranquilo

### J07. [P0] 360px — Recortes/solapes/diálogo cortado Jóvenes
- **Estado:** verificado v350
- **Solución lista:** Responsive 320-430, safe-area, un scroll, pie fijo no tapa
- **Entregable:** Plantilla Jóvenes
- **Evidencia:** Capturas 320/360/430 versión>v350
- **Supervisión Mariangel:** Recorrer móvil estrecho

### J08. [P0] Loading — Loading/0:00/vacío sin salida en Mi amigo texto, pictogramas, Calma, juegos autonomía, recetas snacks, libro 2/Ciudad, SOS, Conecta supervisado/18+ decisión
- **Estado:** verificado v350
- **Solución lista:** Timeout, progreso, error/reintentar, conservar estado
- **Entregable:** Estados carga Jóvenes
- **Evidencia:** Vídeo red lenta/fallo versión>v350
- **Supervisión Mariangel:** Abrir con datos lentos

### J09. [P0] Caché — Versión vieja/residuos mezclados Jóvenes
- **Estado:** verificado v350
- **Solución lista:** Caché versionada, purga, actualización limpia sin perder perfil
- **Entregable:** Actualización Jóvenes
- **Evidencia:** Vídeo antes/después versión versión>v350
- **Supervisión Mariangel:** Entrar tras actualizar

### J10. [P1] Offline — Sin offline/descarga clara Mi amigo texto, pictogramas, Calma, juegos autonomía, recetas snacks, libro 2/Ciudad, SOS, Conecta supervisado/18+ decisión
- **Estado:** a reverificar
- **Solución lista:** Descarga visible tamaño/progreso, uso avión, borrar
- **Entregable:** Descargas Jóvenes
- **Evidencia:** Vídeo modo avión versión>v350
- **Supervisión Mariangel:** Usar descargado sin internet

### J11. [P1] Peso audio/imagen — Audios/imágenes pesados, repetidos o rotos Jóvenes
- **Estado:** verificado v350
- **Solución lista:** Voz 64kbps de-click, SVG/WebP, lazy, deduplicar, placeholder
- **Entregable:** Assets optimizados Jóvenes
- **Evidencia:** Peso antes/después versión>v350
- **Supervisión Mariangel:** Abrir datos lentos

### J12. [P0] Error recuperación — Volver/enlace lleva a bienvenida o capa vieja Jóvenes
- **Estado:** verificado v350
- **Solución lista:** Ruta única, Volver real, error amable reintentar/inicio, conservar partida
- **Entregable:** Rutas Jóvenes
- **Evidencia:** Vídeo error/recuperar versión>v350
- **Supervisión Mariangel:** Volver desde cada área

### J13. [P1] Rendimiento — Inicio/áreas lentas por capas/precarga Jóvenes
- **Estado:** a reverificar
- **Solución lista:** Desmontar inactivo, precarga selectiva, LCP/INP/CLS presupuesto
- **Entregable:** Rendimiento Jóvenes
- **Evidencia:** Lighthouse móvil versión>v350
- **Supervisión Mariangel:** Abrir gama media 4G

### J14. [P1] Móvil real — Sin evidencia móvil real/oído Jóvenes
- **Estado:** verificado proceso
- **Solución lista:** Prueba Android/iPhone/tablet, lector, datos/avión, ojo/oído Mariangel
- **Entregable:** Matriz Jóvenes
- **Evidencia:** Vídeos dispositivos versión>v350
- **Supervisión Mariangel:** Mariangel verifica primero

## Adultos

### A01. [P0] Lector pantalla — Etiquetas/foco/orden sin verificar en Mi amigo, pictogramas voz, Calma, Jardín/Ciudad, recetas completas, libro 3, SOS, Conecta 18+
- **Estado:** a reverificar
- **Solución lista:** Etiqueta ES/EN acción+resultado, encabezados jerárquicos, foco visible, anuncios aria-live solo importantes
- **Entregable:** Mapa lector Adultos
- **Evidencia:** TalkBack/VoiceOver recorrido completo versión>v350
- **Supervisión Mariangel:** Recorrer con lector sin ver pantalla

### A02. [P0] Táctil 48px — Botones/tarjetas pequeños o etiqueta tapada en Adultos
- **Estado:** verificado v350
- **Solución lista:** 48px mínimo (Niños 56-64), separación 8px, etiqueta fuera, feedback toque
- **Entregable:** Botones Adultos
- **Evidencia:** Captura 360px medidas versión>v350
- **Supervisión Mariangel:** Tocar rápido sin errores

### A03. [P1] Contraste/texto — Contraste y letra grande no garantizados Adultos
- **Estado:** verificado/a reverificar
- **Solución lista:** AA 4.5:1, Inter, fluido 200%, dorado no texto pequeño
- **Entregable:** Tokens Adultos
- **Evidencia:** Capturas letra grande versión>v350
- **Supervisión Mariangel:** Leer con letra grande

### A04. [P0] No lector — Flujo depende de leer en Mi amigo, pictogramas voz, Calma, Jardín/Ciudad, recetas completas, libro 3, SOS, Conecta 18+
- **Estado:** verificado v350
- **Solución lista:** Imagen+etiqueta corta+Escuchar/Parar, pictograma protagonista, detalle al clic
- **Entregable:** Flujo visual Adultos
- **Evidencia:** Vídeo sin leer versión>v350
- **Supervisión Mariangel:** Completar tocando imágenes

### A05. [P1] Motricidad — Gestos precisos/arrastre/tiempo en Adultos
- **Estado:** a reverificar
- **Solución lista:** Tocar-tocar, deshacer, sin temporizador punitivo, objetivos amplios
- **Entregable:** Alternativas motrices
- **Evidencia:** Vídeo completar simple versión>v350
- **Supervisión Mariangel:** Completar sin arrastrar

### A06. [P1] Movimiento/ruido — Animación/sonido/toast saturan Adultos
- **Estado:** verificado v350
- **Solución lista:** Reducción movimiento, silencio, un aviso, Calma colores, nada autoplay
- **Entregable:** Ajustes sensoriales Adultos
- **Evidencia:** Vídeo reducido versión>v350
- **Supervisión Mariangel:** Jugar en modo tranquilo

### A07. [P0] 360px — Recortes/solapes/diálogo cortado Adultos
- **Estado:** verificado v350
- **Solución lista:** Responsive 320-430, safe-area, un scroll, pie fijo no tapa
- **Entregable:** Plantilla Adultos
- **Evidencia:** Capturas 320/360/430 versión>v350
- **Supervisión Mariangel:** Recorrer móvil estrecho

### A08. [P0] Loading — Loading/0:00/vacío sin salida en Mi amigo, pictogramas voz, Calma, Jardín/Ciudad, recetas completas, libro 3, SOS, Conecta 18+
- **Estado:** verificado v350
- **Solución lista:** Timeout, progreso, error/reintentar, conservar estado
- **Entregable:** Estados carga Adultos
- **Evidencia:** Vídeo red lenta/fallo versión>v350
- **Supervisión Mariangel:** Abrir con datos lentos

### A09. [P0] Caché — Versión vieja/residuos mezclados Adultos
- **Estado:** verificado v350
- **Solución lista:** Caché versionada, purga, actualización limpia sin perder perfil
- **Entregable:** Actualización Adultos
- **Evidencia:** Vídeo antes/después versión versión>v350
- **Supervisión Mariangel:** Entrar tras actualizar

### A10. [P1] Offline — Sin offline/descarga clara Mi amigo, pictogramas voz, Calma, Jardín/Ciudad, recetas completas, libro 3, SOS, Conecta 18+
- **Estado:** a reverificar
- **Solución lista:** Descarga visible tamaño/progreso, uso avión, borrar
- **Entregable:** Descargas Adultos
- **Evidencia:** Vídeo modo avión versión>v350
- **Supervisión Mariangel:** Usar descargado sin internet

### A11. [P1] Peso audio/imagen — Audios/imágenes pesados, repetidos o rotos Adultos
- **Estado:** verificado v350
- **Solución lista:** Voz 64kbps de-click, SVG/WebP, lazy, deduplicar, placeholder
- **Entregable:** Assets optimizados Adultos
- **Evidencia:** Peso antes/después versión>v350
- **Supervisión Mariangel:** Abrir datos lentos

### A12. [P0] Error recuperación — Volver/enlace lleva a bienvenida o capa vieja Adultos
- **Estado:** verificado v350
- **Solución lista:** Ruta única, Volver real, error amable reintentar/inicio, conservar partida
- **Entregable:** Rutas Adultos
- **Evidencia:** Vídeo error/recuperar versión>v350
- **Supervisión Mariangel:** Volver desde cada área

### A13. [P1] Rendimiento — Inicio/áreas lentas por capas/precarga Adultos
- **Estado:** a reverificar
- **Solución lista:** Desmontar inactivo, precarga selectiva, LCP/INP/CLS presupuesto
- **Entregable:** Rendimiento Adultos
- **Evidencia:** Lighthouse móvil versión>v350
- **Supervisión Mariangel:** Abrir gama media 4G

### A14. [P1] Móvil real — Sin evidencia móvil real/oído Adultos
- **Estado:** verificado proceso
- **Solución lista:** Prueba Android/iPhone/tablet, lector, datos/avión, ojo/oído Mariangel
- **Entregable:** Matriz Adultos
- **Evidencia:** Vídeos dispositivos versión>v350
- **Supervisión Mariangel:** Mariangel verifica primero

## Familia/Padres

### F01. [P0] Lector pantalla — Etiquetas/foco/orden sin verificar en Mi familia pictogramas, Mi amigo Padres, juegos Padres, recetas, audiolibros 5/6/4, PIN, legal, Conecta
- **Estado:** a reverificar
- **Solución lista:** Etiqueta ES/EN acción+resultado, encabezados jerárquicos, foco visible, anuncios aria-live solo importantes
- **Entregable:** Mapa lector Familia/Padres
- **Evidencia:** TalkBack/VoiceOver recorrido completo versión>v350
- **Supervisión Mariangel:** Recorrer con lector sin ver pantalla

### F02. [P0] Táctil 48px — Botones/tarjetas pequeños o etiqueta tapada en Familia/Padres
- **Estado:** verificado v350
- **Solución lista:** 48px mínimo (Niños 56-64), separación 8px, etiqueta fuera, feedback toque
- **Entregable:** Botones Familia/Padres
- **Evidencia:** Captura 360px medidas versión>v350
- **Supervisión Mariangel:** Tocar rápido sin errores

### F03. [P1] Contraste/texto — Contraste y letra grande no garantizados Familia/Padres
- **Estado:** verificado/a reverificar
- **Solución lista:** AA 4.5:1, Inter, fluido 200%, dorado no texto pequeño
- **Entregable:** Tokens Familia/Padres
- **Evidencia:** Capturas letra grande versión>v350
- **Supervisión Mariangel:** Leer con letra grande

### F04. [P0] No lector — Flujo depende de leer en Mi familia pictogramas, Mi amigo Padres, juegos Padres, recetas, audiolibros 5/6/4, PIN, legal, Conecta
- **Estado:** verificado v350
- **Solución lista:** Imagen+etiqueta corta+Escuchar/Parar, pictograma protagonista, detalle al clic
- **Entregable:** Flujo visual Familia/Padres
- **Evidencia:** Vídeo sin leer versión>v350
- **Supervisión Mariangel:** Completar tocando imágenes

### F05. [P1] Motricidad — Gestos precisos/arrastre/tiempo en Familia/Padres
- **Estado:** a reverificar
- **Solución lista:** Tocar-tocar, deshacer, sin temporizador punitivo, objetivos amplios
- **Entregable:** Alternativas motrices
- **Evidencia:** Vídeo completar simple versión>v350
- **Supervisión Mariangel:** Completar sin arrastrar

### F06. [P1] Movimiento/ruido — Animación/sonido/toast saturan Familia/Padres
- **Estado:** verificado v350
- **Solución lista:** Reducción movimiento, silencio, un aviso, Calma colores, nada autoplay
- **Entregable:** Ajustes sensoriales Familia/Padres
- **Evidencia:** Vídeo reducido versión>v350
- **Supervisión Mariangel:** Jugar en modo tranquilo

### F07. [P0] 360px — Recortes/solapes/diálogo cortado Familia/Padres
- **Estado:** verificado v350
- **Solución lista:** Responsive 320-430, safe-area, un scroll, pie fijo no tapa
- **Entregable:** Plantilla Familia/Padres
- **Evidencia:** Capturas 320/360/430 versión>v350
- **Supervisión Mariangel:** Recorrer móvil estrecho

### F08. [P0] Loading — Loading/0:00/vacío sin salida en Mi familia pictogramas, Mi amigo Padres, juegos Padres, recetas, audiolibros 5/6/4, PIN, legal, Conecta
- **Estado:** verificado v350
- **Solución lista:** Timeout, progreso, error/reintentar, conservar estado
- **Entregable:** Estados carga Familia/Padres
- **Evidencia:** Vídeo red lenta/fallo versión>v350
- **Supervisión Mariangel:** Abrir con datos lentos

### F09. [P0] Caché — Versión vieja/residuos mezclados Familia/Padres
- **Estado:** verificado v350
- **Solución lista:** Caché versionada, purga, actualización limpia sin perder perfil
- **Entregable:** Actualización Familia/Padres
- **Evidencia:** Vídeo antes/después versión versión>v350
- **Supervisión Mariangel:** Entrar tras actualizar

### F10. [P1] Offline — Sin offline/descarga clara Mi familia pictogramas, Mi amigo Padres, juegos Padres, recetas, audiolibros 5/6/4, PIN, legal, Conecta
- **Estado:** a reverificar
- **Solución lista:** Descarga visible tamaño/progreso, uso avión, borrar
- **Entregable:** Descargas Familia/Padres
- **Evidencia:** Vídeo modo avión versión>v350
- **Supervisión Mariangel:** Usar descargado sin internet

### F11. [P1] Peso audio/imagen — Audios/imágenes pesados, repetidos o rotos Familia/Padres
- **Estado:** verificado v350
- **Solución lista:** Voz 64kbps de-click, SVG/WebP, lazy, deduplicar, placeholder
- **Entregable:** Assets optimizados Familia/Padres
- **Evidencia:** Peso antes/después versión>v350
- **Supervisión Mariangel:** Abrir datos lentos

### F12. [P0] Error recuperación — Volver/enlace lleva a bienvenida o capa vieja Familia/Padres
- **Estado:** verificado v350
- **Solución lista:** Ruta única, Volver real, error amable reintentar/inicio, conservar partida
- **Entregable:** Rutas Familia/Padres
- **Evidencia:** Vídeo error/recuperar versión>v350
- **Supervisión Mariangel:** Volver desde cada área

### F13. [P1] Rendimiento — Inicio/áreas lentas por capas/precarga Familia/Padres
- **Estado:** a reverificar
- **Solución lista:** Desmontar inactivo, precarga selectiva, LCP/INP/CLS presupuesto
- **Entregable:** Rendimiento Familia/Padres
- **Evidencia:** Lighthouse móvil versión>v350
- **Supervisión Mariangel:** Abrir gama media 4G

### F14. [P1] Móvil real — Sin evidencia móvil real/oído Familia/Padres
- **Estado:** verificado proceso
- **Solución lista:** Prueba Android/iPhone/tablet, lector, datos/avión, ojo/oído Mariangel
- **Entregable:** Matriz Familia/Padres
- **Evidencia:** Vídeos dispositivos versión>v350
- **Supervisión Mariangel:** Mariangel verifica primero

## Cierre
Accesible con lector, sin leer, con letra grande, a 360px, en modo avión descargado, sin Loading eterno ni caché vieja, y Mariangel lo confirma en móvil real.