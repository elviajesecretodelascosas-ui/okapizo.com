# Auditoría élite SEGURIDAD Y PRIVACIDAD INFANTIL OKAPIZO

Sin publicar. Sin adivinar PIN. Cuqui resuelve, Chus sube uno por uno con versión >v350 y evidencia; nada cerrado sin ojo/oído Mariangel y decisión Darwin/Mariangel donde aplique.
**Conteo: 48 problemas**

## Reglas fijadas
- Niño nunca llega a Jóvenes/Adultos/Padres/Conecta por capa, enlace o perfil arrastrado.
- Editar perfil, PIN, país SOS, contactos, sensorial y ajustes sensibles solo Padres con PIN.
- Datos menores mínimos, sin publicidad/rastreo, voz niño no guardada, consentimiento desmarcado.
- SOS país preajustado, confirmación, consejo por problema, sin lista países en Niños.
- Conecta solo 18+ recomendado, moderación/bloqueo/denuncia, datos mínimos.

### S01. [P0] PIN Padres — PIN sin flujo crear PIN la primera vez claro
- **Estado:** Verificado v350
- **Solución lista para integrar:** Pantalla Padres: Crear PIN 4-6 dígitos + repetir + aviso no compartir; solo adulto; guardar hash salado nunca texto plano
- **Entregable Chus:** Flujo crear PIN ES/EN
- **Evidencia exigida:** Vídeo móvil crear PIN ficticio versión>v350
- **Supervisión:** Mariangel/Darwin crean PIN ficticio y entran

### S02. [P0] PIN Padres — PIN sin Olvidé mi PIN / recuperación
- **Estado:** Verificado v350
- **Solución lista para integrar:** Recuperación solo adulto: correo oficial verificado o restablecer desde ajuste adulto con espera; nunca pista visible ni PIN por chat
- **Entregable Chus:** Flujo recuperar PIN
- **Evidencia exigida:** Vídeo recuperación sin mostrar PIN real
- **Supervisión:** Mariangel prueba olvidar con PIN ficticio

### S03. [P0] PIN intentos — Sin límite intentos PIN visible; niño podría probar
- **Estado:** A reverificar
- **Solución lista para integrar:** Bloqueo progresivo 5 intentos=espera, aviso adulto, teclado grande, PIN oculto con puntos y opción mostrar solo adulto
- **Entregable Chus:** Anti-fuerza bruta PIN
- **Evidencia exigida:** Vídeo 5 fallos ficticios y bloqueo
- **Supervisión:** Mariangel comprueba espera

### S04. [P0] PIN sesión — Sesión Padres puede quedar abierta al volver a Niños
- **Estado:** A reverificar
- **Solución lista para integrar:** Cerrar Padres al salir/cambiar espacio/5 min inactividad; pedir PIN otra vez; botón Salir de Padres visible
- **Entregable Chus:** Cierre sesión Padres
- **Evidencia exigida:** Vídeo salir y reentrar pide PIN
- **Supervisión:** Mariangel entra Padres sale a Niños y reintenta

### S05. [P0] Edición perfil — Elegir Children expone edición perfil/PIN sin autenticación padres
- **Estado:** Verificado v350
- **Solución lista para integrar:** Editar nombre/edad/avatar/voz/PIN solo tras PIN Padres; en Niños solo usar, nunca editar
- **Entregable Chus:** Candado edición
- **Evidencia exigida:** Vídeo Niños sin editar, Padres con PIN sí
- **Supervisión:** Mariangel intenta editar desde Niños

### S06. [P0] Perfiles edad — Perfil 15 años dentro de Niños, nombre/edad/voz arrastrados
- **Estado:** Verificado v350
- **Solución lista para integrar:** Perfiles independientes por espacio con rango validado Niños2-10 Jóvenes11-17 Adultos18+ Padres adulto; no arrastrar datos
- **Entregable Chus:** Perfiles separados
- **Evidencia exigida:** Capturas perfiles ficticios cada edad
- **Supervisión:** Mariangel crea perfiles ficticios

### S07. [P1] Perfiles edad — Hueco 9-10 y menores de 4 sin espacio claro
- **Estado:** Verificado v350
- **Solución lista para integrar:** Bandas continuas 2-3 temprana 4-8 9-10 puente 11-17 18+ con textos ES/EN
- **Entregable Chus:** Selector edades continuo
- **Evidencia exigida:** Capturas selector ES/EN
- **Supervisión:** Mariangel elige cada banda

