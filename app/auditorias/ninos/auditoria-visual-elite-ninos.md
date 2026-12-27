# OKAPIZO · Auditoría visual élite — Niños

Sin publicar. Soluciones listas para que Chus suba una corrección por vez. Nada se cierra sin versión nueva >v350, evidencia y ojo/oído de Mariangel en móvil real.

**Fuentes leídas:** plan-productivo-paneo (105 fallas v350, Niños 35), lotes A-D soluciones-105, logo-calma-pictogramas, logos-avatares-pictogramas, botones-tipografia, juegos-estudio-exhaustivo.
**Criterios Mariangel 2026-12-27:** sin imágenes entrepuestas/repetidas, logo okapi único sin logos viejos/residuos/páginas viejas entrepuestas, pictograma=significado y Calma correcta, letras en armonía sin ruido, clic = información completa, misma tipografía Inter, Niños armónico y ameno, repetidor que comunica, Okapi amigo, colores de juegos en armonía, rompecabezas y todos los juegos funcionan, imágenes que ayudan según necesidad, avatares del borrador aceptado niños bonitos.
**Conteo:** 45 problemas Niños (42 verificados v350, 3 a reverificar en versión nueva). No se inventa estado nuevo: lo no confirmado en v350 queda marcado a reverificar.

## Orden de subida para Chus
1. Base sin residuos: N01-N08, N44. 2. Logo/iconos/avatares/tipografía: N05,N06,N13,N14,N25,N26,N45. 3. Comunicación: N15-N23,N43. 4. Juegos: N24,N27-N32. 5. Vida diaria y audiolibro: N33-N38. 6. Seguridad/misión: N17,N39-N42. Una corrección por vez, avisar a Mariangel para verificar enseguida.

### N01. [P0] Entrada/capas — Capas apiladas bienvenida/Familia/Niños se tapan; páginas viejas entrepuestas al entrar
- **Estado:** verificado v350
- **Solución lista para integrar:** Renderizar solo Niños activo; retirar capas ajenas del DOM visible y de navegación; una ruta por espacio
- **Entregable:** Ruta única Niños sin capas ocultas tocables
- **Evidencia exigida:** versión >v350 + ruta exacta + Versión >v350 + vídeo entrada fría y cambio de espacio
- **Supervisión Mariangel (móvil):** Abrir app: nunca aparece otra pantalla encima ni debajo
- **Fuente solución:** Lote A 01-arquitectura

### N02. [P1] Entrada/selector — Entrada directa sin selector visible ni cambiar espacio/idioma
- **Estado:** verificado v350
- **Solución lista para integrar:** Botón visible Cambiar espacio/idioma en inicio Niños; cambio en máx. 2 toques y retorno exacto
- **Entregable:** Selector accesible sin reiniciar ni perder perfil
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura inicio + vídeo cambiar y volver ES/EN
- **Supervisión Mariangel (móvil):** Desde Niños tocar Cambiar y volver
- **Fuente solución:** Lote A

### N03. [P0] Perfil/edad — Perfil de 15 años dentro de Niños; nombre/edad/voz arrastrados entre espacios
- **Estado:** verificado v350
- **Solución lista para integrar:** Filtrar perfiles por rango; independizar nombre, edad, avatar, idioma y voz por espacio; validación al crear/editar
- **Entregable:** Perfiles Niños separados 2-10
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas perfiles ficticios por edad
- **Supervisión Mariangel (móvil):** Crear niño/joven ficticios y entrar a cada uno
- **Fuente solución:** Lote A

### N04. [P1] Edad/alcance — Hueco 9-10 años y menores de 4 sin espacio claro
- **Estado:** verificado v350
- **Solución lista para integrar:** Rangos continuos Niños 2-10 con bandas 2-3 temprana, 4-8 principal, 9-10 puente; Jóvenes 11-17
- **Entregable:** Selector con rangos ES/EN sin huecos
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura selector edades límite 3,4,8,9,10,11
- **Supervisión Mariangel (móvil):** Revisar selector ES/EN y edades límite
- **Fuente solución:** Lote A

