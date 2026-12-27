# Okapizo — clips app exactos ES/EN para Chus

52 clips ES + 52 clips EN-US: las 26 frases exactas pasadas por Chus el
2026-12-27 (8 pictogramas, 4 frases, 9 tarjetas, 5 de calma) × voz mujer y
voz hombre. Sin recetas: quedan fuera hasta que Darwin cierre esa lista.

- ES mujer: Mujer B aprobada, velocidad 98. ES hombre: Hombre A aprobado, velocidad 96.
- EN woman/man: sintonía nativa v2 aprobada por Mariangel (woman 94, man 90),
  inglés comercial de EE. UU. «Conecta» se grabó tal cual en la lista EN.
- Nombres: `es-mujer-<slug>.mp3`, `es-hombre-<slug>.mp3`,
  `en-us-woman-<slug>.mp3`, `en-us-man-<slug>.mp3`, en carpetas por idioma/voz.
- Limpieza: highpass 45 Hz + adeclick + compresor suave + loudnorm −18 LUFS,
  fade final corto y silencio de cierre. Mono 44,1 kHz, MP3 192 kbps.
- `manifest.csv` / `manifest.json`: id, idioma, voz, categoría, texto exacto,
  archivo, duración y SHA-256.
