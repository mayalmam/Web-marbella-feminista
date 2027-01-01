# Estudio frontal guiado · NO aprobado

Este directorio conserva un estudio editable de forma, no un modelo final ni una alternativa para la portada.

## Referencia exacta

`assets/hilos/hilo-0e22f8e9cec604.webp`, blob `989ad468c0cab55fa032b470acef1c27befcffc0`. Se usa la vista superior izquierda de la imagen que renderiza la web, con recorte de visualización [126,131,560,560]. La imagen original no se modifica; se incorpora en el archivo Blender como referencia empaquetada. No se usa la imagen de ovillo morado saturado de pruebas anteriores.

## Archivos

- `ovillo-frontal-guiado.blend`: escena editable con referencia, volumen de apoyo y curvas frontales. La espalda es un soporte sin fidelidad validada.
- `ovillo-frontal-comparacion.png`: comparación estática del original y del estudio en arcilla neutra.
- `modelar_frontal_referencia.py`: construcción de la escena y render con Blender 4.3.2.
- `extraer_trazado_frontal.py`: análisis de crestas visibles en la imagen mediante Hessiano y adelgazamiento. Requiere numpy, scipy y Pillow; lee la referencia y produce guías, sin editar la fotografía.
- JSON: contorno, trazados principales, guías inferidas y coordenadas de referencia.

## Estado visual y límites

La silueta y los cruces dominantes están referenciados al original. El volumen del hueco y la trama aún no reproducen la identidad de la lana aprobada. Las guías automáticas son fragmentarias y no equivalen a hebras completas ni profundidad medida. No considerar lograda la fidelidad por usar las mismas coordenadas.

No se ha añadido giro ni material final. No se pide aprobar un sustituto: este es un punto de partida editable para continuar el modelado dirigido o entregarlo a una persona especializada en 3D.

## Comprobación

La escena se ha construido y renderizado en Blender; referencia empaquetada y 230 curvas editables. Ambos scripts pasan análisis sintáctico. La comparación se ha inspeccionado y NO supera todavía la validación visual. La portada y main no se modifican.

## Decisión de continuidad

No seguir generando ovillos genéricos, variaciones de espiral ni mezclas de fotografías como sustitutos. Mantener el ovillo original. Antes de trabajar en caras ocultas, materiales o giro, el frontal debe superar la comparación de silueta, hueco, cruces, grosor de lana y organización del enrollado. El acabado de fibras y color se aborda después.
