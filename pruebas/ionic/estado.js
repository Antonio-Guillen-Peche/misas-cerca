import D from '../../datos.js';
import Ember from '../../ember.js';

export { D, Ember };
export const VERSION = '2.0.0-ionic.1';
export const ALMACEN = 'misas:ionic-pruebas:';
export const MISAL = '../../../MisalRomano/react/v2/';
const PESTANAS = new Set(['buscar', 'guardadas', 'ajustes', 'misal']);
const ruta = () => PESTANAS.has(location.hash.slice(1)) ? location.hash.slice(1) : 'inicio';
const lee = (clave, valor) => {
  try { return JSON.parse(localStorage.getItem(ALMACEN + clave)) ?? valor; }
  catch { return valor; }
};
const guarda = (clave, valor) => {
  try { localStorage.setItem(ALMACEN + clave, JSON.stringify(valor)); return true; }
  catch { return false; }
};

const escuchas = new Set();
let revision = 0;
export const revisa = () => revision;
export function suscribe(fn) {
  escuchas.add(fn);
  return () => escuchas.delete(fn);
}
function cambia() {
  revision++;
  escuchas.forEach(fn => fn());
}

const ultima = lee('busqueda', null);
let aj = { fondo: 'auto', mapas: 'auto', desenfoque: true, orden: 'distancia', ...lee('ajustes', {}) };
let lugar = ultima?.lugar || null;
let crudas = ultima?.mapa || [], externas = ultima?.ember || [], radio = ultima?.radio || 0;
let fijas = [], estado = '', fallo = '', turno = 0;
let ubicacion = null, solicitudGps = null, falloGps = '', muestraAvisoGps = false;
let guardadas = lee('guardadas', []), mios = lee('mios', {});
const origen = () => ubicacion && Date.now() - ubicacion.leida <= 300000 ? ubicacion : null;