### S08. [P0] Barrera espacios — Capas viejas entrepuestas permiten ver Familia/Niños mezclados
- **Estado:** Verificado v350
- **Solución lista para integrar:** Una ruta/capa por espacio, desmontar DOM anterior, guard de ruta por edad antes de renderizar
- **Entregable Chus:** Arquitectura una capa
- **Evidencia exigida:** Vídeo cambiar espacios sin residuo
- **Supervisión:** Mariangel entra/sale cada espacio

### S09. [P0] Barrera espacios — Enlace directo/URL podría abrir Adultos/Padres desde Niños
- **Estado:** A reverificar
- **Solución lista para integrar:** Guard servidor/cliente: space no permitido redirige a selector; Padres siempre PIN; Conecta 18+
- **Entregable Chus:** Guard rutas
- **Evidencia exigida:** Vídeo enlaces directos ficticios
- **Supervisión:** Darwin/Mariangel prueban enlaces

### S10. [P0] Conecta Niños — Conecta debe estar ausente en Niños y no aparecer por capa vieja
- **Estado:** Verificado v350
- **Solución lista para integrar:** Eliminar Conecta de Niños/Jóvenes salvo decisión supervisada; solo Adultos/Familia 18+
- **Entregable Chus:** Conecta 18+
- **Evidencia exigida:** Capturas Niños sin Conecta
- **Supervisión:** Mariangel busca Conecta en Niños

### S11. [P0] Conecta acceso — Conecta abre bienvenida y re-pide datos ya dados
- **Estado:** Verificado v350
- **Solución lista para integrar:** Entrada directa tras verificar 18+/PIN Familia, sin re-pedir datos, sesión segura
- **Entregable Chus:** Conecta directo
- **Evidencia exigida:** Vídeo entrar Conecta adulto
- **Supervisión:** Mariangel/Darwin entran como adultos

### S12. [P0] Conecta moderación — Moderación, bloqueo y denuncia Conecta no verificados
- **Estado:** A reverificar interior
- **Solución lista para integrar:** Botones Bloquear/Denunciar/Salir visibles, normas lectura fácil, moderación humana, sin mensajes privados a menores
- **Entregable Chus:** Moderación Conecta
- **Evidencia exigida:** Capturas normas/bloqueo ficticio
- **Supervisión:** Darwin revisa moderación

### S13. [P0] Conecta datos — Datos pedidos en Conecta pueden ser excesivos
- **Estado:** A reverificar
- **Solución lista para integrar:** Minimizar: alias, edad 18+ sí/no, ciudad amplia opcional; nunca dirección exacta, cole, foto menor, teléfono público
- **Entregable Chus:** Formulario mínimo
- **Evidencia exigida:** Captura formulario ES/EN
- **Supervisión:** Mariangel revisa campos

### S14. [P0] SOS Niños — SOS niño enlaces tel: 10 países sin confirmación ni país preajustado
- **Estado:** Verificado v350
- **Solución lista para integrar:** País preajustado por Padres, un número emergencia local, confirmación grande adulto/persona confianza, sin lista países en Niños
- **Entregable Chus:** SOS Niños seguro
- **Evidencia exigida:** Vídeo SOS sin llamar
- **Supervisión:** Mariangel toca SOS sin llamar

### S15. [P0] SOS general — SOS duplicado, lista repetida, diálogo 911 tardío
- **Estado:** Verificado v350
- **Solución lista para integrar:** Un solo SOS minimalista, consejo por problema primero, llamar solo tras confirmación, número según país configurado
- **Entregable Chus:** SOS único
- **Evidencia exigida:** Vídeo SOS ES/EN
- **Supervisión:** Mariangel prueba cada problema sin llamar

### S16. [P1] SOS confianza — Persona de confianza abre bienvenida en vez de contacto
- **Estado:** Verificado v350
- **Solución lista para integrar:** Persona confianza configurada en Padres con PIN, foto/nombre, llamar/mensaje con confirmación
- **Entregable Chus:** Contacto confianza
- **Evidencia exigida:** Vídeo persona confianza ficticia
- **Supervisión:** Mariangel configura contacto ficticio

### S17. [P0] Mi amigo crisis — Daño/autodaño sin protocolo claro y respuesta en inglés
- **Estado:** Verificado v350
- **Solución lista para integrar:** Protocolo idioma activo lectura fácil: busca adulto confianza, SOS grande, no quedarse solo, sin diagnóstico ni promesas
- **Entregable Chus:** Protocolo crisis ES/EN
- **Evidencia exigida:** Capturas tarjetas daño
- **Supervisión:** Mariangel/Darwin revisan texto

