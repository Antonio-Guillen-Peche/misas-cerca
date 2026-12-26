// Generado por compilar.mjs.
const PREFIJO = 'misas-framework7-pruebas:';
const CACHE = PREFIJO + '2e24712fa3ba';
const ARCHIVOS = ["./","index.html","app.js","estilo.css","manifest.webmanifest","icono-180.png","icono-192.png","icono-512.png","icono-maskable-512.png","parroquias.json","manrope.woff2"];
const scope = new URL(self.registration.scope);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(r => new Request(new URL(r, scope), {cache:'reload'}))))));
self.addEventListener('message', e => { if (e.data?.type === 'INSTALAR') e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIJO) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(scope.href)) return;
  const pagina = new URL(e.request.url);
  const entrada = e.request.mode === 'navigate' && (pagina.pathname === scope.pathname || pagina.pathname === scope.pathname + 'index.html');
  const recurso = entrada ? new URL('./', scope) : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(recurso, {ignoreSearch:true})).then(r => r || fetch(e.request)));
});
