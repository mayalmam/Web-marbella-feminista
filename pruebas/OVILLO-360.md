# Ovillo lila · segunda prueba

Referencia visual aprobada por la usuaria: lana lila lavanda, textura mate de fibras, hueco central y volumen ligeramente irregular.

## Abrir la nueva prueba

Descargar `ovillo-lila-texturizado.html` y abrirla en un navegador con WebGL. Es autónoma: incluye el material y no necesita red ni bibliotecas externas.

La primera prueba `ovillo-360.html` queda conservada únicamente como prueba de interacción; su acabado geométrico fue rechazado.

## Qué contiene esta versión

- Malla tridimensional ligera con una depresión frontal, no una esfera con tres imágenes intercambiadas.
- Material fotográfico generado a partir de las vistas aprobadas, proyectado desde seis direcciones sobre el volumen.
- Giro libre con dedo/ratón, inercia, flechas, Inicio y controles de detener/restablecer.
- Movimiento reducido, pausa de inercia en pestañas ocultas y alternativa estática sin WebGL.
- 36.864 vértices en móvil (unos 1,27 MiB de malla), resolución limitada a 1,75 DPR. Textura incorporada en WebP.

## Límites de la prueba

Es una aproximación texturizada, no un escaneo ni una reconstrucción exacta de cada hebra. Las vistas laterales y posterior del material son inferidas. Las texturas pueden mostrar uniones, mezclas o estiramientos en algunos ángulos. La iluminación de la imagen queda parcialmente incorporada al material. No dar por resuelto el acabado fotorealista ni integrar esta versión en portada antes de revisar estos puntos con la usuaria.

## Validación realizada

- `node verify_ovillo_textured.cjs`: sintaxis, geometría, normales, estabilidad tras 10.000 giros, arrastre, cancelación, inercia, reinicio, flechas, movimiento reducido, pestaña oculta y alternativa sin WebGL.
- Shaders compilados/enlazados y renderizados con textura y profundidad en GLES2/Mesa; vistas frontal y girada inspeccionadas.
- Pendiente: navegador y móvil reales, suavidad táctil, uniones de la textura, consumo y percepción visual.

No se modifica `main`, la portada, el mapa, las historias ni la publicación pendiente de GitHub Pages.
