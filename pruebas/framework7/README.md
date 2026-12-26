# Misas Cerca · Prueba Framework7

Prueba instalable de Framework7 React con los temas iOS y Material Design. Conserva la marca, el arranque y el menú inferior de Misas Cerca. Reutiliza el motor de búsqueda de la app. Cada instalación de prueba tiene sus propios ajustes, búsquedas, parroquias guardadas y horarios personales.

## Compilar

Desde `pruebas/framework7/`, ejecuta `npm ci` y `npm run build`. GitHub Pages sirve los archivos compilados de este directorio. En local, sirve el repositorio por HTTP y abre `/pruebas/framework7/`.

El service worker de la app habitual puede servir la portada anterior al abrir por primera vez una ruta de `pruebas/`. Abre la prueba en una ventana privada si ves la portada habitual. Una vez registrado el service worker propio, la prueba tiene prioridad dentro de su ruta.