### S18. [P0] Mi amigo Niños — Mi amigo Niños pide escribir y da opciones adultas/crisis
- **Estado:** Verificado v350
- **Solución lista para integrar:** Niños solo repetidor Repite conmigo, sin chat libre ni crisis adulta; si detecta daño deriva a adulto/SOS
- **Entregable Chus:** Repetidor seguro
- **Evidencia exigida:** Vídeo repetidor
- **Supervisión:** Mariangel habla y oye repetición

### S19. [P1] Mi amigo Jóvenes/Adultos — Respuestas genéricas iguales hambre/miedo/ruido/dolor
- **Estado:** Verificado v350
- **Solución lista para integrar:** Respuesta específica breve por idea + pictograma + acción segura + adulto confianza si daño
- **Entregable Chus:** Respuestas específicas
- **Evidencia exigida:** Vídeo 5 ideas
- **Supervisión:** Mariangel prueba hambre miedo ruido dolor baño

### S20. [P0] Micrófono — Permiso micrófono repetidor sin explicación ni alternativa
- **Estado:** A reverificar
- **Solución lista para integrar:** Explicar antes para qué, pedir permiso solo al tocar, alternativa tocar pictograma, no grabar/guardar voz niño
- **Entregable Chus:** Permiso micrófono claro
- **Evidencia exigida:** Vídeo permiso y denegar
- **Supervisión:** Mariangel deniega y sigue usando

### S21. [P0] Voz niño datos — Riesgo guardar/transmitir voz menor sin consentimiento
- **Estado:** A reverificar
- **Solución lista para integrar:** Procesar en dispositivo si posible, no almacenar audio, borrar al salir, aviso Padres claro
- **Entregable Chus:** Privacidad voz
- **Evidencia exigida:** Texto aviso + prueba sin historial
- **Supervisión:** Darwin revisa aviso

### S22. [P0] Consentimiento — Consentimiento premarcado
- **Estado:** Verificado v350
- **Solución lista para integrar:** Casillas desmarcadas, separadas términos/privacidad/micrófono/Conecta, adulto acepta, fecha/versión guardada
- **Entregable Chus:** Consentimiento válido
- **Evidencia exigida:** Captura casillas desmarcadas
- **Supervisión:** Mariangel revisa sin aceptar

### S23. [P0] Legal menores — Legal v344 frente app v350 ES/EN no equivalentes
- **Estado:** Verificado v350
- **Solución lista para integrar:** Legal sincronizado versión app, ES/EN equivalente lectura fácil + Escuchar, responsable y contacto
- **Entregable Chus:** Legal equivalente
- **Evidencia exigida:** Capturas legal ES/EN
- **Supervisión:** Darwin/Mariangel leen/oyen

### S24. [P0] RGPD minimización — Datos menores pueden pedirse de más en perfiles
- **Estado:** A reverificar
- **Solución lista para integrar:** Solo alias/nombre pila, banda edad, avatar, idioma, voz; sin apellidos, dirección, cole, diagnóstico, foto obligatoria
- **Entregable Chus:** Perfil mínimo
- **Evidencia exigida:** Captura crear perfil
- **Supervisión:** Mariangel crea perfil ficticio

### S25. [P0] RGPD derechos — Sin borrar/exportar datos perfil claro para padres
- **Estado:** A reverificar
- **Solución lista para integrar:** En Padres PIN: ver, corregir, exportar y borrar perfil/datos con confirmación adulta
- **Entregable Chus:** Derechos datos
- **Evidencia exigida:** Vídeo borrar perfil ficticio
- **Supervisión:** Mariangel borra ficticio

### S26. [P1] Retención — Sin plazo conservación datos/estrellas/rutinas
- **Estado:** A reverificar
- **Solución lista para integrar:** Conservar solo en dispositivo por defecto, caducidad clara, borrar al eliminar perfil
- **Entregable Chus:** Retención mínima
- **Evidencia exigida:** Texto privacidad
- **Supervisión:** Darwin revisa plazos

### S27. [P0] Enlaces externos — Enlaces externos pueden sacar niño a web sin aviso
- **Estado:** A reverificar
- **Solución lista para integrar:** En Niños sin enlaces externos; Jóvenes/Adultos aviso salir + volver; Padres PIN para tienda/redes
- **Entregable Chus:** Salida segura
- **Evidencia exigida:** Vídeo tocar enlace ficticio
- **Supervisión:** Mariangel prueba salidas

