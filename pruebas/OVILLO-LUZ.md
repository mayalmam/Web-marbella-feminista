# Ovillo lila · luz y relieve aparente

Variante descargable: `ovillo-lila-relieve.html`. Mantiene el material, la malla, el giro y las vistas de la prueba texturizada. Se conserva la versión previa para comparar.

## Cambios

- Iluminación lateral con relleno suave y cálculo en espacio lineal.
- Estimación de relieve a partir de diferencias de intensidad de la textura. El normal resultante gira con el objeto y responde a una luz fija en la escena.
- Atenuación aproximada de zonas oscuras para reforzar profundidad entre hebras.
- Respuesta mate y suave de fibras; no se añade barniz ni brillo especular de plástico.
- Sombra de apoyo CSS referida al tamaño del lienzo, más cercana al objeto.
- Botón Ver antes / Volver al ajuste para comparar al mismo ángulo. Reiniciar orientación no cambia el modo de comparación.

## Qué no resuelve

No es un material PBR medido ni una reconstrucción de cada hebra. El relieve está inferido de la luminosidad de la fotografía, que también contiene sombras propias. No genera autosombras geométricas entre hebras ni cambia su silueta. La sombra de apoyo es aproximada; las mezclas entre las seis vistas siguen presentes. Evitar presentarlo como un modelo final equivalente al ovillo fotográfico aprobado.

## Verificación

`node verify_ovillo_relief.cjs`: controles, conservación de orientación al comparar, giro, inercia, reinicio, movimiento reducido, cancelación, pestaña oculta y alternativa sin WebGL; estabilidad de geometría/normales. Renderizados en GLES2/Mesa de dos ángulos, con compilación/enlace de shaders correctos y sin errores GL.

Pendiente: rendimiento y percepción del contraste en móvil, artefactos de relieve/mezcla de texturas y aprobación visual antes de integrar.
