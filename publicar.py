#!/usr/bin/env python3
"""Genera la portada, los recursos de la versión y el service worker."""
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
import json
import re

RAIZ = Path(__file__).parent
CODIGO = (
    'vendor/rrule-2.8.1.min.js', 'vendor/tz-lookup.js', 'ember.js', 'datos.js',
    'horarios.js', 'fuentes.js', 'mapa.js', 'cristal.js', 'app.js',
)
FIJOS = (
    'actualizaciones.js', 'manifest.webmanifest', 'letra/manrope.woff2',
    'icono-180.png', 'icono-192.png',
    'icono-512.png', 'icono-maskable-512.png',
)


def integridad(datos):
    return 'sha256-' + b64encode(sha256(datos).digest()).decode('ascii')


def publica_archivo(prefijo, extension, datos):
    nombre = f'{prefijo}.{sha256(datos).hexdigest()[:16]}.{extension}'
    (RAIZ / nombre).write_bytes(datos)
    return nombre, integridad(datos)


def genera():
    estilos = (RAIZ / 'estilo.css').read_bytes() + b'\n' + (RAIZ / 'buscador-comun.css').read_bytes()
    estilo = publica_archivo('estilo', 'css', estilos)
    codigo = b'\n;\n'.join((RAIZ / nombre).read_bytes() for nombre in CODIGO)
    codigo += b'\n;(() => {\n' + (RAIZ / 'buscador-comun.js').read_bytes() + b'\n})();\n'
    codigo += b'\n;(() => {\n' + (RAIZ / 'borde-ios.js').read_bytes() + b'\n})();\n'
    entrada = publica_archivo('app', 'js', codigo)
    css_leaflet = (RAIZ / 'vendor/leaflet/leaflet.css').read_bytes().replace(b'url(images/', b'url(vendor/leaflet/images/')
    mapa_css = publica_archivo('leaflet', 'css', css_leaflet)
    mapa_js = publica_archivo('leaflet', 'js', (RAIZ / 'vendor/leaflet/leaflet.js').read_bytes())

    ruta = RAIZ / 'index.html'
    portada = ruta.read_text(encoding='utf-8')
    enlace = f'<link id="estilos-misas" rel="stylesheet" href="{estilo[0]}" integrity="{estilo[1]}">'
    script = (f'<script id="codigo-misas" defer src="{entrada[0]}" integrity="{entrada[1]}" '
              f'data-leaflet-css="{mapa_css[0]}" data-leaflet-css-sri="{mapa_css[1]}" '
              f'data-leaflet-js="{mapa_js[0]}" data-leaflet-js-sri="{mapa_js[1]}"></script>')
    for patron, etiqueta in ((r'<link id="estilos-misas"[^>]*>', enlace),
                             (r'<script id="codigo-misas"[^>]*></script>', script)):
        portada, cambios = re.subn(patron, etiqueta, portada)
        if cambios != 1:
            raise ValueError(f'No se encuentra una única entrada para {patron}')
    ruta.write_text(portada, encoding='utf-8')

    archivos = dict([('./', integridad(ruta.read_bytes())), estilo, entrada, mapa_css, mapa_js])
    archivos.update((nombre, integridad((RAIZ / nombre).read_bytes())) for nombre in FIJOS)
    lista = json.dumps(archivos)
    huella = sha256(lista.encode()).hexdigest()[:16]
    servicio = SERVICIO.replace('@CACHE@', huella).replace('@ARCHIVOS@', lista)
    (RAIZ / 'sw.js').write_text(servicio, encoding='utf-8')
    print('Versión', huella, len(archivos), 'archivos en caché')
    for nombre in (estilo[0], entrada[0], mapa_css[0], mapa_js[0]):
        print(nombre)


SERVICIO = """// Generado por publicar.py. No editar.
const PREFIJO = 'misas-cerca:';
const CACHE = PREFIJO + '@CACHE@';
const ARCHIVOS = @ARCHIVOS@;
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
  } else if (/^(app|estilo|leaflet)\\.[a-f0-9]{16}\\.(js|css)$/.test(archivo)) {
    evento.respondWith(caches.match(solicitud).then(r => r || fetch(solicitud)));
  }
});
"""


if __name__ == '__main__':
    genera()