### N05. [P0] Logo — Logo okapi duplicado grande+pequeño, tercero en audiolibros/juegos, franja recortada; hasta 5 imágenes de logo
- **Estado:** verificado v350
- **Solución lista para integrar:** Un solo logo v304 emblema+wordmark por pantalla, tamaño fijo, object-fit contain, cabecera crema; eliminar duplicados/ocultos/viejos
- **Entregable:** Cabecera única; cero logos viejos/residuos
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas bienvenida, selector, Niños, juegos, audiolibros contando 1 logo
- **Supervisión Mariangel (móvil):** Recorrer pantallas y contar: exactamente 1 logo completo
- **Fuente solución:** Lote A 02 + logo-calma-pictogramas

### N06. [P2] Botones/tipografía — Botones degradados ruidosos, vacío visual y columna estrecha; letras sin armonía
- **Estado:** verificado v350
- **Solución lista para integrar:** Botones minimalistas crema/azul oscuro/dorado, Inter única, rejilla responsive, un primario por pantalla
- **Entregable:** Guía visual botones/tipografía/rejilla aplicada
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas móvil 360px y escritorio
- **Supervisión Mariangel (móvil):** Revisar botones, vacíos y un solo scroll
- **Fuente solución:** botones-tipografia + Lote A

### N07. [P0] Bienvenida — Bienvenida tardía/repetida y flotantes que tapan botones; versión tapa textos
- **Estado:** verificado v350
- **Solución lista para integrar:** Bienvenida solo primer arranque, modal real sin flotantes sobre formularios, versión discreta
- **Entregable:** Flujo lineal bienvenida→legal→selector
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo apertura limpia y segunda entrada
- **Supervisión Mariangel (móvil):** Abrir limpio y volver: nada tapa ni reaparece tarde
- **Fuente solución:** Lote A/D

### N08. [P1] Orientación/clic — Orientación larga repetida; información completa no aparece limpia al hacer clic
- **Estado:** verificado v350
- **Solución lista para integrar:** Frase visible compacta + explicación desplegable/recogible al clic + Escuchar siempre visible
- **Entregable:** Tarjetas Niños con frase corta y despliegue completo
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo clic en 3 tarjetas ES/EN
- **Supervisión Mariangel (móvil):** Al abrir limpio; al tocar aparece información completa
- **Fuente solución:** orientacion-por-funcion

### N09. [P0] Idioma visual — Inglés con español visible y español con inglés de fondo en Niños
- **Estado:** verificado v350
- **Solución lista para integrar:** Diccionario i18n completo 614 cadenas; QA que busque cadenas ES en EN y viceversa
- **Entregable:** Cero textos fijos sin traducir
- **Evidencia exigida:** versión >v350 + ruta exacta + Reporte QA + capturas ES/EN
- **Supervisión Mariangel (móvil):** Recorrer Niños en ES y en EN sin mezcla
- **Fuente solución:** Lote A 03

### N10. [P2] Texto — Espacios perdidos tipo Goal:to / ChooseInstall; palabras pegadas
- **Estado:** verificado v350
- **Solución lista para integrar:** Corregir plantillas y revisar cada cadena ES/EN letra a letra, Inter y ritmo de lectura fácil
- **Entregable:** Textos corregidos con espacios/puntuación
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas misión, SOS, instalar, términos
- **Supervisión Mariangel (móvil):** Leer textos ES/EN sin frases rotas
- **Fuente solución:** Lote A/botones-tipografia

### N11. [P0] Voz visual — Voz contradictoria Woman marcado / Man en Mi amigo; etiqueta no coincide con sonido
- **Estado:** verificado v350
- **Solución lista para integrar:** Una sola fuente de voz mujer/hombre, etiquetas en idioma activo, persistente por perfil
- **Entregable:** Selector de voz único
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo elegir Mujer/Hombre y probar 3 áreas
- **Supervisión Mariangel (móvil):** Elegir voz y comprobar pantalla=sonido
- **Fuente solución:** Lote A

### N12. [P0] Escuchar/Parar — Escuchar nunca pasa a Parar; riesgo de solapes/cola
- **Estado:** verificado v350
- **Solución lista para integrar:** Escuchar alterna a Parar con estado visible; tocar otro audio detiene anterior sin cola; nada suena solo
- **Entregable:** Control de audio único en altavoces
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo Escuchar→Parar→otro altavoz
- **Supervisión Mariangel (móvil):** Tocar seguido: sin solapes
- **Fuente solución:** Lote A

### N13. [P1] Calma icono — Calma es luna pálida confundible con Noche: imagen no corresponde a calma
- **Estado:** verificado v350
- **Solución lista para integrar:** Logo Calma hoja/ondas verde agua #DCEFEA/#256B66 dorado #D9A441, sin luna; variantes por edad
- **Entregable:** SVG Calma + guía color/uso
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura Calma junto a Noche
- **Supervisión Mariangel (móvil):** Reconocer Calma sin leer, sin confundir con dormir
- **Fuente solución:** logo-calma-pictogramas

