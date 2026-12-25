# Misas cerca

App que busca las iglesias de alrededor y dice la próxima misa a la que da tiempo a llegar. Si no hay horario publicado, da la dirección y el teléfono. Lleva el diseño Esencial, en verde mar.

- `parroquias.json`: parroquias comprobadas, con su fuente (`fu`, `u`) y la fecha de consulta (`c`). `of: 1` es fuente oficial.
- `datos.js`: calendario, horarios y mezcla con OpenStreetMap. Pruebas: `node pruebas/datos.mjs`.
- `index.html`, `app.js`, `estilo.css`, `cristal.js`: la app.

En `parroquias.json`, los días van de 1 (lunes) a 6 (sábado) y 0 es domingo y festivos. `inv` es invierno, `ver` verano, `todo` todo el año y `tv` las fechas de verano. Un día que falta significa que la fuente no lo dice.

## Publicar un cambio

1. Sube `VERSION` en `app.js`.
2. Ejecuta `python3 publicar.py`.
3. Sube los archivos a `main`.

Iglesias: © colaboradores de OpenStreetMap (ODbL). Edición: Antonio Guillén Peche.
