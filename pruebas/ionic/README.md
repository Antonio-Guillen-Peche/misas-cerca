# Misas Cerca · Prueba Ionic

PWA de prueba en `pruebas/ionic/`, con Ionic React y React. El tema se adapta al dispositivo. Usa el motor de búsqueda de Misas Cerca, los horarios parroquiales, Ember y OpenStreetMap. Las búsquedas, los ajustes, las parroquias guardadas y los horarios personales de esta prueba se almacenan por separado.

## Compilar

Desde este directorio, ejecuta `npm ci` y `npm run build`. El proceso crea `app.js`, `estilo.css`, los recursos locales y el service worker. GitHub Pages sirve estos archivos directamente.

Para probar en local, sirve el repositorio por HTTP y abre `/pruebas/ionic/`. Las pruebas del motor de horarios se ejecutan con `node ../datos.mjs` desde este directorio.