### N14. [P1] Pictogramas icono — Icono pictogramas pequeño/genérico igual por edad; no protagonista
- **Estado:** verificado v350
- **Solución lista para integrar:** Logo pictogramas grande bocadillo azul rejilla 2x2 corazón/gota/mano/casa arcos dorados, variante niños atractiva
- **Entregable:** Tarjeta pictogramas protagonista
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura home Niños
- **Supervisión Mariangel (móvil):** Pictogramas se ve principal para no verbales
- **Fuente solución:** logo-calma-pictogramas

### N15. [P1] Mi amigo/repetidor — Mi amigo Niños pide escribir, no repite y da opciones adultas/crisis
- **Estado:** verificado v350
- **Solución lista para integrar:** Solo repetidor 'Repite conmigo / Say it with me' con micrófono; todo lo que diga el niño OKAPIZO lo repite; sin textos largos
- **Entregable:** Flujo repetidor Niños ES/EN
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo decir frase y oír repetición
- **Supervisión Mariangel (móvil):** Decir una frase: comunica y repite
- **Fuente solución:** Lote B

### N16. [P1] Mi amigo respuestas — Respuestas genéricas iguales para hambre/miedo/ruido/dolor
- **Estado:** verificado v350
- **Solución lista para integrar:** Respuesta específica breve por idea con pictograma y botón de acción, 17 ideas exactas
- **Entregable:** Tabla idea→respuesta→acción ES/EN
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas/vídeo 5 ideas
- **Supervisión Mariangel (móvil):** Tocar hambre, miedo, ruido, dolor, baño: paso distinto
- **Fuente solución:** Lote B

### N17. [P0] Seguridad visual — Daño sin protocolo claro; autodaño responde en inglés
- **Estado:** verificado v350
- **Solución lista para integrar:** Protocolo lectura fácil: adulto de confianza, SOS grande, idioma activo, confirmación adulta
- **Entregable:** Textos/flujo seguridad Niños ES/EN
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas sin llamar emergencias
- **Supervisión Mariangel (móvil):** Revisar tarjetas daño en su idioma
- **Fuente solución:** Lote B/D

### N18. [P2] Mi amigo ventana — Diálogo Mi amigo cortado y sin avatar OKAPIZO/Okapi amigo
- **Estado:** verificado v350
- **Solución lista para integrar:** Diálogo dentro del viewport, cabecera fija con Okapi amigo, marcador corto, título/campo/Enviar visibles
- **Entregable:** Ventana completa en móvil
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura móvil estrecho
- **Supervisión Mariangel (móvil):** Abrir Mi amigo: todo visible
- **Fuente solución:** Lote B

### N19. [P1] Pictogramas acceso — Pictogramas escondidos tras Mi voz
- **Estado:** verificado v350
- **Solución lista para integrar:** Pictogramas directo a cuadrícula en un toque; Mi voz pestaña secundaria
- **Entregable:** Acceso directo protagonista
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo toque desde home
- **Supervisión Mariangel (móvil):** Tocar Pictogramas: abre cuadrícula sin intermedia
- **Fuente solución:** Lote B

### N20. [P1] Pictogramas significado — Pictogramas ambiguos Jugar/Terminado/Feliz/Dolor, solo 20, sin categorías/frase/favoritos; faltan Tengo frío/calor
- **Estado:** verificado v350
- **Solución lista para integrar:** Set claro por edad icono=significado, categorías, barra de frase, favoritos, frío/calor, etiqueta visible sin tapar
- **Entregable:** Inventario pictogramas ES/EN significado único
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas buscar agua/dolor/frío/calor y formar frase
- **Supervisión Mariangel (móvil):** Entender sin adivinar y formar frase
- **Fuente solución:** Lote B + cinco-tareas 03

### N21. [P2] Pictogramas navegación — Volver de pictogramas no sale / elimina recuadro
- **Estado:** verificado v350
- **Solución lista para integrar:** Volver regresa siempre a Niños; prueba automática navegación
- **Entregable:** Volver funcional pictogramas y juegos
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo entrar/salir
- **Supervisión Mariangel (móvil):** Entrar y salir sin atrás del navegador
- **Fuente solución:** Lote B/C

