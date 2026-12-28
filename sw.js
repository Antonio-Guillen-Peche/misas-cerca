// Generado por publicar.py. No editar.
const PREFIJO = 'misas-cerca:';
const CACHE = PREFIJO + 'd73459cec9021987';
const ARCHIVOS = {"./": "sha256-oNSZaoBayMtZqj84YRHJ7A5ubgLNb0QZi88HcGbp4OQ=", "estilo.2e15574428becd3e.css": "sha256-LhVXRCi+zT54Gq6JKSf8g3UKp1lLkQNICarYdUiUoII=", "app.77d7d9fc8bad4f08.js": "sha256-d9fZ/IutTwioAdA973ZfLY+I3PbyBap0EgEOmHzDVbs=", "leaflet.c29776f19afa9183.css": "sha256-wpd28Zr6kYNkNj0cwphsF3y6v2VBVRT8+Lbp9V+kqaE=", "leaflet.db49d009c841f5ca.js": "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=", "manifest.webmanifest": "sha256-kevC+7U7h65t1Ra7xDfFB/KOWehj+VWlxTt1R00Bbrg=", "letra/manrope.woff2": "sha256-jC3vAkwb8xqs82JK48TXASabTsPcdlwEgwg58NNrLZ4=", "icono-180.png": "sha256-LPC6LbgPMaikATYa496eUO3feF6I+Wip68Y+wGAWZdA=", "icono-192.png": "sha256-L4kiXsCjRxi1FWCqTgdzYWzoZN1YFQS/kyWzKPa0DwI=", "icono-512.png": "sha256-yU9hqjxrkav8Y5Gwzx8/ehUq+V/j+ZjxXkfiCH/riOM=", "icono-maskable-512.png": "sha256-8BwWamsqgt4qfWa9W+3A2wt1jJtVASECIGJ48m4xnm4="};
const BASE = self.registration.scope;
const PORTADA = new URL('./', BASE).href;
const RUTA_PORTADA = new URL(PORTADA).pathname;

self.addEventListener('install', (evento) => {
  const recursos = Object.entries(ARCHIVOS).map(([nombre, integrity]) =>
    new Request(new URL(nombre, BASE), {cache: 'reload', integrity}));
  // La versión solo queda instalable si la portada y todos sus recursos coinciden.
  evento.waitUntil(caches.open(CACHE).then(cache => cache.addAll(recursos)));
});

self.addEventListener('message', (evento) => {
  if (evento.data?.type === 'INSTALAR') evento.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil((async () => {
    const anteriores = (await caches.keys()).filter(n => n.startsWith(PREFIJO) && n !== CACHE);
    // Una pestaña abierta aún puede pedir el mapa de la versión anterior.
    let anterior;
    for (const n of anteriores.slice().reverse()) {
      if (await caches.match(PORTADA, {cacheName: n})) { anterior = n; break; }
    }
    await Promise.all(anteriores.filter(n => n !== anterior).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (evento) => {
  const solicitud = evento.request;
  if (solicitud.method !== 'GET' || !solicitud.url.startsWith(BASE)) return;
  const { pathname } = new URL(solicitud.url);
  const inicio = solicitud.mode === 'navigate' && (pathname === RUTA_PORTADA || pathname === RUTA_PORTADA + 'index.html');
  const archivo = solicitud.url.slice(BASE.length);
  if (inicio || Object.hasOwn(ARCHIVOS, archivo)) {
    evento.respondWith(caches.match(inicio ? PORTADA : solicitud, {cacheName: CACHE}).then(r => r || fetch(solicitud)));
  } else if (/^(app|estilo|leaflet)\.[a-f0-9]{16}\.(js|css)$/.test(archivo)) {
    evento.respondWith(caches.match(solicitud).then(r => r || fetch(solicitud)));
  }
});
