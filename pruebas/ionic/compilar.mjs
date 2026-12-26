import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { basename } from 'node:path';

const raiz = new URL('./', import.meta.url);
const original = new URL('../../', raiz);
const ruta = nombre => new URL(nombre, raiz);
const recursos = ['icono-180.png', 'icono-192.png', 'icono-512.png', 'icono-maskable-512.png', 'parroquias.json'];
const salida = await build({
  absWorkingDir: raiz.pathname,
  entryPoints: ['pantalla.jsx'],
  outfile: 'app.js',
  bundle: true,
  write: false,
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  target: ['safari16', 'chrome89'],
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'dataurl' },
  legalComments: 'inline',
});
for (const archivo of salida.outputFiles) {
  const nombre = basename(archivo.path) === 'app.css' ? 'estilo.css' : basename(archivo.path);
  await writeFile(ruta(nombre), archivo.contents);
}
await Promise.all(recursos.map(nombre => copyFile(new URL(nombre, original), ruta(nombre))));
const licencias = [];
for (const nombre of ['@ionic/core', '@ionic/react', '@stencil/core', 'ionicons', 'react', 'react-dom', 'scheduler']) {
  const carpeta = ruta(`node_modules/${nombre}/`);
  for (const fichero of ['LICENSE', 'LICENSE.md', 'LICENSE.txt']) {
    try {
      licencias.push(`${nombre}\n\n${await readFile(new URL(fichero, carpeta), 'utf8')}`);
      break;
    } catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
}
licencias.push('rrule\n\n' + await readFile(new URL('vendor/rrule-LICENCE.txt', original), 'utf8'));
await writeFile(ruta('licencias.txt'), licencias.join('\n\n'));

const archivos = ['./', 'index.html', 'app.js', 'estilo.css', 'manifest.webmanifest', ...recursos];
const hash = createHash('sha256');
for (const nombre of archivos.filter(a => a !== './')) hash.update(nombre).update(await readFile(ruta(nombre)));
const version = hash.digest('hex').slice(0, 12);
await writeFile(ruta('sw.js'), `// Generado por compilar.mjs.
const PREFIJO = 'misas-ionic-pruebas:';
const CACHE = PREFIJO + '${version}';
const ARCHIVOS = ${JSON.stringify(archivos)};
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
`);
console.log(`Misas Cerca Ionic compilada. Caché ${version}.`);