### N22. [P0] Calma pantalla — Calma se abre debajo del inicio, inalcanzable; parece que no pasa nada
- **Estado:** verificado v350
- **Solución lista para integrar:** Calma pantalla propia que sustituye inicio, scroll al abrir, Volver claro
- **Entregable:** Ruta Calma independiente Niños
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo tocar Calma
- **Supervisión Mariangel (móvil):** Calma se ve al instante
- **Fuente solución:** Lote B

### N23. [P2] Calma alcance — Calma sin colores elegibles, temporizador ni estado de sonidos
- **Estado:** verificado v350
- **Solución lista para integrar:** Colores blanco/rosa/marrón/verde agua, respiración animada, temporizador, volumen seguro, sonidos con estado
- **Entregable:** Flujo Calma colores/sonidos ES/EN
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo elegir color/sonido y parar
- **Supervisión Mariangel (móvil):** Elegir, ver temporizador y parar sin ruido ansioso
- **Fuente solución:** calma-colores + Lote B

### N24. [P0] Juegos lista — Juegos Niños sale vacío en ES/EN
- **Estado:** verificado v350
- **Solución lista para integrar:** Corregir render/datos space=nino; cargar 4 juegos Niños; si no hay, mensaje claro nunca blanco
- **Entregable:** Lista juegos Niños con tarjetas
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas ES/EN juegos
- **Supervisión Mariangel (móvil):** Abrir Juegos Niños: se ven juegos
- **Fuente solución:** Lote C

### N25. [P2] Iconos — Iconos mezclados emoji/línea; Food con diana; imagen no ayuda a la necesidad
- **Estado:** verificado v350
- **Solución lista para integrar:** Sistema único iconos literales mismo trazo/tamaño/color; cada icono = significado
- **Entregable:** Guía iconos y reemplazos
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas inicios/rutinas/recetas
- **Supervisión Mariangel (móvil):** Ningún icono ambiguo ni estilos mezclados
- **Fuente solución:** Lote A 02

### N26. [P2] Avatares — Avatares diminutos/solapados; Mamá/Papá juveniles y etiquetas tapadas
- **Estado:** verificado v350
- **Solución lista para integrar:** Avatares borrador aceptado niños bonitos amenos, grandes, misma paleta/trazo/caja; etiqueta fuera del círculo
- **Entregable:** Set avatares y reglas 360px
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura selector y Mamá/Papá móvil estrecho
- **Supervisión Mariangel (móvil):** Sin solapes; edad se reconoce bonito
- **Fuente solución:** logos-avatares-pictogramas

### N27. [P1] Juegos explicación — Beneficio genérico idéntico; no se sabe para qué están los juegos
- **Estado:** verificado v350
- **Solución lista para integrar:** Por juego: qué harás, función, objetivo, qué ganas; frase visible + explicación desplegable = Escuchar ES/EN
- **Entregable:** Textos exactos 4 juegos Niños
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas/vídeo explicación antes de jugar
- **Supervisión Mariangel (móvil):** Entender cada juego antes de Jugar
- **Fuente solución:** juegos-estudio-exhaustivo

### N28. [P1] Juegos repetidos — Juegos repetidos / misma mecánica con otro nombre; energía repetida en catálogo
- **Estado:** verificado v350
- **Solución lista para integrar:** Diferenciar mecánica/objetivo en pantalla o sustituir duplicado; Niños: rompecabezas, sopa, sumas ábaco, lógica distintos
- **Entregable:** Matriz repetidos con decisión
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas tarjetas 4 juegos
- **Supervisión Mariangel (móvil):** Ningún juego repite mecánica y objetivo
- **Fuente solución:** juegos-estudio + Lote C

### N29. [P2] Juegos estrellas — Estrellas Completed antes de jugar y suman por navegar/escuchar; toasts solapados
- **Estado:** verificado v350
- **Solución lista para integrar:** Estrellas solo al completar; contador único; aviso no bloqueante sin solape
- **Entregable:** Sistema estrellas por perfil
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo abrir/escuchar/jugar/completar
- **Supervisión Mariangel (móvil):** Sin estrellas por abrir; sí al completar
- **Fuente solución:** Lote C

