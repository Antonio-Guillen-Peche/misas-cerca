# Misas Cerca

Busca iglesias católicas por GPS, nombre y localidad. La pestaña «Mapa» muestra los resultados sobre OpenStreetMap. Los nombres aparecen encima de los pines, los botones «+» y «−» controlan el zoom y al tocar un pin se abre la ficha de la iglesia.

«Cerca» se basa en la ubicación del dispositivo. «Buscar» muestra las iglesias de la localidad elegida y permite abrir su mapa. La portada distingue la iglesia más cercana del próximo horario disponible.

## Fuentes y horarios

- OpenStreetMap aporta lugares y etiquetas de servicio. Ember aporta horarios estructurados cuando dispone de ellos.
- La tarea [Leer horarios de la diócesis](.github/workflows/fuentes-oficiales.yml) consulta el directorio público de Toledo. La app solo acepta esa lectura durante tres días. Un fallo de extracción conserva la lectura anterior hasta su caducidad.
- Cuando un proveedor da la web del templo, la app intenta leer su horario público de WordPress. La lectura requiere acceso entre dominios y un formato reconocible. Las webs enlazadas desde el directorio diocesano tienen su procedencia registrada. Se limitan las consultas y se memorizan durante unos minutos.
- El directorio diocesano se vincula a templos descubiertos durante la búsqueda mediante nombre y localidad. La posición proviene de la búsqueda. El horario guarda su enlace, fecha de consulta y fecha publicada cuando consta.
- `horarios.js` resuelve cada fecha en el huso del templo. Compara horarios aplicables, vigencia publicada y excepciones explícitas. Las fuentes conservan sus propios horarios. Si dos horarios plausibles chocan, la ficha explica la discrepancia. Las copias del mismo origen se agrupan. Un horario incompleto o antiguo se señala como orientativo.

## Pruebas y publicación

1. Ejecuta `node --test pruebas/datos.mjs`.
2. Para obtener una lectura de Toledo ejecuta `python3 herramientas/actualizar-fuentes.py` con `lxml` instalado.
3. Sube la versión y ejecuta `python3 publicar.py`. El comando genera la portada, los archivos que esta identifica por su huella y `sw.js`.
4. Publica esos archivos juntos en `main`. El archivo de lectura automática se sirve actualizado desde GitHub y queda fuera de la caché fija de instalación.

Ubicaciones y mapa de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Horarios de [Ember](https://ember.dpgu.me/app/) y de las fuentes parroquiales y diocesanas consultadas. Edición de Antonio Guillén Peche. Consulta [licencias.txt](licencias.txt) para las bibliotecas.