### S28. [P1] Descarga/instalar — Descarga enterrada/confusa puede llevar a app vieja
- **Estado:** Verificado v350
- **Solución lista para integrar:** Un botón instalar/descargar oficial, versión visible, sin APKs/enlaces dudosos
- **Entregable Chus:** Descarga oficial única
- **Evidencia exigida:** Captura versión/descarga
- **Supervisión:** Mariangel comprueba versión

### S29. [P0] Caché vieja — Caché sirve versión anterior con capas/logos viejos
- **Estado:** Verificado v350
- **Solución lista para integrar:** Service worker actualiza, banner nueva versión, limpiar caché, versión visible en ajuste Padres
- **Entregable Chus:** Actualización segura
- **Evidencia exigida:** Vídeo recargar versión nueva
- **Supervisión:** Mariangel recarga y ve versión

### S30. [P1] Offline — Offline puede mostrar Loading infinito o datos mezclados
- **Estado:** A reverificar
- **Solución lista para integrar:** Modo offline claro, pictogramas/juegos guardados, error amable sin perder perfil
- **Entregable Chus:** Offline seguro
- **Evidencia exigida:** Vídeo modo avión
- **Supervisión:** Mariangel prueba sin conexión

### S31. [P0] Ajustes — Ajustes sensibles accesibles sin PIN desde espacio niño
- **Estado:** Verificado v350
- **Solución lista para integrar:** Ajustes perfil/PIN/país SOS/contactos/Conecta solo Padres PIN; idioma/voz seguros por perfil
- **Entregable Chus:** Ajustes con PIN
- **Evidencia exigida:** Vídeo ajustes Niños vs Padres
- **Supervisión:** Mariangel intenta ajustes

### S32. [P1] País SOS — País emergencia no configurado puede llamar número equivocado
- **Estado:** A reverificar
- **Solución lista para integrar:** Padres eligen país, app muestra número local, cambiar solo PIN, aviso no sustituye emergencias
- **Entregable Chus:** País SOS Padres
- **Evidencia exigida:** Captura país ficticio
- **Supervisión:** Mariangel cambia país ficticio

### S33. [P0] Fotos/avatar — Foto real menor como avatar riesgo privacidad
- **Estado:** A reverificar
- **Solución lista para integrar:** Avatares ilustrados borrador por defecto, foto real solo Padres PIN y nunca pública/Conecta
- **Entregable Chus:** Avatar seguro
- **Evidencia exigida:** Capturas avatares
- **Supervisión:** Mariangel elige avatar

### S34. [P1] Nombre visible — Nombre completo visible en pantallas compartidas
- **Estado:** A reverificar
- **Solución lista para integrar:** Mostrar solo nombre pila/alias, ocultar en Conecta, pantalla bloqueo sin datos sensibles
- **Entregable Chus:** Alias seguro
- **Evidencia exigida:** Capturas saludo/Conecta
- **Supervisión:** Darwin revisa visibilidad

### S35. [P0] Sensorial salud — Perfil sensorial promete campos que no tiene / datos salud sensibles
- **Estado:** Verificado v350
- **Solución lista para integrar:** Campos mínimos con consentimiento Padres, sin diagnóstico, uso solo adaptar Calma/rutinas, borrable
- **Entregable Chus:** Sensorial mínimo
- **Evidencia exigida:** Captura sensorial Padres
- **Supervisión:** Mariangel completa ficticio

### S36. [P1] Recetas seguridad — Recetas sin tiempo/alérgenos/supervisión
- **Estado:** Verificado v350
- **Solución lista para integrar:** Cada receta tiempo, alérgenos, supervisión adulta, pasos seguros, Niños sin recetas adultas
- **Entregable Chus:** Recetas seguras
- **Evidencia exigida:** Capturas recetas por edad
- **Supervisión:** Mariangel revisa una por edad

### S37. [P1] Juegos datos — Estrellas/progreso por perfil mezclado entre hermanos
- **Estado:** A reverificar
- **Solución lista para integrar:** Progreso separado por perfil/espacio, sin ranking público ni presión, borrar en Padres
- **Entregable Chus:** Progreso privado
- **Evidencia exigida:** Vídeo dos perfiles ficticios
- **Supervisión:** Mariangel cambia perfil

### S38. [P0] Publicidad/analítica — Riesgo analítica/publicidad en menores no verificado
- **Estado:** A reverificar
- **Solución lista para integrar:** Sin publicidad, sin rastreo menores, analítica solo agregada adulta con consentimiento o ninguna
- **Entregable Chus:** Sin rastreo infantil
- **Evidencia exigida:** Texto privacidad + revisión
- **Supervisión:** Darwin confirma herramientas