### N30. [P1] Juegos interacción — Tocar pieza/opción no da respuesta/solución/qué sigue; avatar roto; imágenes rotas
- **Estado:** verificado v350
- **Solución lista para integrar:** OKAPIZO interactúa cada toque: valora, da solución, dice qué sigue, celebra con voz; reparar avatar/imágenes
- **Entregable:** Tabla toque→respuesta ES/EN + assets corregidos
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo tocar opción en cada juego Niños
- **Supervisión Mariangel (móvil):** Ningún toque queda en nada
- **Fuente solución:** juegos-estudio + Lote C

### N31. [P2] Juegos niveles/mates — Niveles 1-5 sin explicar; sumas/restas solo números sin ábaco/deditos
- **Estado:** verificado v350
- **Solución lista para integrar:** Niveles fácil→reto etiquetados; sumas/restas kinestésicas ábaco o deditos contando tocando
- **Entregable:** Reglas nivel + prototipo ábaco integrado
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo Sumas nivel 1 y subir
- **Supervisión Mariangel (móvil):** Contar tocando y entender nivel
- **Fuente solución:** paquete-ninos + Lote C

### N32. [P1] Rompecabezas — Rompecabezas debe ser okapi real bonito reconocible y todo funcional; colores armoniosos
- **Estado:** a reverificar en versión nueva
- **Solución lista para integrar:** Piezas grandes, imagen okapi real, colores crema/azul/dorado sin ruido, pista, celebración, Escuchar/Parar
- **Entregable:** Rompecabezas Niños funcional completo
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo completar nivel 1 ES/EN
- **Supervisión Mariangel (móvil):** Completar sin atasco y reconocer okapi
- **Fuente solución:** juegos-estudio

### N33. [P1] Rutinas — Rutinas prometen pasos y dan una frase; 'school or work' en Niños mezcla adulta
- **Estado:** verificado v350
- **Solución lista para integrar:** Pasos numerados con pictograma, marcar hecho, progreso; rutinas casa/escuela por banda edad
- **Entregable:** Rutinas completas ES/EN Niños
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo Mañana/Escuela marcar pasos
- **Supervisión Mariangel (móvil):** Rutina guiada paso a paso sin mezcla adulta
- **Fuente solución:** Lote C

### N34. [P2] Sensorial — Sensorial promete texturas/compartir y solo hay interruptores
- **Estado:** verificado v350
- **Solución lista para integrar:** Campos qué calma, texturas, sonidos, guardar/compartir, audio de práctica programada
- **Entregable:** Perfil sensorial completo ES/EN
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo completar/guardar/escuchar
- **Supervisión Mariangel (móvil):** Lo prometido existe y se escucha
- **Fuente solución:** Lote C

### N35. [P0] Audiolibro Niños — Audiolibro Niños único ~24 min, Loading atascado 0:07/0:00 y reproductor español dentro de inglés
- **Estado:** verificado v350
- **Solución lista para integrar:** Corregir fuente/precarga, estado cargando/reproduciendo/pausa/error/reintentar; reproductor en idioma activo
- **Entregable:** Reproductor Niños funcional ES mujer/hombre
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo escuchar/pausar/adelantar/cambiar voz
- **Supervisión Mariangel (móvil):** Suena, pausa y reanuda sin Loading eterno
- **Fuente solución:** Lote D

### N36. [P1] Audiolibro tarjeta — Tarjeta audiolibro sin edad/categoría/voz/botón; duración inconsistente; portada-logo repetida
- **Estado:** verificado v350
- **Solución lista para integrar:** Tarjeta edad 4-8, duración única, idioma, voz, portada real, botón Escuchar visible; un solo logo cabecera
- **Entregable:** Catálogo Niños coherente
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura tarjeta vs reproductor
- **Supervisión Mariangel (móvil):** Datos coinciden y se sabe para quién es
- **Fuente solución:** Lote D/audiolibros-edad

### N37. [P0] Audiolibro EN — Inglés no subido pero abre reproductor español
- **Estado:** verificado v350
- **Solución lista para integrar:** En EN 'English coming soon' sin reproductor ES hasta audio nativo mujer/hombre
- **Entregable:** Estado EN honesto por título
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura audiolibros EN
- **Supervisión Mariangel (móvil):** Ningún español disfrazado de inglés
- **Fuente solución:** Lote D

### N38. [P2] Audiolibro alcance — Audiolibro largo sin capítulos, marcador continuar, velocidad ni temporizador
- **Estado:** verificado v350
- **Solución lista para integrar:** Capítulos cortos visuales, continuar donde ibas, velocidad, temporizador sueño; sin capítulos hablados
- **Entregable:** Reproductor con reanudación
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo salir y continuar punto exacto
- **Supervisión Mariangel (móvil):** Retoma sin empezar de cero
- **Fuente solución:** Lote D

