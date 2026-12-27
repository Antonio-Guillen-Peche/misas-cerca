// Generado por publicar.py. No editar.
const CACHE = 'misas-cerca:4fc9e847daa7';
const ARCHIVOS = ["./", "app.js", "borde-ios.js", "cristal.js", "datos.js", "ember.js", "estilo.css", "fuentes.js", "horarios.js", "icono-180.png", "icono-192.png", "icono-512.png", "icono-maskable-512.png", "letra/manrope.woff2", "manifest.webmanifest", "mapa.js", "vendor/leaflet/LICENSE", "vendor/leaflet/leaflet.css", "vendor/leaflet/leaflet.js", "vendor/rrule-2.8.1.min.js", "vendor/rrule-LICENCE.txt", "vendor/tz-lookup-LICENSE.txt", "vendor/tz-lookup.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((r) => new Request(new URL(r, self.registration.scope), { cache: 'reload' }))))));
self.addEventListener('message', (e) => { if (e.data?.type === 'INSTALAR') e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('misas-cerca:') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
