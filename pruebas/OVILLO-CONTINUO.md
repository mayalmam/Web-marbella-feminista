# Ovillo · hebras continuas

Esta prueba abandona la proyección/mezcla de seis fotografías del ovillo: las hebras son geometría y conservan su recorrido desde todos los ángulos.

## Abrir

Descargar `ovillo-hebras-continuas.html` y abrir en el navegador. El archivo incluye todo lo necesario, sin librerías ni peticiones de red. Se mantiene aislado de la portada.

## Implementación

- Cuerpo interior opaco y depresión frontal.
- Una hebra continua forma el enrollado inferior; bandas superiores de hebras geométricas cruzadas.
- Cada hebra tiene tres cabos entrelazados, con cierre de torsión ajustado en los recorridos circulares.
- Fibras finas adicionales y un mapa generado de microfibra aplicado a cada hebra. Ese material no es una fotografía del ovillo completo ni cambia de vista al rotar.
- Sombras geométricas entre hebras mediante mapa de profundidad, luz lateral, relleno suave y material mate.
- Giro, inercia, teclado, reinicio, cancelación, pausa en pestañas ocultas y movimiento reducido.

## Verificación

`node verify_ovillo_continuous.cjs`: sintaxis, normales y coordenadas finitas, fibras, estabilidad tras 10.000 giros, arrastre/cancelación, inercia, teclado, reinicio, pestaña oculta y alternativas sin WebGL y ante pérdida del contexto. Se verifica la ausencia de mezcla de vistas del ovillo.

Render de la malla móvil exacta en dos orientaciones con GLES2/Mesa: shaders enlazados, mapa de sombras completo y sin errores GL. Se corrigió desbordamiento de precisión en coordenadas finas de material, relevante para fragment shaders mediump.

## Límites

El recorrido es coherente, pero el enrollado y el acabado todavía resultan más regulares que el ovillo fotográfico aprobado. No considerar cerrada la fidelidad visual ni el objetivo fotorealista.

Malla móvil: 758.304 vértices de triángulos y unas 12.294 entradas de fibras; aproximadamente 26,5 MiB antes de copias CPU/GPU, más mapa de sombras. Tiene mayor coste que la prueba de fotografías proyectadas. No se ha medido FPS, temperatura, batería ni pico de memoria en móvil real. No afirmar fluidez validada.

No es un material PBR escaneado ni una reproducción exacta de cada hebra del objeto de referencia. El hueco es una depresión geométrica. Mantener el ovillo aprobado en portada hasta revisar acabado y rendimiento.
