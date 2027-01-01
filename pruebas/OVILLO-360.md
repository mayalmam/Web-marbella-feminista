# Ovillo 360 · prueba aislada

Prueba original de giro continuo para Marbella Diversa, preparada el 01/01/2027. No sustituye la portada ni modifica el mapa.

## Abrir

Descargar `ovillo-360.html` y abrirlo en un navegador con WebGL. Es autónomo: no requiere dependencias, red ni imágenes externas. En Android puede ser necesario abrir el archivo desde un navegador, no desde un visor de documentos.

## Implementado

- Geometría tridimensional de las hebras y profundidad real.
- Rotación libre en ambos ejes mediante dedo, ratón y flechas. Inicio recupera la vista inicial.
- Inercia breve, botón para detener y adaptación a movimiento reducido.
- Renderizado solo durante interacción/inercia; pausa al ocultar la pestaña.
- Mensajes de alternativa sin WebGL y ante pérdida del contexto.
- Tamaño de render limitado para móvil.

## Comprobaciones

`node verify_ovillo.cjs`: geometría finita, normales unitarias, estabilidad tras 10.000 giros, arrastre/cancelación, inercia, teclado, reinicio, pestaña oculta, movimiento reducido y alternativa sin WebGL.

Shaders compilados y enlazados en GLES2 con Mesa; render de dos ángulos sin errores de GL. Esta comprobación no sustituye pruebas de navegador y rendimiento en un móvil real.

## Pendiente antes de integrar

- Validación visual: el material es una aproximación procedural y aún no iguala las fibras fotográficas del ovillo aprobado.
- Comprobar fluidez, batería y temperatura en Android e iPhone; la malla móvil ocupa aproximadamente 19 MiB antes de la copia en GPU.
- Verificar táctil y lectura de controles con tecnologías de apoyo.
- Acordar cómo se muestran las fotografías al girar, conservando el retorno al título y la entrada aprobada.
- Integrar solo después de aprobar la prueba; mantener el render actual como alternativa si resulta necesario.