### N39. [P0] SOS Niños — SOS duplicado, lista emergencias dos veces, lista adulta en Niños y números tocables sin confirmación ni país preajustado
- **Estado:** verificado v350
- **Solución lista para integrar:** Un SOS niño simple: 112 España primero en ES, adulto de confianza, pictogramas; confirmación antes de llamar; lista completa solo Padres/Adultos
- **Entregable:** SOS único por edad
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas SOS ES/EN sin llamar
- **Supervisión Mariangel (móvil):** Ayuda simple y segura, ningún toque llama por accidente
- **Fuente solución:** sos-funcional + Lote D

### N40. [P0] SOS confianza — Persona de confianza abre bienvenida
- **Estado:** verificado v350
- **Solución lista para integrar:** Enlazar a tarjeta contacto configurada por padres dentro de Niños
- **Entregable:** Pantalla persona de confianza
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo tocar Persona de confianza
- **Supervisión Mariangel (móvil):** Abre la persona, nunca bienvenida
- **Fuente solución:** Lote D

### N41. [P1] SOS consejo — SOS genérico sin consejo según problema
- **Estado:** verificado v350
- **Solución lista para integrar:** SOS pregunta qué pasa (ruido/miedo/dolor/perdido) y aconseja paso a paso con calma y pictogramas escuchable
- **Entregable:** Árbol consejo SOS ES/EN Niños
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas 4 problemas
- **Supervisión Mariangel (móvil):** Cada problema consejo concreto
- **Fuente solución:** sos-funcional

### N42. [P2] Misión/okapi — Misión larga sin lectura fácil y sin explicar por qué un okapi
- **Estado:** verificado v350
- **Solución lista para integrar:** Lectura fácil con pictogramas, Escuchar/Parar y bloque: okapi animal real único/diferente, ser diferente no es ser menos
- **Entregable:** Texto misión fácil ES/EN + bloque okapi
- **Evidencia exigida:** versión >v350 + ruta exacta + Captura/vídeo misión Niños
- **Supervisión Mariangel (móvil):** Entender misión y por qué okapi
- **Fuente solución:** Lote D

### N43. [P1] Alcance no lector — Niño no lector / no verbal depende de texto largo; pictogramas no protagonistas
- **Estado:** verificado v350
- **Solución lista para integrar:** Home Niños visual primero: pictogramas, repetidor, Calma, juegos con imagen+etiqueta corta+Escuchar; texto completo al clic
- **Entregable:** Home Niños armónico ameno sin ruido
- **Evidencia exigida:** versión >v350 + ruta exacta + Vídeo recorrido sin leer
- **Supervisión Mariangel (móvil):** Llegar a comunicar/calma/jugar tocando imágenes
- **Fuente solución:** Lote A/B

### N44. [P1] Residuos visuales — Residuos de logos viejos, imágenes repetidas y páginas anteriores entrepuestas
- **Estado:** a reverificar en versión nueva
- **Solución lista para integrar:** Inventario y purga assets viejos; contar logos/imágenes por pantalla; caché versionada sin servir v337/v350 mezclada
- **Entregable:** Paquete limpio sin residuos
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas antes/después + lista assets eliminados
- **Supervisión Mariangel (móvil):** Página limpia al entrar, sin residuos
- **Fuente solución:** logos-avatares-pictogramas

### N45. [P1] Contraste/tamaño — Etiquetas tapadas/pequeñas y contraste no garantizado a 360px
- **Estado:** a reverificar en versión nueva
- **Solución lista para integrar:** Inter, tamaños por edad, contraste AA ≥4.5:1, objetivos táctiles grandes, etiqueta fuera de imagen
- **Entregable:** Checklist visual 360px aplicado
- **Evidencia exigida:** versión >v350 + ruta exacta + Capturas 360px ES/EN
- **Supervisión Mariangel (móvil):** Leer sin esfuerzo y tocar sin error
- **Fuente solución:** botones-tipografia

## Criterio global de cierre Niños
Exactamente un logo por pantalla, cero capas/residuos viejos, pictograma=significado, Calma reconocible sin leer, repetidor comunica, todos los juegos funcionan con respuesta a cada toque, Inter única sin ruido visual, y Mariangel lo confirma de ojo/oído en móvil real.

Sin publicar.