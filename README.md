# Misas cerca

App que busca iglesias católicas por geolocalización o dentro de la localidad elegida. Cuando encuentra horarios, muestra su procedencia y la próxima misa disponible.

- `parroquias.json` recoge horarios publicados por parroquias, arciprestazgos y diócesis. `fu` y `u` identifican la fuente y `c` es la fecha de consulta. Si falta un horario, la ficha indica la dirección o el teléfono cuando constan.
- `datos.js` comprueba la identificación católica, aplica los límites de la localidad y unifica las fichas del mapa y de los directorios. Los horarios parroquiales o diocesanos tienen prioridad.
- `ember.js` consulta el directorio de Ember por GPS y calcula sus misas con la hora local del templo, sus adiciones y cancelaciones. La aplicación enlaza a su ficha de origen en Ember.
- `index.html`, `app.js`, `estilo.css`, `cristal.js`: la app.

En `parroquias.json`, los días van de 1 (lunes) a 6 (sábado), 0 es domingo, `f` es festivo y `v` es víspera de festivo. `inv` es invierno, `ver` verano y `todo` todo el año. `tv` indica las fechas de verano. Una lista vacía indica que la fuente vincula el cambio de temporada con el cambio de hora. Si la fuente da dos temporadas sin indicar las fechas, la ficha muestra ambos horarios y la portada usa las horas que coinciden. En la tabla, un día que falta figura como «No consta».

## Publicar un cambio

1. Ejecuta `node pruebas/datos.mjs`.
2. Sube `VERSION` en `app.js`.
3. Ejecuta `python3 publicar.py`.
4. Sube los archivos a `main`.

Ubicaciones de © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Horarios de [Ember](https://ember.dpgu.me/app/) y de las fuentes parroquiales enlazadas en cada ficha. Edición de Antonio Guillén Peche.