### S39. [P1] Errores datos — Error/Loading puede exponer datos o dejar pantalla vieja
- **Estado:** A reverificar
- **Solución lista para integrar:** Estados error limpios sin datos otro perfil, reintentar/volver, nunca Loading infinito
- **Entregable Chus:** Errores seguros
- **Evidencia exigida:** Vídeo error simulado
- **Supervisión:** Mariangel provoca error

### S40. [P0] Idioma seguridad — Seguridad/SOS en idioma equivocado mezcla ES/EN
- **Estado:** Verificado v350
- **Solución lista para integrar:** Todo seguridad en idioma activo, diccionario único, inglés nativo, sin español fondo
- **Entregable Chus:** Seguridad idioma activo
- **Evidencia exigida:** Vídeo SOS ES y EN
- **Supervisión:** Mariangel oye ambos

### S41. [P1] Voz seguridad — Voz Woman/Man contradictoria en instrucciones seguridad
- **Estado:** Verificado v350
- **Solución lista para integrar:** Una voz elegida por perfil mujer/hombre humana, persistente, Escuchar/Parar
- **Entregable Chus:** Voz consistente
- **Evidencia exigida:** Audio SOS mujer/hombre
- **Supervisión:** Mariangel oye y aprueba

### S42. [P0] Acceso Padres repetido — PIN repetido/confuso primera pulsación Padres
- **Estado:** Verificado v350
- **Solución lista para integrar:** Un acceso Padres claro, PIN una vez por sesión, explicación clic, sin doble capa
- **Entregable Chus:** Acceso Padres único
- **Evidencia exigida:** Vídeo entrar Padres
- **Supervisión:** Mariangel entra sin repetir

### S43. [P1] Bloqueo pantalla — Al bloquear/desbloquear móvil queda Padres/Conecta abierto
- **Estado:** A reverificar
- **Solución lista para integrar:** Reautenticar Padres/Conecta tras bloqueo o tiempo, Niños vuelve seguro
- **Entregable Chus:** Reautenticación
- **Evidencia exigida:** Vídeo bloquear/desbloquear
- **Supervisión:** Mariangel prueba

### S44. [P0] Compartir — Compartir puede enviar datos niño/perfil fuera
- **Estado:** A reverificar
- **Solución lista para integrar:** Compartir solo contenido general OKAPIZO, nunca perfil/voz/rutina/sensorial, confirmación adulta
- **Entregable Chus:** Compartir seguro
- **Evidencia exigida:** Vídeo compartir ficticio
- **Supervisión:** Darwin revisa destino

### S45. [P1] Notificaciones — Notificaciones/recordatorios pueden mostrar datos sensibles
- **Estado:** A reverificar
- **Solución lista para integrar:** Texto neutro sin nombre/diagnóstico, opt-in Padres, horario tranquilo
- **Entregable Chus:** Notificaciones neutras
- **Evidencia exigida:** Captura aviso ficticio
- **Supervisión:** Mariangel revisa aviso

### S46. [P0] Conecta edad — Conecta Jóvenes conflicto 18+ vs supervisado
- **Estado:** Decisión Darwin/Mariangel
- **Solución lista para integrar:** Recomendación: solo 18+; Jóvenes sin Conecta social hasta decisión escrita y moderación probada
- **Entregable Chus:** Decisión Conecta edad
- **Evidencia exigida:** Documento decisión firmada
- **Supervisión:** Darwin/Mariangel deciden

### S47. [P1] Ayuda/contacto — Contacto ayuda puede pedir datos sensibles por correo
- **Estado:** A reverificar
- **Solución lista para integrar:** Formulario mínimo adulto, aviso no enviar datos salud/menor, canal oficial único
- **Entregable Chus:** Ayuda segura
- **Evidencia exigida:** Captura contacto
- **Supervisión:** Mariangel revisa campos

### S48. [P0] Interior Padres — Interior Padres/Familia/Conecta no abierto sin adivinar PIN
- **Estado:** A reverificar PIN
- **Solución lista para integrar:** Reverificar con PIN Mariangel en móvil real, checklist interior sin inventar hallazgos
- **Entregable Chus:** Reverificación interior
- **Evidencia exigida:** Vídeo guiado Mariangel
- **Supervisión:** Mariangel abre con su PIN

## Orden de subida
1. Barrera espacios/perfiles/PIN sesión. 2. SOS/Mi amigo crisis/micrófono. 3. Consentimiento/RGPD/datos. 4. Conecta 18+ moderación. 5. Enlaces/descarga/caché/offline. 6. Reverificar interior con PIN Mariangel.