/* ---------- textos ---------- */
export const dist = (k) => k < 0.95 ? `${Math.max(50, Math.round(k * 20) * 50)} m` : `${k.toFixed(k < 10 ? 1 : 0).replace('.', ',')} km`;
export const cuando = (x) => x.i === 0 ? 'Hoy' : x.i === 1 ? 'Mañana' : D.DIAS[x.dia ?? x.t.getDay()];
export const fecha = (s) => { const [a, m, d] = String(s).split('-'); return d ? `${+d}/${+m}/${a}` : s; };
export const llega = (k) => { const v = D.viaje(k); return `unos ${v.min} min ${v.pie ? 'andando' : 'en coche'}`; };
export const nTel = (p) => { const n = p.tel.replace(/[^\d+]/g, ''); return (p.pais === 'es' || p.fija) && /^[6789]\d{8}$/.test(n) ? '+34' + n : n; };
export function rutaA(p) { const q = p.fija ? p.d : `${p.la},${p.lo}`, apple = aj.mapas === 'apple' || (aj.mapas === 'auto' && /iPhone|iPad|Macintosh/.test(navigator.userAgent)); return apple ? `https://maps.apple.com/?daddr=${encodeURIComponent(q)}` : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`; }
export const enMapa = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.n, p.d || p.v || `${p.la},${p.lo}`].join(', '))}`;
export const enRed = (p) => `https://www.google.com/search?q=${encodeURIComponent(`horario de misas ${p.n} ${p.v || p.d || lugar?.n || ''}`.trim())}`;

/* ---------- la lista ---------- */
const tieneId = (p, id) => p.id === id || p.alias?.includes(id);
const distanciaDesdeMi = (p, punto = origen()) => punto ? D.km(punto, p) : null;
const porDistancia = (a, b) => (a.k ?? Infinity) - (b.k ?? Infinity) || a.n.localeCompare(b.n, 'es');
export const porHora = (a, b) => (a.x?.t.getTime() ?? Infinity) - (b.x?.t.getTime() ?? Infinity) || porDistancia(a, b);
export const estimaViaje = (p) => lugar.gps && p.k != null && p.k <= (radio || 5) + 0.3;
function con(p) {
  const q = { ...p }, id = [p.id, ...(p.alias || [])].find((s) => mios[s]);
  if (id) { const m = mios[id]; if (m.t) q.mio = m.t; if (m.tel) q.tel = m.tel; q.cm = m.c; q.miId = id; }
  return q;
}
function lista() {
  if (!lugar) return []; const ya = new Date(), R = radio || 5, punto = origen();
  return D.une(crudas, fijas.map((f) => ({ ...f, fija: 1, pais: 'es' })), lugar, R, externas).map((p) => {
    const q = con(p);
    q.k = distanciaDesdeMi(q, punto);
    q.x = D.proxima(q, ya);
    q.y = estimaViaje(q) ? D.proxima(q, ya, D.viaje(q.k).min) : q.x;
    q.discrepan = D.discrepancias(q, ya, q.y).length > 0;
    return q;
  }).sort(punto ? porDistancia : porHora).slice(0, 60);
}
function fichasGuardadas(resultados = lista()) {
  return guardadas.flatMap((g) => {
    const actual = resultados.find((p) => tieneId(p, g.id)) || fijas.find((p) => p.id === g.id);
    if (!actual && !g.catolica) return [];
    return [con({ ...g, ...actual, id: g.id, catolica: true })];
  });
}
export function buscaP(id) {
  const resultados = lista();
  const p = resultados.find((x) => tieneId(x, id)) || fichasGuardadas(resultados).find((x) => tieneId(x, id));
  if (p) p.k = distanciaDesdeMi(p);
  return p;
}

/* ---------- mapa abierto: OpenStreetMap ---------- */
const SERVIDORES = ['https://overpass.openstreetmap.fr/api/interpreter', 'https://overpass-api.de/api/interpreter'];
async function pide(url, op = {}, seg = 18, c = new AbortController()) { const t = setTimeout(() => c.abort(), seg * 1000); try { const r = await fetch(url, { ...op, signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } }
async function iglesias(l, r) { // el sitio se manda redondeado a unos 100 m
  const q = `[out:json][timeout:15];nwr[amenity=place_of_worship][religion=christian](around:${r * 1000},${l.la.toFixed(3)},${l.lo.toFixed(3)});out center tags 400;`, C = [];
  // Si el primer servidor falla o tarda más de 4 segundos, se pregunta también al segundo. Vale la primera respuesta.
  const uno = async (s) => { const c = new AbortController(); C.push(c); const j = await pide(`${s}?${new URLSearchParams({ data: q })}`, {}, 16, c); if (!Array.isArray(j.elements) || (j.remark && !j.elements.length)) throw new Error(j.remark || 'Respuesta de OpenStreetMap incompleta'); return j.elements; };
  const a = uno(SERVIDORES[0]), b = new Promise((s, n) => { let ya = false; const va = () => { if (!ya) { ya = true; uno(SERVIDORES[1]).then(s, n); } }, t = setTimeout(va, 4000); a.then(() => { clearTimeout(t); ya = true; }, va); });
  try { return await Promise.any([a, b]); } finally { C.forEach((c) => c.abort()); }
}
async function carga(l, r0) {
  const n = ++turno;
  const mismo = lugar && (l.gps ? lugar.gps && D.km(lugar, l) < 2 : !lugar.gps && l.clave && l.clave === lugar.clave);
  lugar = l;
  muestraAvisoGps = false;
  if (!mismo) { crudas = []; externas = []; }
  estado = 'busca'; fallo = ''; radio = l.gps ? r0 || 5 : l.alcance || 12;
  cambia();
  if (!l.gps) actualizaOrigen();

  const fuentes = [
    { nombre: 'OpenStreetMap', lee: (r) => iglesias(l, r), aplica: (filas) => { crudas = filas; } },
    { nombre: 'una fuente de horarios', lee: async (r) => {
      const datos = await pide(Ember.urlCerca(l, r), {}, 9);
      if (!Array.isArray(datos.churches)) throw new Error('Respuesta de Ember incompleta');
      return datos.churches.map(Ember.normaliza).filter(Boolean);
    }, aplica: (filas) => { externas = filas; } },
  ];
  for (;;) {
    const alcance = radio;
    await Promise.all(fuentes.filter((f) => !f.error).map(async (f) => {
      try {
        const filas = await f.lee(alcance);
        if (n !== turno) return;
        f.aplica(filas);
        cambia();
      } catch { f.error = true; }
    }));
    if (n !== turno) return;
    if (!l.gps || r0 || alcance >= 25 || fuentes.every((f) => f.error)) break;
    const resultados = lista();
    if (resultados.length >= 6 && resultados.some((p) => p.y?.i <= 1)) break;
    radio = alcance === 5 ? 12 : 25;
  }
  const sinRespuesta = fuentes.filter((f) => f.error).map((f) => f.nombre);
  if (navigator.onLine === false) fallo = 'Estás sin conexión. Se muestran los datos disponibles en el dispositivo.';
  else if (sinRespuesta.length) fallo = `Sin respuesta de ${sinRespuesta.join(' y ')}. Se muestran los datos disponibles.`;
  guarda('busqueda', { lugar, mapa: crudas, ember: externas, radio });
  estado = ''; cambia();
}
/* ---------- ubicación de partida ---------- */
function pideGps() {
  if (solicitudGps) return solicitudGps;
  falloGps = '';
  solicitudGps = new Promise((ok, error) => {
    if (!navigator.geolocation) return error(new Error('Ubicación no disponible'));
    navigator.geolocation.getCurrentPosition(({ coords }) => ok({ la: coords.latitude, lo: coords.longitude, leida: Date.now() }),
      error, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }).then((punto) => {
    ubicacion = punto;
    muestraAvisoGps = false;
    return punto;
  }, (e) => {
    ubicacion = null;
    if (!navigator.geolocation) falloGps = 'Este navegador no facilita tu ubicación.';
    else if (e.code === 1) falloGps = 'Permite el acceso a tu ubicación en los ajustes del navegador o del móvil.';
    else falloGps = 'No se ha podido obtener tu ubicación. Vuelve a intentarlo.';
    throw e;
  }).finally(() => { solicitudGps = null; });
  return solicitudGps;
}

async function permisoGps() {
  if (!navigator.geolocation) return false;
  try {
    const permiso = await navigator.permissions?.query({ name: 'geolocation' });
    return permiso?.state === 'granted';
  } catch {}
  return false;
}

export async function actualizaOrigen({ solicitar = false, actualizarCerca = false } = {}) {
  const n = turno, anterior = ubicacion;
  if (solicitar) muestraAvisoGps = true;
  if (!solicitar && !await permisoGps()) {
    if (anterior && ubicacion === anterior && !solicitudGps) {
      ubicacion = null;
      cambia();
    }
    return;
  }
  if (actualizarCerca && n === turno && !estado && lugar?.gps && ruta() === 'inicio') return localiza(!solicitar);
  const lectura = pideGps();
  if (!origen()) cambia();
  await lectura.catch(() => {});
  cambia();
}

export async function localiza(enFondo = false, alcance) {
  const n = ++turno;
  if (!enFondo) { estado = 'sitio'; fallo = ''; ve('inicio'); }
  try {
    const { la, lo } = await pideGps();
    if (n === turno) return carga({ la, lo, n: '', gps: true }, alcance);
  } catch {
    if (n === turno && !enFondo) { estado = ''; fallo = falloGps; }
  }
  cambia();
}
let turnoBusqueda = 0;
let coincidencias = [], mensajeBusqueda = 'Escribe el sitio y toca Buscar en el teclado.';
const busquedas = new Map();

export function ve(destino) {
  if (ruta() !== destino) location.hash = destino === 'inicio' ? '' : destino;
  cambia();
}

export async function buscaPueblo(texto) {
  const n = ++turnoBusqueda;
  mensajeBusqueda = 'Buscando…';
  coincidencias = [];
  cambia();
  try {
    const clave = D.llano(texto);
    const params = new URLSearchParams({ q: texto, format: 'jsonv2', limit: 6, 'accept-language': 'es', layer: 'address', addressdetails: 1, polygon_geojson: 1, polygon_threshold: 0.00015 });
    let respuestas = busquedas.get(clave);
    if (!respuestas) {
      respuestas = await pide(`https://nominatim.openstreetmap.org/search?${params}`);
      if (busquedas.size >= 24) busquedas.delete(busquedas.keys().next().value);
      busquedas.set(clave, respuestas);
    }
    if (n !== turnoBusqueda) return;
    coincidencias = respuestas.map(x => ({ lugar: D.lugarBuscado(x), etiqueta: x.display_name })).filter(x => x.lugar);
    mensajeBusqueda = coincidencias.length ? 'Elige el sitio.' : 'No se ha encontrado. Prueba a añadir la provincia.';
  } catch {
    if (n !== turnoBusqueda) return;
    mensajeBusqueda = 'No se ha podido buscar. Revisa la conexión.';
  }
  cambia();
}

export function eligeLugar(sitio) {
  ve('inicio');
  carga(sitio);
}

export function repetir() {
  if (lugar?.gps) localiza(false, radio);
  else if (lugar) carga(lugar);
  else localiza();
}

export function ampliar() {
  localiza(false, { 5: 12, 12: 25 }[radio || 5] || 50);
}

export function ajusta(clave, valor) {
  aj = { ...aj, [clave]: valor };
  guarda('ajustes', aj);
  cambia();
}

export function ordena(orden) {
  if (orden === 'hora') muestraAvisoGps = false;
  ajusta('orden', orden);
  if (orden === 'distancia' && !origen()) actualizaOrigen({ solicitar: true, actualizarCerca: true });
}

export const estaGuardada = (p) => guardadas.some(g => tieneId(p, g.id));
export function alternaGuardada(p) {
  const { k, x, y, mio, cm, miId, ...ficha } = p;
  const nuevo = estaGuardada(p) ? guardadas.filter(g => !tieneId(p, g.id)) : [...guardadas, ficha];
  if (!guarda('guardadas', nuevo)) return false;
  guardadas = nuevo;
  cambia();
  return true;
}

export const tieneNota = (p) => !!mios[p.miId || p.id];
export function nota(p, horario, tel) {
  const id = p.miId || p.id;
  const hoy = new Date();
  const copia = { ...mios };
  if (horario || tel) copia[id] = { t: horario, tel, c: `${hoy.getFullYear()}-${hoy.getMonth() + 1}-${hoy.getDate()}` };
  else delete copia[id];
  if (!guarda('mios', copia)) return false;
  mios = copia;
  cambia();
  return true;
}

export async function direccion(p) {
  if (p.d) return p.d;
  const cache = lee('dir', {});
  if (cache[p.id]) return cache[p.id] + ' (aproximada)';
  try {
    const url = new URL('https://nominatim.openstreetmap.org/reverse');
    url.search = new URLSearchParams({ format: 'jsonv2', zoom: 18, 'accept-language': 'es', lat: p.la, lon: p.lo });
    const a = (await pide(url)).address || {};
    const v = a.village || a.town || a.city || a.municipality || '';
    const calle = [a.road || a.pedestrian || a.square, a.house_number].filter(Boolean).join(' ');
    const sitio = [a.postcode, v].filter(Boolean).join(' ');
    const texto = [calle, sitio].filter(Boolean).join(', ');
    if (texto) {
      guarda('dir', { ...lee('dir', {}), [p.id]: texto });
      return texto + ' (aproximada)';
    }
  } catch {}
  return p.v || 'Dirección: no consta';
}

let registro, registroPendiente, prometida;
const hayActualizacion = () => !!(registro?.active && registro?.waiting);
function limite(promesa, milisegundos) {
  let timer;
  const espera = new Promise((_, no) => { timer = setTimeout(() => no(new Error('Tiempo agotado')), milisegundos); });
  return Promise.race([promesa, espera]).finally(() => clearTimeout(timer));
}
function esperaInstalacion(sw) {
  if (!sw || sw.state !== 'installing') return Promise.resolve();
  let escucha;
  const espera = new Promise(ok => {
    escucha = () => { if (sw.state !== 'installing') ok(); };
    sw.addEventListener('statechange', escucha);
    escucha();
  });
  return limite(espera, 25000).finally(() => sw.removeEventListener('statechange', escucha));
}
export function compruebaVersion() {
  if (!prometida) prometida = (async () => {
    if (!navigator.onLine || !registroPendiente) throw new Error('Actualización no disponible');
    const r = registro || await limite(registroPendiente, 6000);
    if (!hayActualizacion()) {
      await limite(r.update(), 12000);
      await esperaInstalacion(r.installing);
    }
    cambia();
    return hayActualizacion();
  })().finally(() => { prometida = null; });
  return prometida;
}
export function instalaVersion() {
  if (!registro?.waiting) return false;
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  registro.waiting.postMessage({ type: 'INSTALAR' });
  return true;
}

export function datosVista() {
  const resultados = lista();
  const ahora = new Date(), punto = origen();
  const favoritas = fichasGuardadas(resultados).map(p => ({ ...p, k: distanciaDesdeMi(p, punto), x: D.proxima(p, ahora) }));
  return {
    ruta: ruta(), aj, lugar, estado, fallo, falloGps, radio, punto,
    muestraAvisoGps, solicitando: !!solicitudGps, resultados, favoritas,
    hayGuardadas: guardadas.length > 0, coincidencias, mensajeBusqueda,
    actualizacion: hayActualizacion(),
  };
}

export function inicia() {
  if ('serviceWorker' in navigator && isSecureContext) {
    registroPendiente = navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' });
    registroPendiente.then(r => {
      registro = r;
      cambia();
      r.addEventListener('updatefound', () => {
        const sw = r.installing;
        sw?.addEventListener('statechange', () => {
          if (sw.state === 'installed' && r.active) setTimeout(cambia, 80);
        });
      });
    }).catch(() => {});
  }
  addEventListener('hashchange', () => {
    if (ruta() !== 'buscar') turnoBusqueda++;
    if (ruta() === 'guardadas' && guardadas.length && !origen()) actualizaOrigen();
    cambia();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    registro?.update().catch(() => {});
    if ((ruta() === 'inicio' && lugar) || (ruta() === 'guardadas' && guardadas.length)) {
      actualizaOrigen({ actualizarCerca: !origen() });
    }
    cambia();
  });
  setInterval(() => { if (!document.hidden && !estado && ruta() === 'inicio' && lugar) cambia(); }, 60000);
  fetch('./parroquias.json').then(r => {
    if (!r.ok) throw new Error('Directorio no disponible');
    return r.json();
  }).then(datos => { fijas = Array.isArray(datos) ? datos : []; }).catch(() => {}).finally(() => {
    cambia();
    if (!estado && ((ruta() === 'inicio' && lugar) || (ruta() === 'guardadas' && guardadas.length))) {
      actualizaOrigen({ actualizarCerca: true });
    }
    const sale = () => {
      const marca = document.getElementById('marca-inicial');
      marca?.classList.add('salida');
      setTimeout(() => marca?.remove(), 390);
    };
    setTimeout(sale, Math.max(0, 800 - (performance.now() - (window.comienzo || 0))));
  });
}
