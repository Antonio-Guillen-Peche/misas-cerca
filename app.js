(() => {
if (document.documentElement.hasAttribute('data-error-carga')) return;
const VERSION = '1.4.12', D = Datos, Hor = Horarios;
const $ = (s) => document.querySelector(s), raiz = document.documentElement, main = $('main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem('misas:' + k)) ?? d; } catch { return d; } };
const guarda = (k, v) => { try { localStorage.setItem('misas:' + k, JSON.stringify(v)); return true; } catch { return false; } };
const T = {
  cerca: 'M12 22s7-6.500 7-12.500A7 7 0 0 0 5 9.500C5 15.500 12 22 12 22zM14.500 9.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z', iglesia: 'M12 2v6M9.500 4.500h5M4 21V13l8-5 8 5v8zM10 21v-4a2 2 0 0 1 4 0v4',
  centrar: 'M12 3v3m0 12v3M3 12h3m12 0h3m-3 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM12 12v.01',
  mas: 'M5 12h14M12 5v14', menos: 'M5 12h14',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.300-4.300', marca: 'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z', rueda: 'M9 4l1-2h4l1 2 2 1 2-.7 2 2.800-.9 2 1 2 1.400.7v3l-2 .7-1 2 .3 2-3 1.700L15 20l-2 .8-.8 1.200H9l-1-2-2-1-1.600.1L2 16l1-2-1-2V9l2-.7 1-2-.2-2L7 3z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  atras: 'M15 18l-6-6 6-6', der: 'M9 18l6-6-6-6', cerrar: 'M6 6l12 12M6 18L18 6', visto: 'M4 13l5 5L20 6', actualizar: 'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 4a9 9 0 0 1-16 5l-2-3m0 6v-6h6', instalar: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  ruta: 'M12 2l10 10-10 10L2 12zM9 14v-2.500h6M13 9l2.500 2.500L13 14', tel: 'M21 16.500v3a2 2 0 0 1-2.200 2A18 18 0 0 1 2.500 5.200 2 2 0 0 1 4.500 3h3l1.700 4.500L7.300 9a14 14 0 0 0 7.700 7.700l1.500-1.900z', lapiz: 'M4 20h4L20 8l-4-4L4 16zM14 6l4 4', aviso: 'M12 3L2 20h20zM12 10v4M12 17v.1', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.1', libro: 'M5 19a2 2 0 0 1 2-2h12V3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12M18 17v4', mapa: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14', web: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', flecha: 'M4 12h16m-7-7 7 7-7 7',
};
const ico = (n, lleno) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico${lleno ? ' lleno' : ''}"><path d="${T[n]}"/></svg>`, emi = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="em-icono"><path d="${T[n]}"/></svg>`;
const SIMBOLO = '<svg class="simbolo" viewBox="-62 -50 124 100" aria-hidden="true"><path d="M-36 42V8L0-16 36 8V42ZM-9 42V26a9 9 0 0 1 18 0V42" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0-46V-22M-9-37H9" fill="none" stroke="var(--gold)" stroke-width="8" stroke-linecap="round"/></svg>';
let aj = { fondo: 'auto', desenfoque: true, mapas: 'auto', orden: 'distancia', ...lee('ajustes', {}) };
const anterior = lee('busqueda', null) || { lugar: lee('lugar', null), radio: lee('radio', 0) };
function zonaGuardada(clave, gps) {
  const guardada = lee(clave, null) || (anterior.lugar && !!anterior.lugar.gps === gps ? anterior : {});
  const lugar = guardada.lugar && !!guardada.lugar.gps === gps ? guardada.lugar : null;
  return { clave, lugar, radio: guardada.radio || 5, consultada: guardada.consultada || 0,
    mapa: guardada.mapa || [], ember: guardada.ember || [], oficiales: guardada.oficiales || [], estado: '', fallo: '', turno: 0 };
}
const zonaCerca = zonaGuardada('busqueda:cerca', true), zonaLocal = zonaGuardada('busqueda:localidad', false);
const vigenciaZona = 5 * 60e3, margenZona = 0.35;
let ubicacion = null, solicitudGps = null, falloGps = '', muestraAvisoGps = false;
const origen = () => ubicacion && Date.now() - ubicacion.leida <= 300000 ? ubicacion : null;
const mismaZonaGps = (p) => p && zonaCerca.lugar && D.km(p, zonaCerca.lugar) <= margenZona;
const origenCerca = () => { const punto = origen(); return mismaZonaGps(punto) ? punto : null; };
const MISAL = '../MisalRomano/react/v2/'; // mismo servidor: se abre dentro de esta app
function sinHorarioAnterior(p) {
  if (!p.fija && (!p.of || p.clase)) return p;
  // El marcador es del usuario. Los horarios de la antigua edición se consultan de nuevo.
  const { fija, todo, inv, ver, tv, ps, variantes, horario, crudo, of, c, u, fu, nota, alternativas, fuentesHorario, ...ficha } = p;
  return ficha;
}
let guardadas = lee('guardadas', []).map(sinHorarioAnterior), mios = lee('mios', {});
guarda('guardadas', guardadas);

/* ---------- textos ---------- */
const dist = (k) => k < 0.95 ? `${Math.max(50, Math.round(k * 20) * 50)} m` : `${k.toFixed(k < 10 ? 1 : 0).replace('.', ',')} km`;
const cuando = (x) => x.i === 0 ? 'Hoy' : x.i === 1 ? 'Mañana' : D.DIAS[x.dia ?? x.t.getDay()];
const fecha = (s) => { const [a, m, d] = String(s).split('-'); return d ? `${+d}/${+m}/${a}` : s; };
const llega = (k) => { const v = D.viaje(k); return `unos ${v.min} min ${v.pie ? 'andando' : 'en coche'}`; };
const nTel = (p) => { const n = p.tel.replace(/[^\d+]/g, ''); return p.pais === 'es' && /^[6789]\d{8}$/.test(n) ? '+34' + n : n; };
function rutaA(p) {
  const destino = `${p.la},${p.lo}`;
  const punto = origen(), salida = punto && `${punto.la},${punto.lo}`;
  const apple = aj.mapas === 'apple' || (aj.mapas === 'auto' && /iPhone|iPad|Macintosh/.test(navigator.userAgent));
  const parametros = new URLSearchParams(apple ? { daddr: destino } : { api: 1, destination: destino });
  if (salida) parametros.set(apple ? 'saddr' : 'origin', salida);
  return `${apple ? 'https://maps.apple.com/' : 'https://www.google.com/maps/dir/'}?${parametros}`;
}
const enMapa = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.n, p.d || p.v || `${p.la},${p.lo}`].join(', '))}`;
const enRed = (p) => `https://www.google.com/search?q=${encodeURIComponent(`horario de misas ${p.n} ${p.v || p.d || (consulta.localidad ? zonaLocal.lugar?.n : '') || ''}`.trim())}`;

/* ---------- la lista ---------- */
const tieneId = (p, id) => p.id === id || p.alias?.includes(id);
const distanciaDesdeMi = (p, punto = origen()) => punto ? D.km(punto, p) : null;
const porDistancia = (a, b) => (a.k ?? Infinity) - (b.k ?? Infinity) || a.n.localeCompare(b.n, 'es');
const porHora = (a, b) => (a.x?.t.getTime() ?? Infinity) - (b.x?.t.getTime() ?? Infinity) || porDistancia(a, b);
const estimaViaje = (p) => p.k != null && p.k <= zonaCerca.radio + 0.3 && (origen()?.precision ?? Infinity) <= 1000;
function con(p) {
  const q = { ...p }, id = [p.id, ...(p.alias || [])].find((s) => mios[s]);
  if (id) { const m = mios[id]; if (m.t) q.mio = m.t; if (m.tel) q.tel = m.tel; q.cm = m.c; q.miId = id; }
  return q;
}
const consultasDeFicha = new Map();
const vigenciaFicha = 10 * 60e3;
const fichasRecientes = () => Array.from(consultasDeFicha.values())
  .filter(({ fecha }) => Date.now() - fecha < vigenciaFicha).map(({ templo }) => templo);
function templosEnZona(zona) {
  const centro = (zona === zonaCerca && origenCerca()) || zona.lugar;
  return centro ? D.une(zona.mapa, centro, zona.radio, [...zona.ember, ...zona.oficiales, ...fichasRecientes()]) : [];
}
const templosConocidos = () => [...templosEnZona(zonaCerca), ...templosEnZona(zonaLocal), ...fichasRecientes()];
function conHorarioVisible(p, ahora = new Date(), punto = origen(), paraCerca = false) {
  const q = con(p);
  q.k = distanciaDesdeMi(q, punto);
  q.calendario = Hor.analiza(q, ahora);
  q.x = Hor.proxima(q.calendario, ahora);
  q.y = paraCerca && estimaViaje(q) ? Hor.proxima(q.calendario, ahora, D.viaje(q.k).min) : q.x;
  q.discrepan = q.x?.estado === 'discrepa' || q.calendario.dias[0]?.estado === 'discrepa';
  return q;
}
function lista(zona = zonaCerca) {
  const ahora = new Date(), esCerca = zona === zonaCerca, punto = esCerca ? origenCerca() : origen();
  return templosEnZona(zona).map(p => conHorarioVisible(p, ahora, punto, esCerca))
    .sort(punto ? porDistancia : porHora).slice(0, 60);
}
function fichasGuardadas(resultados = lista()) {
  return guardadas.flatMap((g) => {
    const actual = resultados.find((p) => tieneId(p, g.id)) || fichasRecientes().find((p) => tieneId(p, g.id));
    if (!actual && !g.catolica) return [];
    return [con({ ...g, ...actual, id: g.id, catolica: true })];
  });
}
function buscaP(id) {
  if (ruta() === 'buscar' || mapaDeBusqueda()) return resultadosDeConsulta().find(p => tieneId(p, id));
  const resultados = lista();
  const p = resultados.find((x) => tieneId(x, id)) || fichasGuardadas(resultados).find((x) => tieneId(x, id));
  if (p) p.k = distanciaDesdeMi(p);
  return p;
}

function conLocalidad(p, l) {
  if (!l?.esLocalidad || !D.enLocalidad(p, l)) return p;
  return { ...p, pais: p.pais || l.pais, localidades: [...new Set([...(p.localidades || []), l.n])] };
}

/* ---------- mapa abierto: OpenStreetMap ---------- */
const SERVIDORES = ['https://overpass.openstreetmap.fr/api/interpreter', 'https://overpass-api.de/api/interpreter'];
async function pide(url, op = {}, seg = 18, c = new AbortController()) { const t = setTimeout(() => c.abort(), seg * 1000); try { const r = await fetch(url, { ...op, signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } }
async function consultaOsm(q, segundos = 16, espera = 4000) {
  const C = [];
  // Si el primer servidor falla o se demora, se consulta también al segundo.
  const uno = async (s) => { const c = new AbortController(); C.push(c); const j = await pide(`${s}?${new URLSearchParams({ data: q })}`, {}, segundos, c); if (!Array.isArray(j.elements) || (j.remark && !j.elements.length)) throw new Error(j.remark || 'Respuesta de OpenStreetMap incompleta'); return j.elements; };
  const a = uno(SERVIDORES[0]), b = new Promise((s, n) => { let ya = false; const va = () => { if (!ya) { ya = true; uno(SERVIDORES[1]).then(s, n); } }, t = setTimeout(va, espera); a.then(() => { clearTimeout(t); ya = true; }, va); });
  try { return await Promise.any([a, b]); } finally { C.forEach((c) => c.abort()); }
}
function iglesias(l, r, segundos = 16) { // el sitio se manda redondeado a unos 100 m
  return consultaOsm(`[out:json][timeout:${segundos - 1}];nwr[amenity=place_of_worship][religion=christian](around:${r * 1000},${l.la.toFixed(3)},${l.lo.toFixed(3)});out center tags 400;`, segundos, Math.min(4000, segundos * 400));
}
async function horariosEmber(url, segundos) {
  const datos = await pide(url, {}, segundos);
  if (!Array.isArray(datos.churches)) throw new Error('Respuesta de horarios incompleta');
  return datos.churches.map(Ember.normaliza).filter(Boolean);
}
async function carga(zona, sitio, radioPedido) {
  const turno = ++zona.turno;
  const mismo = sitio.gps ? mismaZonaGps(sitio) : sitio.clave && sitio.clave === zona.lugar?.clave;
  zona.lugar = sitio;
  if (!mismo) { zona.mapa = []; zona.ember = []; zona.oficiales = []; zona.consultada = 0; }
  zona.estado = 'busca'; zona.fallo = ''; zona.radio = sitio.gps ? radioPedido || 5 : sitio.alcance || 12;
  const actualizaVista = () => {
    if (ruta() === 'mapa' || (zona === zonaCerca && ruta() === 'inicio' && !$('dialog[open]'))) pinta();
    else if (zona === zonaLocal && ruta() === 'buscar' && consulta.localidad) muestraConsulta();
  };
  actualizaVista();

  const fuentes = [
    { lee: (r) => iglesias(sitio, r), clave: 'mapa' },
    { lee: (r) => horariosEmber(Ember.urlCerca(sitio, r), 9), clave: 'ember' },
  ];
  let incompleta = false;
  const dentro = p => D.km(p, sitio) <= zona.radio + 0.3 && D.enLocalidad(p, sitio);
  for (;;) {
    const alcance = zona.radio;
    await Promise.all(fuentes.filter((f) => !f.error).map(async (f) => {
      try {
        const filas = await f.lee(alcance);
        if (turno !== zona.turno) return;
        zona[f.clave] = filas;
        actualizaVista();
      } catch { f.error = true; }
    }));
    if (turno !== zona.turno) return;
    const candidatos = [...D.une(zona.mapa, sitio, alcance, zona.ember), ...zona.mapa.map(D.deOsm).filter(p => p && !p.catolica && dentro(p))];
    const cotejo = await Fuentes.coteja(candidatos.map(p => conLocalidad(p, sitio)).sort((a, b) => D.km(a, sitio) - D.km(b, sitio)))
      .catch(() => ({ templos: zona.oficiales, incompleta: true }));
    if (turno !== zona.turno) return;
    zona.oficiales = cotejo.templos;
    incompleta = cotejo.incompleta;
    // Amplía la búsqueda automática si aún no hay iglesias católicas en la zona.
    if (!sitio.gps || radioPedido || alcance >= 25 || templosEnZona(zona).length || fuentes.every(f => f.error)) break;
    zona.radio = alcance === 5 ? 12 : 25;
  }
  if (navigator.onLine === false) zona.fallo = 'Estás sin conexión. Se muestran los datos disponibles en el dispositivo.';
  else if (incompleta || fuentes.some(f => f.error)) zona.fallo = 'La búsqueda está incompleta. Se muestran los resultados disponibles.';
  if (fuentes.some(f => !f.error)) {
    zona.consultada = Date.now();
    const { lugar, radio, mapa, ember, oficiales, consultada } = zona;
    guarda(zona.clave, { lugar, radio, mapa, ember, oficiales, consultada });
  }
  zona.estado = '';
  actualizaVista();
}
/* ---------- ubicación de partida ---------- */
function pideGps() {
  if (solicitudGps) return solicitudGps;
  falloGps = '';
  solicitudGps = new Promise((ok, error) => {
    if (!navigator.geolocation) return error(new Error('Ubicación no disponible'));
    navigator.geolocation.getCurrentPosition(({ coords }) => ok({ la: coords.latitude, lo: coords.longitude, precision: coords.accuracy, leida: Date.now() }),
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
    if (permiso) return permiso.state === 'granted';
  } catch {}
  return Boolean(ubicacion);
}

function repintaDistancias() {
  if (ruta() === 'mapa' || ((ruta() === 'inicio' || ruta() === 'guardadas') && !$('dialog[open]'))) pinta();
  else if (ruta() === 'buscar' && !$('dialog[open]')) muestraConsulta();
}

async function actualizaOrigen({ solicitar = false, forzar = false } = {}) {
  const anterior = ubicacion;
  if (solicitar) muestraAvisoGps = true;
  if (!solicitar && !forzar && origen() && Date.now() - anterior.leida < 60000) return;
  if (!solicitar && !await permisoGps()) {
    if (anterior && ubicacion === anterior && !solicitudGps) {
      ubicacion = null;
      repintaDistancias();
    }
    return;
  }
  const lectura = pideGps();
  if (!origen()) repintaDistancias();
  await lectura.catch(() => {});
  repintaDistancias();
}

async function localiza(enFondo = false, alcance) {
  const zona = zonaCerca, turno = ++zona.turno;
  zona.estado = 'sitio'; zona.fallo = '';
  if (!enFondo) navega(ruta() === 'mapa' || location.hash === '#buscar/mapa' ? 'mapa' : 'inicio');
  else repintaDistancias();
  try {
    const punto = await pideGps();
    if (turno !== zona.turno) return;
    const reciente = Date.now() - zona.consultada < vigenciaZona;
    if (enFondo && mismaZonaGps(punto) && reciente) {
      zona.estado = '';
      return repintaDistancias();
    }
    await carga(zona, { la: punto.la, lo: punto.lo, n: '', gps: true }, alcance);
  } catch {
    if (turno === zona.turno) { zona.estado = ''; zona.fallo = falloGps || 'No se ha podido completar la búsqueda.'; }
  }
  repintaDistancias();
}

async function actualizaCerca(forzar = false) {
  if (!esVistaCerca() || zonaCerca.estado) return;
  const punto = origenCerca();
  if (!forzar && punto && Date.now() - punto.leida < 60000 && Date.now() - zonaCerca.consultada < vigenciaZona) return;
  const permitido = await permisoGps();
  if (!esVistaCerca() || zonaCerca.estado) return;
  if (permitido) return localiza(true);
  if (ubicacion && !solicitudGps) { ubicacion = null; repintaDistancias(); }
}
/* ---------- búsqueda por nombre o localidad ---------- */
const SIN_CONSULTA = { texto: '', mensaje: '', iglesias: [], lugares: [], pendiente: false, localidad: false };
let turnoConsulta = 0, siguienteNominatim = 0;
let consulta = zonaLocal.lugar ? { ...SIN_CONSULTA, texto: zonaLocal.lugar.n, localidad: true } : SIN_CONSULTA;
const busquedas = new Map();
const NOMINATIM = 'https://nominatim.openstreetmap.org';

async function pideNominatim(ruta, parametros) {
  const ahora = Date.now(), inicio = Math.max(ahora, siguienteNominatim);
  siguienteNominatim = inicio + 1100;
  if (inicio > ahora) await new Promise((ok) => setTimeout(ok, inicio - ahora));
  return pide(`${NOMINATIM}/${ruta}?${new URLSearchParams(parametros)}`, {}, 7);
}

function buscaConCache(clave, lee) {
  const anterior = busquedas.get(clave);
  if (anterior && Date.now() - anterior.fecha < 10 * 60e3) return anterior.datos;
  if (busquedas.size >= 24) busquedas.delete(busquedas.keys().next().value);
  const entrada = { fecha: Date.now() };
  const invalida = () => { if (busquedas.get(clave) === entrada) busquedas.delete(clave); };
  entrada.datos = lee().then((datos) => {
    if (datos.incompleta) invalida();
    return datos;
  }, (e) => { invalida(); throw e; });
  busquedas.set(clave, entrada);
  return entrada.datos;
}

function compruebaHorario(p) {
  return buscaConCache(`ficha:${p.id}`, async () => {
    const alcance = 1;
    const [mapa, horarios] = await Promise.allSettled([
      iglesias(p, alcance, 7),
      horariosEmber(Ember.urlCerca(p, alcance), 7),
    ]);
    const alrededor = D.une(mapa.value || [], { ...p, gps: true }, alcance, horarios.value || []);
    const templo = D.completaTemplo(p, alrededor);
    const cotejo = await Fuentes.coteja([templo], 1);
    return { templos: cotejo.templos, incompleta: cotejo.incompleta || mapa.status === 'rejected' || horarios.status === 'rejected' };
  });
}

async function mapaPorNombre(q) {
  const datos = await pideNominatim('search', {
    q, format: 'jsonv2', limit: 10, 'accept-language': 'es', layer: 'address,poi',
    addressdetails: 1, extratags: 1, polygon_geojson: 1, polygon_threshold: 0.00015,
  });
  if (!Array.isArray(datos)) throw new Error('Respuesta de búsqueda incompleta');
  const lugares = datos.map(x => ({ lugar: D.lugarBuscado(x), etiqueta: x.display_name,
    importancia: Number(x.importance) || 0 })).filter(x => x.lugar);
  const idOsm = (e) => `${e.type}:${e.id}`;
  const referencias = new Map(datos.map(D.referenciaTemplo).filter(Boolean).map((e) => [idOsm(e), e]));
  const pendientes = [...referencias.values()].filter(({ tags }) => tags.amenity !== 'place_of_worship' || !tags.denomination || !(tags.mass_times || tags.service_times));
  let incompleta = false;
  if (pendientes.length) {
    try {
      const porId = pendientes.map(({ type, id }) => `${type}(id:${id});`).join('');
      const detalles = await consultaOsm(`[out:json][timeout:6];(${porId});out tags;`, 7, 2500);
      for (const e of detalles) {
        const id = idOsm(e), anterior = referencias.get(id);
        if (anterior && e.tags) referencias.set(id, { ...anterior, tags: { ...anterior.tags, ...e.tags } });
      }
    } catch { incompleta = true; }
  }
  return { lugares, templos: [...referencias.values()], separacion: D.separaLocalidad(q, datos), incompleta };
}

function resultadosDeConsulta() {
  if (consulta.localidad) return lista(zonaLocal);
  const contexto = templosConocidos(), ahora = new Date(), punto = origen();
  return consulta.iglesias.map(p => conHorarioVisible(D.completaTemplo(p, contexto), ahora, punto));
}

function ordenaLugares(lugares, texto) {
  const punto = origen(), q = D.llano(texto).trim();
  const exacta = ({ lugar }) => D.llano(lugar.n) === q;
  const ordenadas = [...lugares].sort((a, b) => Number(b.lugar.esLocalidad) - Number(a.lugar.esLocalidad) ||
    Number(exacta(b)) - Number(exacta(a)) ||
    (punto ? D.km(a.lugar, punto) - D.km(b.lugar, punto) : b.importancia - a.importancia));
  return ordenadas.filter(({ lugar: l }, i) => !ordenadas.slice(0, i).some(({ lugar: anterior }) =>
    l.clave === anterior.clave || (l.esLocalidad && anterior.esLocalidad && l.pais === anterior.pais &&
      D.llano(l.n) === D.llano(anterior.n) && D.km(l, anterior) < 2)));
}

function muestraConsulta() {
  if (ruta() === 'mapa' && mapaDeBusqueda()) { actualizaMapa(); return; }
  if (ruta() !== 'buscar' || !$('#qn')) return;
  const misa = $('#iq'), sitios = $('#lq'), mensaje = $('#qn');
  const L = resultadosDeConsulta(), l = consulta.localidad && zonaLocal.lugar;
  $('.tabs a[data-tab="mapa"]').hash = destinoMapa();
  $('#q-buscar').disabled = consulta.pendiente || consulta.texto.trim().length < 2;
  mensaje.textContent = l
    ? zonaLocal.estado ? 'Buscando iglesias…' : zonaLocal.fallo || (L.length ? '' : 'No se han encontrado iglesias católicas en esta zona.')
    : consulta.mensaje;
  mensaje.hidden = !mensaje.textContent;
  $('#iq-titulo').textContent = l ? `Iglesias católicas ${l.esLocalidad ? 'en' : 'cerca de'} ${l.n}` : 'Iglesias católicas';
  misa.parentElement.hidden = !L.length;
  $('#mapa-busqueda').parentElement.hidden = !L.length;
  sitios.parentElement.hidden = !consulta.lugares.length;
  misa.innerHTML = l ? L.map(p => fila(p)).join('') : L.map(p => {
    const sitio = [...new Set([p.d || p.v, p.region, p.pais?.toUpperCase()])].filter(Boolean).join(' · ');
    const nota = p.discrepan ? ' · Horario por confirmar' : '';
    return `<button type="button" class="fila" data-p="${esc(p.id)}" aria-haspopup="dialog">${ico('iglesia')}<span class="t">${esc(p.n)}${sitio ? `<small>${esc(sitio + nota)}</small>` : ''}</span>${lado(p)}</button>`;
  }).join('');
  sitios.innerHTML = consulta.lugares.map(({ etiqueta, lugar }, i) => {
    const [a, ...b] = (etiqueta || lugar.n).split(', ');
    const titulo = lugar.esLocalidad ? a : `Cerca de ${a}`;
    return `<button type="button" class="fila" data-sitio="${i}">${ico('cerca')}<span class="t">${esc(titulo)}<small>${esc(b.join(', ') || lugar.n)}</small></span>${ico('der')}</button>`;
  }).join('');
}

function seleccionaLocalidad(lugar) {
  turnoConsulta++;
  consulta = { ...SIN_CONSULTA, texto: lugar.n, localidad: true };
  const entrada = $('#q');
  if (entrada) entrada.value = lugar.n;
  carga(zonaLocal, lugar);
  if (location.hash === '#buscar/mapa') navega('mapa/buscar');
  actualizaOrigen();
}

async function buscaPorZonaDeLaIglesia(q) {
  const coma = q.lastIndexOf(','), fin = q.match(/\s+([\p{L}][\p{L}\p{M}-]{2,})$/u);
  const nombre = (coma > 0 ? q.slice(0, coma) : fin ? q.slice(0, fin.index) : '').trim();
  const municipio = (coma > 0 ? q.slice(coma + 1) : fin?.[1] || '').trim();
  if (!nombre || !municipio) return null;
  const clave = D.llano(municipio).replace(/\s+/g, ' ');
  const lectura = await buscaConCache(`mapa:${clave}`, () => mapaPorNombre(municipio)).catch(() => null);
  if (!lectura) return null;
  const sitios = lectura.lugares.filter(({ lugar: l }) => l.esLocalidad && D.llano(l.n) === clave);
  const lugares = ordenaLugares(sitios, municipio);
  const lugar = lugares.length === 1 ? lugares[0].lugar : await Fuentes.identificaLocalidad(q, lugares.map(x => x.lugar));
  if (!lugar) return { iglesias: [], lugares, incompleta: lectura.incompleta };
  const limite = Math.min(lugar.alcance, 18);
  const [mapa, ember] = await Promise.allSettled([iglesias(lugar, limite, 8), horariosEmber(Ember.urlCerca(lugar, limite), 8)]);
  const candidatos = D.iglesiasPorNombre(nombre, mapa.value || [], ember.value || [], lugar).slice(0, 12);
  const cotejo = await Fuentes.coteja(candidatos.map(p => conLocalidad(p, lugar)));
  return { iglesias: cotejo.templos, lugares, incompleta: cotejo.incompleta || mapa.status === 'rejected' || ember.status === 'rejected' };
}

async function buscaTexto(q) {
  const n = ++turnoConsulta, clave = D.llano(q).replace(/\s+/g, ' ');
  const conocidas = () => [...templosConocidos(), ...guardadas];
  const buscaDirectorio = (nombre) => buscaConCache(`horarios:${D.llano(nombre)}`, () => horariosEmber(Ember.urlNombre(nombre), 7));
  const locales = D.iglesiasPorNombre(q, [], conocidas());
  consulta = { ...SIN_CONSULTA, texto: q, pendiente: true, mensaje: 'Buscando…', iglesias: locales.slice(0, 12) };
  muestraConsulta();
  actualizaOrigen();
  const [mapa, horarios] = await Promise.allSettled([
    buscaConCache(`mapa:${clave}`, () => mapaPorNombre(q)),
    buscaDirectorio(q),
  ]);
  if (n !== turnoConsulta) return;
  const { lugares: sitios = [], templos = [], separacion, incompleta } = mapa.value || {};
  let lugares = ordenaLugares(sitios, q);
  // El nombre de una localidad también puede formar parte del nombre de otro templo, en otro país.
  if (lugares.some(({ lugar: l }) => l.esLocalidad && D.llano(l.n) === clave)) {
    consulta = { texto: q, pendiente: false, mensaje: '', iglesias: [], lugares };
    muestraConsulta();
    return;
  }
  const resolver = (registros) => D.iglesiasPorNombre(separacion?.nombre || q, templos,
    [...conocidas(), ...registros], separacion?.localidad).slice(0, 12);
  const horariosIniciales = horarios.value || [];
  let encontrados = horariosIniciales;
  let iglesias = resolver(encontrados), directorioIncompleto = horarios.status === 'rejected';
  if (separacion && !iglesias.some(D.conHorario)) {
    try {
      const adicionales = await buscaDirectorio(separacion.nombre);
      if (n !== turnoConsulta) return;
      encontrados = [...horariosIniciales, ...adicionales];
      iglesias = resolver(encontrados);
      directorioIncompleto = false;
    } catch { directorioIncompleto = true; }
  }
  if (n !== turnoConsulta) return;
  const sinDenominacion = templos.map(D.deOsm).filter(p => p && !p.catolica && (!separacion?.localidad || D.enLocalidad(p, separacion.localidad)));
  const cotejo = await Fuentes.coteja([...iglesias, ...sinDenominacion]);
  if (n !== turnoConsulta) return;
  iglesias = resolver([...encontrados, ...cotejo.templos]);
  let fallo = incompleta || cotejo.incompleta || mapa.status === 'rejected' || directorioIncompleto;
  if (!iglesias.length) {
    const zona = await buscaPorZonaDeLaIglesia(q);
    if (n !== turnoConsulta) return;
    if (zona?.iglesias.length || zona?.lugares.length) {
      iglesias = zona.iglesias;
      lugares = zona.lugares;
      fallo ||= zona.incompleta;
    }
  }
  const mensaje = iglesias.length || lugares.length
    ? (fallo ? 'Resultados disponibles. La búsqueda en línea está incompleta.' : '')
    : fallo ? 'No se ha podido completar la búsqueda. Inténtalo de nuevo.' : 'No hay coincidencias. Si buscas una iglesia, prueba a añadir la localidad.';
  consulta = { texto: q, pendiente: false, mensaje, iglesias, lugares };
  muestraConsulta();
}

/* ---------- pantallas ---------- */
let vista = '', controladorMapa = null;
const PEST = [['inicio', 'cerca', 'Cerca'], ['buscar', 'buscar', 'Buscar'], ['mapa', 'mapa', 'Mapa'], ['guardadas', 'marca', 'Guardadas'], ['ajustes', 'rueda', 'Ajustes']];
const TITULO = { buscar: 'Buscar', mapa: 'Mapa', guardadas: 'Guardadas', ajustes: 'Ajustes' };
const ruta = () => {
  const h = location.hash.slice(1);
  if (h === 'buscar/mapa') return 'buscar';
  if (h === 'mapa/buscar') return 'mapa';
  return Object.hasOwn(TITULO, h) || h === 'misal' ? h : 'inicio';
};
const mapaDeBusqueda = () => location.hash === '#mapa/buscar' && !!consulta.texto;
const esVistaCerca = () => ruta() === 'inicio' || (ruta() === 'mapa' && !mapaDeBusqueda());
const destinoMapa = () => ruta() === 'buscar' && (consulta.localidad || consulta.iglesias.length) ? 'mapa/buscar' : 'mapa';
function navega(destino) {
  const hash = destino === 'inicio' ? '' : '#' + destino;
  if (location.hash !== hash) location.hash = hash;
  else pinta();
}
const ve = (v) => { if (ruta() !== v) navega(v === 'mapa' ? destinoMapa() : v); else pinta(); };
const lado = (p) => p.x ? `<span class="h">${p.x.h}<small>${cuando(p.x)}</small></span>` : `${p.discrepan ? '<span class="h sin">Por<br>confirmar</span>' : `<span class="h sin">Sin horario${p.tel ? '<br>Hay teléfono' : ''}</span>`}`;
const indicacion = (p) => p.discrepan ? 'Horario por confirmar' : p.x?.estado === 'orientativo' ? 'Horario orientativo' : p.x?.hueco ? 'Horarios parciales' : '';
const fila = (p, masCercana = false) => `<button class="fila" data-p="${esc(p.id)}"><span class="t">${esc(p.n)}<small>${[masCercana && 'Más cercana', p.k != null && dist(p.k), p.v, indicacion(p)].filter(Boolean).map(esc).join(' · ')}</small></span>${lado(p)}</button>`;
const botonMapa = (id = '') => `<button type="button" class="boton-mapa" ${id ? `id="${id}"` : ''} data-mapa-iglesias>${ico('mapa')}Ver en el mapa</button>`;
const avisoDia = (esEspana) => { const e = esEspana && D.especial(new Date()); return e ? `<div class="aviso-dia">${ico('aviso')}<span>Hoy es ${esc(e)}. Las parroquias suelen cambiar el horario: confírmalo antes de ir.</span></div>` : ''; };
function avisoOrigen() {
  if (origen() || !muestraAvisoGps) return '';
  if (solicitudGps) return '<p class="intro" role="status">Buscando tu ubicación…</p>';
  if (!falloGps || (ruta() === 'inicio' && falloGps === zonaCerca.fallo)) return '';
  const reintentar = navigator.geolocation ? ' <button type="button" data-origen style="border:0;background:none;padding:0;color:var(--app);font:inherit;font-weight:750">Usar mi ubicación</button>' : '';
  return `<div class="aviso-dia aviso-origen">${ico('cerca')}<span>${esc(falloGps)}${reintentar}</span></div>`;
}
const V = {
  inicio() {
    const { lugar, estado, fallo, radio } = zonaCerca;
    if (!lugar && !estado) return `<section class="lectura-portada"><div class="rotulo-lectura">Iglesias a tu alrededor</div><div class="titulo-lectura"><h1>¿Dónde hay misa?</h1></div><p>La app busca las iglesias cercanas y te dice la próxima misa. Si no hay horario publicado, te da la dirección y el teléfono.</p>
      <div class="continuar"><button data-gps style="flex:1;width:auto;border-radius:50px;background:var(--ink);color:var(--paper);display:flex;align-items:center;justify-content:center;gap:11px;font:730 17px/1.3 var(--fu)">${ico('cerca')}Buscar cerca de mí</button></div></section>${fallo ? `<div class="aviso-dia">${ico('aviso')}<span>${esc(fallo)}</span></div>` : ''}<a class="acceso" href="#buscar" style="margin-top:22px">${ico('buscar')}<span><strong>Buscar iglesia o localidad</strong><small>Para un viaje o si no quieres dar tu ubicación</small></span>${ico('der')}</a>`;
    const L = lista(), punto = origenCerca(), conOrigen = !!punto;
    const aproximada = punto?.precision > 1000;
    const donde = conOrigen ? (aproximada ? 'según tu ubicación aproximada' : 'cerca de ti') : 'en tu última zona';
    const orden = conOrigen ? aj.orden : 'hora';
    if (estado === 'sitio' || (estado && !L.length)) return `<div class="vacio" role="status"><div class="gira"></div><p>${estado === 'sitio' ? 'Buscando dónde estás…' : 'Buscando iglesias…'}</p></div>`;
    // El horario encabeza la portada. El templo más cercano puede ser otro.
    const calidad = { personal: 0, publicado: 0, orientativo: 1, discrepa: 2 };
    const C = L.filter((p) => p.y).sort((a, b) => calidad[a.y.estado] - calidad[b.y.estado] || a.y.t - b.y.t || porDistancia(a, b)), m = C[0];
    const masCercana = conOrigen && !aproximada && !estado ? L[0] : null;
    const accesoCercana = masCercana && m !== masCercana
      ? `<button type="button" class="iglesia-cercana" data-p="${esc(masCercana.id)}" aria-haspopup="dialog">
          <span><small>Iglesia más cercana · ${dist(masCercana.k)}</small><strong>${esc(masCercana.n)}</strong></span>${ico('der')}
        </button>` : '';
    const avisoHorario = m?.y.estado === 'discrepa' ? 'Hay horarios distintos para ese día.' : m?.y.estado === 'orientativo' ? 'Consulta el horario con la parroquia.' : '';
    const rotulo = estado ? 'Comprobando horarios' : m?.y.estado === 'discrepa' ? 'Próximo horario por confirmar' : m?.y.estado === 'orientativo' ? 'Próximo horario orientativo' : m?.y.hueco ? 'Próximo horario disponible' : 'Próxima misa';
    const recorrido = m?.k == null ? '' : `<p>${m === masCercana ? 'Más cercana · ' : ''}A ${dist(m.k)} de ti${estimaViaje(m) ? ', ' + llega(m.k) : ''}.</p>`;
    const cab = m ? `<div class="rotulo-lectura">${rotulo} ${esc(donde)}</div><div class="titulo-lectura"><h1>${cuando(m.y)}, ${m.y.h}</h1></div><div class="referencia-lectura">${esc([m.n, m.v].filter(Boolean).join(' · '))}</div>${recorrido}${avisoHorario ? `<p>${avisoHorario}</p>` : ''}
      <div class="continuar"><a href="${esc(rutaA(m))}" target="_blank" rel="noopener">${ico('ruta')}Cómo llegar${ico('flecha')}</a>${m.tel ? `<a class="icono-solo" href="tel:${esc(nTel(m))}" aria-label="Llamar a la parroquia">${ico('tel')}</a>` : ''}<button data-p="${esc(m.id)}" aria-label="Ver el horario completo">${ico('info')}</button></div>`
      : `<div class="rotulo-lectura">Iglesias ${esc(donde)}</div><div class="titulo-lectura"><h1>${L.length ? 'Sin horario disponible' : 'Sin iglesias católicas encontradas'}</h1></div><p>${L.length ? 'Abre una iglesia para consultar su web o llamar.' : 'Prueba a buscar más lejos o por localidad.'}</p>`;
    return `<section class="lectura-portada">${cab}${accesoCercana}</section>` + avisoDia(L.some(p => p.pais === 'es')) + (fallo ? `<div class="aviso-dia">${ico('aviso')}<span>${esc(fallo)} <button data-gps style="border:0;background:none;padding:0;color:var(--app);font:inherit;font-weight:750">Reintentar</button></span></div>` : '') + `<div class="titulo-explorar"><h2>${L.length} ${L.length === 1 ? 'iglesia católica' : 'iglesias católicas'} ${conOrigen && !aproximada ? `en un radio de ${radio} km` : esc(donde)}</h2><button data-gps style="border:0;background:none;color:var(--app);font:700 14px/1.3 var(--fu);min-height:44px" ${estado ? 'disabled' : ''}>${estado ? 'Buscando…' : 'Actualizar'}</button></div>
      ${L.length ? avisoOrigen() : ''}
      <div class="seg" role="group" aria-label="Ordenar">${[['distancia', 'Por distancia'], ['hora', 'Por hora']].map(([k, t]) => `<button data-orden="${k}" class="${orden === k ? 'on' : ''}" aria-pressed="${orden === k}" ${k === 'distancia' && !conOrigen && solicitudGps ? 'disabled' : ''}>${t}</button>`).join('')}</div>
      ${L.length ? `<div class="list" style="overflow:hidden;margin-top:12px">${(orden === 'hora' ? [...L].sort(porHora) : L).map(p => fila(p, p === masCercana)).join('')}</div>` : ''}${radio < 50 ? `<button class="negro" data-lejos ${estado ? 'disabled' : ''}>${ico('buscar')}Buscar más lejos</button>` : ''}`;
  },
  buscar: () => `<div data-buscador><form class="sbox" data-buscador-campo role="search"><campo-buscador><input id="q" type="search" value="${esc(consulta.texto)}" placeholder="Iglesia o localidad" aria-label="Nombre de iglesia, localidad o dirección" autocomplete="off" enterkeyhint="search" maxlength="160"></campo-buscador><button type="submit" id="q-buscar">Buscar</button></form>
    <div data-buscador-resultados role="region" aria-label="Resultados de búsqueda">
    <p class="intro" id="qn" role="status" hidden></p>
    <div class="busqueda-mapa" hidden>${botonMapa('mapa-busqueda')}</div>
    <section class="busqueda-grupo" aria-labelledby="iq-titulo" hidden><h2 class="lh" id="iq-titulo">Iglesias católicas</h2><div class="list" id="iq"></div></section>
    <section class="busqueda-grupo" aria-labelledby="lq-titulo" hidden><h2 class="lh" id="lq-titulo">Localidades y direcciones</h2><div class="list" id="lq"></div></section>
    </div><button class="negro" data-gps>${ico('cerca')}Cerca de mí</button></div>`,
  mapa: () => `<section class="mapa-vista" aria-label="Mapa de iglesias católicas"><div data-lienzo class="mapa-canvas"></div>
    <div class="mapa-resumen"><strong data-zona-mapa hidden></strong><p data-estado-mapa role="status" hidden></p><p data-teselas-mapa role="status">Cargando mapa…</p><button class="boton-mapa" type="button" data-reintentar-mapa hidden>Reintentar</button></div>
    <div class="mapa-zoom cristal mandos" role="group" aria-label="Zoom del mapa" hidden><button type="button" data-acerca-mapa aria-label="Acercar">${ico('mas')}</button><button type="button" data-aleja-mapa aria-label="Alejar">${ico('menos')}</button></div>
    <div class="mapa-acciones cristal mandos"><button type="button" data-gps>${ico('cerca')}Cerca de mí</button><button type="button" data-centrar-mapa aria-label="Centrar mapa en las iglesias" hidden>${ico('centrar')}</button></div></section>`,
  guardadas() {
    const ahora = new Date(), punto = origen(), L = fichasGuardadas().map((p) => conHorarioVisible(p, ahora, punto));
    if (L.length) {
      const aviso = avisoOrigen();
      const activar = !punto && !aviso && navigator.geolocation ? '<button type="button" class="negro" data-origen>Usar mi ubicación</button>' : '';
      return `<div class="lh">Tus parroquias</div>${aviso}<div class="list" style="overflow:hidden">${L.map(p => fila(p)).join('')}</div>${activar}<p class="pie-ajustes">Se ven también sin conexión.</p>`;
    }
    return `<div class="vacio">${ico('marca')}<p>${guardadas.length ? 'Pendientes de confirmar como católicas' : 'Aún no hay parroquias guardadas.'}</p><p class="intro">${guardadas.length ? 'Vuelve a buscar en la localidad de la iglesia.' : 'Abre una iglesia y toca Guardar.'}</p></div>`;
  },
  ajustes: () => `<div class="em-menu em-ajustes"><section class="em-menu em-grupo"><h2>Opciones</h2><div class="em-lista">${[['mapa', 'Fondo y mapas', 'aa'], ['info', 'De dónde salen los horarios', 'fuentes'], ['actualizar', 'Buscar actualizaciones', 'version'], ['instalar', 'Instalación y uso sin conexión', 'instalar']].map(([i, t, a]) => `<button type="button" class="em-fila" data-hoja="${a}">${emi(i)}<span>${t}</span>${emi('der')}</button>`).join('')}<a class="em-fila" href="#misal">${emi('libro')}<span>Abrir el Misal</span>${emi('der')}</a></div></section><p class="em-pie">Versión ${VERSION}</p>
    <section class="em-menu em-grupo"><h2>Menús emergentes</h2><div class="em-lista"><label class="em-fila"><span>Desenfocar el fondo<small>Si lo desactivas, el fondo se oscurecerá.</small></span><input type="checkbox" role="switch" data-des ${aj.desenfoque ? 'checked' : ''} aria-label="Desenfocar el fondo"></label></div></section></div>`,
};
function misal(abre) { // un marco a pantalla completa, con el botón para volver
  let c = $('#misal'); if (!abre) { if (c) { c.remove(); raiz.style.overflow = ''; raiz.style.removeProperty('--cielo'); ponFondo(); } return; } if (c) return;
  $('dialog[open]')?.close(); c = document.createElement('section'); c.id = 'misal'; c.setAttribute('aria-label', 'Misal Romano');
  c.innerHTML = `<div class="vuelve"><button type="button">${ico('atras')}Misas cerca</button></div><iframe src="${MISAL}" title="Misal Romano" allow="autoplay; fullscreen; screen-wake-lock"></iframe>`;
  const de = vista || 'ajustes'; c.querySelector('button').onclick = () => { location.hash = de === 'inicio' || de === 'misal' ? '' : de; }; document.body.append(c); raiz.style.overflow = 'hidden';
  // La franja del reloj toma el color del Misal, también si allí se cambia el fondo.
  const mc = c.querySelector('iframe'), tono = () => { let t; try { t = mc.contentDocument.querySelector('meta[name=theme-color]').content; } catch {} if (!c.isConnected || !/^#[0-9a-f]{6}$/i.test(t || '')) return; raiz.style.setProperty('--cielo', t); $('meta[name=theme-color]').content = t; const [r, g, b] = [1, 3, 5].map((i) => parseInt(t.slice(i, i + 2), 16)); c.classList.toggle('oscuro', r * 0.3 + g * 0.6 + b * 0.1 < 120); };
  mc.onload = () => { tono(); try { const h = mc.contentDocument.head; new mc.contentWindow.MutationObserver(tono).observe(h, { subtree: true, childList: true, attributes: true, attributeFilter: ['content'] }); } catch {} };
}
function actualizaMapa() {
  if (!controladorMapa) return;
  const porConsulta = mapaDeBusqueda(), porNombre = porConsulta && !consulta.localidad;
  const zonaResultados = porConsulta ? zonaLocal : zonaCerca;
  const { lugar, estado, fallo } = zonaResultados;
  const puntos = (porConsulta ? resultadosDeConsulta() : lista())
    .filter(p => p.catolica && Number.isFinite(p.la) && Number.isFinite(p.lo));
  const ubicacion = origen();
  const aqui = porConsulta ? null : origenCerca();
  const zona = porConsulta ? consulta.texto : lugar ? (aqui ? 'Cerca de ti' : 'Última zona') : '';
  const centro = porNombre ? null : aqui || lugar;
  const clave = porNombre ? `nombre:${consulta.texto}` : lugar?.clave || (lugar ? `${lugar.la.toFixed(2)},${lugar.lo.toFixed(2)}` : 'sin-zona');
  let aviso = porNombre ? consulta.mensaje : fallo;
  if (!porNombre && estado === 'sitio') aviso = 'Buscando tu ubicación…';
  else if (!porNombre && estado) aviso = 'Buscando iglesias…';
  else if (!puntos.length && !aviso) aviso = zona ? 'No se han encontrado iglesias católicas.' : 'Usa tu ubicación o busca una iglesia o localidad.';
  for (const [selector, texto] of [['[data-zona-mapa]', zona], ['[data-estado-mapa]', aviso]]) {
    const nodo = $(selector);
    if (nodo.textContent !== texto) nodo.textContent = texto;
    nodo.hidden = !texto;
  }
  const botonGps = main.querySelector('[data-gps]');
  botonGps.disabled = !porConsulta && !!zonaCerca.estado;
  controladorMapa.actualiza({ puntos, centro, ubicacion, clave });
}

let pintado = '';
function pinta(paso) {
  if (ruta() === 'misal') return misal(true); misal(false);
  const v = ruta(), igual = v === vista && (v !== 'buscar' || main.dataset.desdeMapa === String(location.hash === '#buscar/mapa')), y = scrollY;
  if (v === 'mapa' && igual) { actualizaMapa(); return; }
  controladorMapa?.destruye(); controladorMapa = null;
  vista = v;
  const aa = '<button class="aa" data-hoja="aa" aria-label="Fondo y mapas" aria-haspopup="dialog">Aa</button>';
  const buscador = (href) => `<a class="buscar-cabecera" href="${href}" aria-label="Buscar iglesia o localidad">${ico('buscar')}</a>`;
  main.dataset.vista = v; main.innerHTML = pintado = V[v]();
  const desdeMapa = location.hash === '#buscar/mapa';
  main.dataset.desdeMapa = String(desdeMapa);
  $('.bar').innerHTML = v === 'inicio' ? `<a class="marca" href="#" aria-label="Misas cerca, inicio">${SIMBOLO}<span>Misas <b>cerca</b></span></a><div class="acciones">${aa}${buscador('#buscar')}</div>` : `<a class="back" href="${desdeMapa ? '#mapa' : '#'}" aria-label="${desdeMapa ? 'Volver al mapa' : 'Volver'}">${ico('atras')}</a><div class="bt">${TITULO[v]}</div><div class="acciones">${aa}${v === 'mapa' ? buscador('#buscar/mapa') : ''}</div>`;
  $('.tabs a[data-tab="mapa"]').hash = destinoMapa();
  Cristal.a(PEST.findIndex((p) => p[0] === v)); if (!igual) Cristal.grande();
  delete main.dataset.emPaso;
  if (paso && v !== 'mapa') { void main.offsetWidth; main.dataset.emPaso = paso; }
  scrollTo(0, igual ? y : 0);
  if (v === 'mapa') {
    controladorMapa = MapaIglesias.monta($('.mapa-vista'), p => abreP(p.id, p));
    actualizaMapa();
  }
  if (v === 'buscar') {
    const entrada = $('#q');
    entrada.oninput = () => {
      turnoConsulta++;
      consulta = { ...SIN_CONSULTA, texto: entrada.value };
      muestraConsulta();
    };
    $('.sbox').onsubmit = (e) => {
      e.preventDefault();
      const q = entrada.value.trim();
      if (q.length < 2 || consulta.pendiente) return;
      entrada.blur();
      buscaTexto(q);
    };
    muestraConsulta();
  }
}
addEventListener('hashchange', () => {
  pinta('tab');
  if (esVistaCerca()) actualizaCerca(ruta() === 'inicio');
  else if (!origen() && (mapaDeBusqueda() || consulta.localidad && ruta() === 'buscar' || ruta() === 'guardadas' && guardadas.length)) actualizaOrigen();
});

/* ---------- hojas ---------- */
function hoja(titulo, html, monta, { deslizable = false, clase = '', pie = '' } = {}) {
  $('dialog[open]')?.close(); const d = document.createElement('dialog'); d.className = 'em-menu em-hoja'; d.setAttribute('aria-labelledby', 'th');
  if (clase) d.classList.add(clase);
  const cabecera = `<div class="em-titulo"><h2 id="th" tabindex="-1">${esc(titulo)}</h2><button type="button" aria-label="Cerrar ventana" data-cierra>${emi('cerrar')}</button></div>`;
  const contenido = deslizable
    ? `<div class="ficha-cabecera"><button type="button" class="tirador-ficha" aria-label="Ampliar ficha" aria-expanded="false" aria-controls="contenido-ficha"></button>${cabecera}</div><div class="em-contenido" id="contenido-ficha">${html}</div>`
    : `${cabecera}<div class="em-contenido">${html}</div>`;
  d.innerHTML = `<span class="color-estado-dialogo" aria-hidden="true"></span><div class="em-superficie">${contenido}${pie}</div>`;
  if (deslizable) d.classList.add('ficha-iglesia');
  document.body.append(d); d.addEventListener('close', () => { d.remove(); if (!$('dialog[open]')) raiz.style.overflow = ''; }); d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-cierra]')) d.close(); });
  d.showModal(); d.querySelector('h2').focus({ preventScroll: true }); raiz.style.overflow = 'hidden';
  if (deslizable) arrastrarFicha(d);
  monta?.(d, (s) => d.querySelector(s)); return d;
}

function arrastrarFicha(dialogo) {
  const superficie = dialogo.querySelector('.em-superficie');
  const cabecera = dialogo.querySelector('.ficha-cabecera');
  const tirador = cabecera.querySelector('.tirador-ficha');
  const contenido = dialogo.querySelector('.em-contenido');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  const movil = () => tirador.getClientRects().length > 0;
  const ampliada = () => dialogo.hasAttribute('data-ampliada');
  let dedo, posiciones, animacion, destinoPendiente, fotograma = 0, omitirClic = false;

  function etiquetar() {
    const abierta = ampliada();
    const ampliable = posiciones ? posiciones.media - posiciones.arriba > 1 : contenido.scrollHeight > contenido.clientHeight + 1;
    tirador.setAttribute('aria-expanded', String(abierta));
    tirador.setAttribute('aria-label', abierta ? 'Reducir ficha' : ampliable ? 'Ampliar ficha' : 'Cerrar ficha');
  }
  const trasladar = (y) => `translate3d(0, ${y - posiciones.arriba}px, 0)`;
  function preparar() {
    const actual = superficie.getBoundingClientRect().top;
    animacion?.cancel(); animacion = null; destinoPendiente = null;
    if (!posiciones) {
      const abierta = ampliada(), scroll = contenido.scrollTop;
      dialogo.removeAttribute('data-ampliada');
      const media = superficie.getBoundingClientRect().top;
      dialogo.setAttribute('data-deslizando', '');
      const entera = superficie.getBoundingClientRect();
      posiciones = { arriba: entera.top, media, cierre: entera.bottom + 16 };
      dialogo.toggleAttribute('data-ampliada', abierta);
      contenido.scrollTop = scroll;
    }
    superficie.style.transform = trasladar(actual);
    return actual;
  }
  function fijar(destino) {
    if (destino === 'cierre') dialogo.close();
    animacion?.cancel(); animacion = null; destinoPendiente = null; posiciones = null;
    dialogo.toggleAttribute('data-ampliada', destino === 'arriba');
    dialogo.removeAttribute('data-deslizando');
    superficie.style.removeProperty('transform');
    if (dialogo.open) etiquetar();
  }
  function asentar(destino, desde) {
    const hasta = posiciones[destino], distancia = Math.abs(hasta - desde);
    if (reducir.matches || distancia < 1) return fijar(destino);
    destinoPendiente = destino;
    animacion = superficie.animate([
      { transform: trasladar(desde) }, { transform: trasladar(hasta) },
    ], { duration: Math.min(355, 210 + distancia * .55), easing: 'cubic-bezier(.24,.57,.34,1)', fill: 'both' });
    animacion.onfinish = () => fijar(destino);
  }

  function empezar(id, x, y, tiempo, desdeContenido = false) {
    if (dedo || !movil()) return false;
    omitirClic = false;
    dedo = { id, x, y, tiempo, ultimaY: y, velocidad: 0, desdeContenido, arrastra: false };
    return true;
  }
  function mover(x, y, tiempo) {
    const dy = y - dedo.y, dx = x - dedo.x;
    if (!dedo.arrastra) {
      if (Math.max(Math.abs(dy), Math.abs(dx)) < 5) return false;
      omitirClic = true;
      if (Math.abs(dx) >= Math.abs(dy) || (dedo.desdeContenido && dy < 0)) { dedo = null; return false; }
      const enMovimiento = !!animacion;
      dedo.inicio = preparar() - (enMovimiento ? dy : 0);
      dedo.arrastra = true;
    }
    const intervalo = Math.max(8, tiempo - dedo.tiempo);
    const velocidad = (y - dedo.ultimaY) / intervalo;
    dedo.velocidad = (dedo.velocidad + velocidad) / 2;
    dedo.ultimaY = y; dedo.tiempo = tiempo;
    dedo.posicion = Math.min(posiciones.cierre, Math.max(posiciones.arriba, dedo.inicio + dy));
    if (!fotograma) fotograma = requestAnimationFrame(() => {
      fotograma = 0;
      if (dedo?.arrastra) superficie.style.transform = trasladar(dedo.posicion);
    });
    return true;
  }
  function soltar(tiempo, cancelado = false) {
    const gesto = dedo; dedo = null;
    if (!gesto?.arrastra) return;
    cancelAnimationFrame(fotograma); fotograma = 0;
    const actual = superficie.getBoundingClientRect().top;
    const { arriba, media, cierre } = posiciones;
    const { posicion, velocidad } = gesto;
    const impulso = tiempo - gesto.tiempo < 85 ? Math.max(-105, Math.min(105, velocidad * 115)) : 0;
    const prevista = posicion + impulso;
    const distancia = Math.min(94, (media - arriba) / 2);
    let destino = ampliada() ? 'arriba' : 'media';
    if (!cancelado) {
      const umbral = ampliada() ? arriba + distancia : media - distancia;
      destino = media - arriba > 1 && prevista < umbral ? 'arriba' : 'media';
      if (posicion > media + 18 && prevista >= media + Math.min(108, (cierre - media) * .28)) destino = 'cierre';
    }
    asentar(destino, actual);
  }

  cabecera.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || dedo) return;
    omitirClic = false;
    if (!e.target.closest('[data-cierra]') && empezar(e.pointerId, e.clientX, e.clientY, e.timeStamp)) e.target.setPointerCapture(e.pointerId);
  });
  const esPuntero = (e) => dedo && !dedo.desdeContenido && e.pointerId === dedo.id;
  cabecera.addEventListener('pointermove', (e) => {
    if (esPuntero(e)) mover(e.clientX, e.clientY, e.timeStamp);
  });
  cabecera.addEventListener('pointerup', (e) => {
    if (esPuntero(e)) soltar(e.timeStamp);
  });
  for (const evento of ['pointercancel', 'lostpointercapture']) {
    cabecera.addEventListener(evento, (e) => { if (esPuntero(e)) soltar(e.timeStamp, true); });
  }

  // Desde el principio de la lista, tirar hacia abajo mueve la ficha.
  // El navegador sigue haciendo el scroll del contenido en los demás casos.
  contenido.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1 || contenido.scrollTop > 0 || e.target.closest('button, a')) return;
    const t = e.touches[0]; empezar(t.identifier, t.clientX, t.clientY, e.timeStamp, true);
  }, { passive: true });
  contenido.addEventListener('touchmove', (e) => {
    if (!dedo?.desdeContenido) return;
    if (!e.cancelable || e.touches.length !== 1) return soltar(e.timeStamp, true);
    const t = e.touches[0];
    if (mover(t.clientX, t.clientY, e.timeStamp)) e.preventDefault();
  }, { passive: false });
  for (const evento of ['touchend', 'touchcancel']) {
    contenido.addEventListener(evento, (e) => {
      if (dedo?.desdeContenido) soltar(e.timeStamp, evento === 'touchcancel');
    }, { passive: true });
  }
  function ajustarAlGirar() {
    dedo = null;
    cancelAnimationFrame(fotograma); fotograma = 0;
    fijar(destinoPendiente || (ampliada() ? 'arriba' : 'media'));
  }
  addEventListener('resize', ajustarAlGirar);
  dialogo.addEventListener('close', () => {
    removeEventListener('resize', ajustarAlGirar);
    cancelAnimationFrame(fotograma);
    animacion?.cancel();
  }, { once: true });
  cabecera.addEventListener('click', (e) => {
    if (!omitirClic || !e.detail) return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  tirador.addEventListener('focus', etiquetar);
  tirador.addEventListener('click', () => {
    if (destinoPendiente === 'cierre') return;
    const reducida = destinoPendiente ? destinoPendiente === 'media' : !ampliada();
    const actual = preparar();
    asentar(reducida ? (posiciones.media - posiciones.arriba > 1 ? 'arriba' : 'cierre') : 'media', actual);
  });
  etiquetar();
  if (movil() && !reducir.matches) asentar('media', preparar() + 38);
}
function filasHorario(p) {
  const dias = p.calendario?.dias?.slice(0, 7) || [];
  if (!dias.some(d => d.horas || d.estado === 'discrepa')) return '';
  return `<table class="tabla"><tbody>${dias.map(({ dia, horas, estado }, i) => {
    const hora = horas?.length ? horas.join(' · ') : horas ? 'Sin misa publicada para este día' : 'No consta';
    return `<tr${i === 0 ? ' class="es-hoy"' : ''}><th scope="row">${D.DIAS[dia.getUTCDay()]} ${dia.getUTCDate()}/${dia.getUTCMonth() + 1}</th><td${horas?.length ? '' : ' class="no"'}>${estado === 'discrepa' ? `${horas?.length ? esc(hora) + ' · ' : ''}Por confirmar` : esc(hora)}${estado === 'orientativo' && horas?.length ? '<small>Orientativo</small>' : ''}</td></tr>`;
  }).join('')}</tbody></table>`;
}
const esEnlaceEmber = (u) => /^https?:\/\/(?:ember\.dpgu\.me|ember-mass-times\.dpgu\.workers\.dev)(?:[/:?#]|$)/i.test(u || '');
const enlaceFuente = ({ fu, u }) => fu === 'Ember' || !/^https:\/\//i.test(u || '') || esEnlaceEmber(u) ? esc(fu) : `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(fu)}</a>`;
const fechaLectura = (f) => new Date(f).toLocaleDateString('es-ES');
function horariosConsultados(p) {
  if (p.mio) return `<p class="em-nota">Horario apuntado por ti el ${esc(fecha(p.cm))}.</p>`;
  const d = p.calendario?.dias?.find(x => x.estado === 'discrepa') ||
    p.x || p.calendario?.dias?.find(x => x.otras?.length);
  if (!d?.otras?.length) return '';
  const c = d.dia instanceof Date ? d.dia : p.calendario.dias[d.i].dia;
  const alternativas = d.otras;
  return `<section class="horarios-consultados"><h4>Horarios consultados para el ${c.getUTCDate()}/${c.getUTCMonth() + 1}</h4>
    <ul>${alternativas.map(({ fuente, horas, edad, parcial }) => `<li>${enlaceFuente(fuente)} · ${esc(horas.length ? horas.join(' · ') : 'Indica que no hay misa')}${parcial ? ' · horario parcial' : ''}${edad > 365 ? ' · publicación antigua' : ''}${fuente.c ? `<small>Fecha indicada por la fuente ${esc(fecha(fuente.c))}</small>` : ''}${fuente.consultada ? `<small>Consultado el ${esc(fechaLectura(fuente.consultada))}</small>` : ''}</li>`).join('')}</ul></section>`;
}
function horarioFicha(p, tb, pendiente = false, incompleta = false) {
  const cita = p.x;
  const hoy = p.calendario?.dias?.[0];
  const diverge = hoy?.estado === 'discrepa' || cita?.estado === 'discrepa';
  const rotulo = cita?.estado === 'orientativo' ? 'Horario orientativo' : cita?.hueco ? 'Próximo horario disponible' : 'Próximo horario publicado';
  const proxima = cita && (cita.estado !== 'discrepa' || !diverge)
    ? `<p class="em-nota"><b>${rotulo}</b><br>${cuando(cita)}, ${esc(cita.h)}</p>` : '';
  const contraste = diverge ? '<p class="em-nota"><b>Horario por confirmar.</b> Las fuentes publican horas distintas para el mismo día.</p>' : '';
  const sin = tb ? '' : !pendiente ? `<p class="em-nota">No hay un horario verificable en las fuentes disponibles. ${p.tel ? 'Puedes llamar a la parroquia.' : ''}</p>` : '';
  const estadoFuentes = pendiente ? '<p class="em-nota">Consultando horarios de esta iglesia…</p>' :
    incompleta ? '<p class="em-nota">Algunas fuentes no han respondido.</p>' : '';
  return { titulo: 'Misas', contenido: `${proxima}${contraste}${tb}${sin}${estadoFuentes}${horariosConsultados(p)}` };
}

function abreP(id, seleccionada = null) {
  let p = buscaP(id) || seleccionada; if (!p) return;
  p = conHorarioVisible(p);
  const tb = filasHorario(p), es = guardadas.some((g) => tieneId(p, g.id));
  const resultado = p;
  const pendiente = !p.mio && navigator.onLine !== false && !consultasDeFicha.has(p.id);
  const horario = horarioFicha(p, tb, pendiente);
  hoja(p.n, `<p class="dir"><span data-dir>${esc(p.d || (p.v ? p.v : 'Buscando la dirección…'))}</span>${p.tel ? `<small>Teléfono ${esc(p.tel)}</small>` : '<small>Teléfono: no consta</small>'}${p.k != null ? `<small>A ${dist(p.k)} de ti</small>` : ''}${p.sin ? '<small>El mapa no indica si es católica.</small>' : ''}</p>
    <div class="tres"><a data-ruta href="${esc(rutaA(p))}" target="_blank" rel="noopener">${emi('ruta')}Cómo llegar</a>${p.tel ? `<a href="tel:${esc(nTel(p))}">${emi('tel')}Llamar</a>` : `<a href="${esc(enMapa(p))}" target="_blank" rel="noopener">${emi('tel')}Buscar teléfono</a>`}<button type="button" data-guarda aria-pressed="${es}">${emi('marca')}<span>${es ? 'Guardada' : 'Guardar'}</span></button></div>
    <h3 data-titulo-horario>${horario.titulo}</h3><div data-horario-ficha aria-live="polite">${horario.contenido}</div>
    <a class="em-enlace" href="${esc(enRed(p))}" target="_blank" rel="noopener">Buscar el horario en internet${emi('der')}</a>${p.web && !esEnlaceEmber(p.web) ? `<a class="em-enlace" href="${esc(p.web)}" target="_blank" rel="noopener">Web de la parroquia${emi('der')}</a>` : ''}<button type="button" class="em-enlace" data-edita>${tb ? 'Corregir el horario' : 'Apuntar el horario'}${emi('lapiz')}</button>`, async (d, q) => {
    q('[data-guarda]').onclick = (e) => { const b = e.currentTarget, i = guardadas.findIndex((g) => tieneId(p, g.id)); if (i >= 0) guardadas.splice(i, 1); else { const { k, x, y, calendario, discrepan, mio, cm, miId, ...g } = p; guardadas.push(g); } guarda('guardadas', guardadas); b.setAttribute('aria-pressed', i < 0); b.lastChild.textContent = i < 0 ? 'Guardada' : 'Guardar'; if (vista === 'guardadas') pinta(); };
    q('[data-edita]').onclick = () => edita(p);
    q('[data-ruta]').onclick = (e) => { e.currentTarget.href = rutaA(p); };
    if (pendiente) compruebaHorario(resultado).then(({ templos, incompleta }) => {
      const actual = D.completaTemplo(resultado, templos);
      if (D.conHorario(actual)) {
        if (consultasDeFicha.size >= 24) consultasDeFicha.delete(consultasDeFicha.keys().next().value);
        consultasDeFicha.set(resultado.id, { templo: actual, fecha: Date.now() });
        d.addEventListener('close', repintaDistancias, { once: true });
      }
      if (!d.open) return;
      p = conHorarioVisible(actual);
      const tabla = filasHorario(p);
      const horario = horarioFicha(p, tabla, false, incompleta);
      q('[data-titulo-horario]').textContent = horario.titulo;
      q('[data-horario-ficha]').innerHTML = horario.contenido;
      q('[data-edita]').firstChild.textContent = tabla ? 'Corregir el horario' : 'Apuntar el horario';
    });
    if (!p.d) { const c = lee('dir', {}); let t = c[id]; if (!t) try { const a = (await pideNominatim('reverse', { format: 'jsonv2', zoom: 18, 'accept-language': 'es', lat: p.la, lon: p.lo })).address || {}, v = a.village || a.town || a.city || a.municipality || ''; t = [[a.road || a.pedestrian || a.square, a.house_number].filter(Boolean).join(', '), [a.postcode, v].filter(Boolean).join(' ')].filter(Boolean).join(', '); if (t) { c[id] = t; guarda('dir', c); } } catch {} const s = q('[data-dir]'); if (s) s.textContent = t ? t + ' (aproximada)' : p.v || 'Dirección: no consta'; }
  }, { deslizable: true });
}
function ajustaVentanaHorario(dialogo, contenido) {
  const visual = window.visualViewport;
  const escucha = new AbortController();
  const opciones = { signal: escucha.signal };
  let fotograma = 0, altoAnterior = 0, mostrarCampo = false;

  function mide() {
    fotograma = 0;
    const alto = Math.floor(visual?.height || innerHeight);
    const hueco = Math.max(0, Math.ceil(innerHeight - alto - (visual?.offsetTop || 0)));
    dialogo.style.setProperty('--horario-vista', `${alto}px`);
    dialogo.style.setProperty('--horario-hueco', `${hueco}px`);
    const ajustarCampo = mostrarCampo || alto < altoAnterior;
    altoAnterior = alto;
    mostrarCampo = false;
    if (!ajustarCampo) return;

    const entrada = contenido.querySelector('input:focus');
    if (!entrada) return;
    const campo = entrada.getBoundingClientRect();
    const zona = contenido.getBoundingClientRect();
    const margen = 8;
    if (campo.top < zona.top + margen) contenido.scrollTop += campo.top - zona.top - margen;
    else if (campo.bottom > zona.bottom - margen) contenido.scrollTop += campo.bottom - zona.bottom + margen;
  }
  function programa() {
    if (!fotograma) fotograma = requestAnimationFrame(mide);
  }
  function revelaCampo() {
    mostrarCampo = true;
    programa();
  }
  visual?.addEventListener('resize', programa, opciones);
  visual?.addEventListener('scroll', programa, opciones);
  window.addEventListener('resize', programa, opciones);
  contenido.addEventListener('focusin', revelaCampo, opciones);
  dialogo.addEventListener('close', () => {
    escucha.abort();
    cancelAnimationFrame(fotograma);
  }, { once: true });
  mide();
  return revelaCampo;
}

function edita(p) {
  const id = p.miId || p.id, orden = [1, 2, 3, 4, 5, 6, 0];
  const t = p.mio || Object.fromEntries((p.calendario?.dias || []).slice(0, 7).filter(d => d.estado === 'publicado').map(({ dia, horas }) => [dia.getUTCDay(), horas]));
  const formulario = `<form id="formulario-horario">
    <p class="em-nota horario-ayuda">${esc(p.n)}. Escribe las horas separadas por comas, por ejemplo 10:30, 19:30. Deja vacío el día sin misa.</p>
    ${orden.map(i => `<label class="campo"><span>${i ? D.DIAS[i] : 'Domingo y festivos'}</span><input data-dia="${i}" value="${esc((t[i] || []).join(', '))}" autocomplete="off" enterkeyhint="next" placeholder="Sin misa"></label>`).join('')}
    <button type="button" class="em-enlace" data-copia>Repetir el lunes hasta el viernes</button>
    <label class="campo"><span>Teléfono</span><input data-tel type="tel" value="${esc(p.tel || '')}" autocomplete="off" enterkeyhint="done"></label>
    <p class="em-nota">Se guarda solo en este dispositivo.</p>
    ${mios[id] ? '<button type="button" class="em-enlace" data-borra>Quitar mi horario</button>' : ''}
  </form>`;
  const pie = `<div class="horario-acciones">
    <p class="em-nota" role="status" data-m hidden></p>
    <button type="submit" class="em-principal" form="formulario-horario">Guardar</button>
  </div>`;
  hoja('Horario de misas', formulario, (d, q) => {
    const form = q('#formulario-horario');
    const campos = Array.from(form.querySelectorAll('input'));
    const mensaje = q('[data-m]');
    const revelaCampo = ajustaVentanaHorario(d, q('.em-contenido'));
    const avisa = texto => { mensaje.textContent = texto; mensaje.hidden = !texto; };

    form.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.isComposing || !campos.includes(e.target)) return;
      e.preventDefault();
      const siguiente = campos[campos.indexOf(e.target) + 1];
      if (siguiente) siguiente.focus({ preventScroll: true });
      else e.target.blur();
    });
    form.addEventListener('input', ({ target }) => {
      if (!target.matches('[aria-invalid]')) return;
      target.removeAttribute('aria-invalid');
      avisa('');
    });
    q('[data-copia]').onclick = () => {
      for (const i of [2, 3, 4, 5]) q(`[data-dia="${i}"]`).value = q('[data-dia="1"]').value;
    };

    function aplica(cambios) {
      if (!guarda('mios', cambios)) { avisa('No se ha podido guardar en este dispositivo.'); return; }
      mios = cambios;
      d.close();
      pinta();
      abreP(p.id);
    }
    form.onsubmit = e => {
      e.preventDefault();
      const horarios = {};
      let invalido;
      for (const i of orden) {
        const entrada = q(`[data-dia="${i}"]`);
        horarios[i] = D.horas(entrada.value);
        entrada.removeAttribute('aria-invalid');
        if (entrada.value.trim() && !horarios[i].length) invalido ||= entrada;
      }
      if (invalido) {
        invalido.setAttribute('aria-invalid', 'true');
        avisa('Hay una hora que no se entiende. Escríbela así: 19:30');
        invalido.focus({ preventScroll: true });
        revelaCampo();
        return;
      }
      const fecha = new Date(), tel = q('[data-tel]').value.trim();
      const hayHoras = orden.some(i => horarios[i].length);
      const cambios = { ...mios };
      if (hayHoras || tel) {
        cambios[id] = { ...(hayHoras ? { t: horarios } : {}), tel, c: `${fecha.getFullYear()}-${fecha.getMonth() + 1}-${fecha.getDate()}` };
      } else delete cambios[id];
      aplica(cambios);
    };
    q('[data-borra]')?.addEventListener('click', () => {
      const cambios = { ...mios };
      delete cambios[id];
      aplica(cambios);
    });
  }, { clase: 'edicion-horario', pie });
}
const selector = (n, tit, v, L) => `<div class="em-selector" role="group" aria-label="${tit}" data-s="${n}">${L.map(([x, t]) => `<button type="button" data-v="${x}" aria-pressed="${x === v}">${t}</button>`).join('')}</div>`;

// El mensaje y su espaciado se cargan desde el mismo archivo.
const opcionesVersion = { nombre: 'Misas cerca', version: VERSION, mensaje: 'INSTALAR' };
const abrirVersion = () => import('./actualizaciones.js').then(({ abrirActualizaciones }) => {
  abrirActualizaciones({ ...opcionesVersion, registro: reg });
}).catch(() => hoja('Actualizaciones', '<p class="em-nota" role="status">No se pudo comprobar la versión. Revisa la conexión.</p>'));

const H = {
  aa: () => hoja('Fondo y mapas', `<h3>Fondo</h3><div class="em-fondos" role="group" aria-label="Fondo">${[['auto', 'Auto'], ['blanco', 'Blanco'], ['claro', 'Claro'], ['noche', 'Noche']].map(([f, t]) => `<button type="button" data-f="${f}"><span aria-hidden="true" data-muestra="${f}"></span>${t}</button>`).join('')}</div><h3>Abrir «Cómo llegar» con</h3>${selector('mapas', 'Mapas', aj.mapas, [['auto', 'Auto'], ['apple', 'Apple'], ['google', 'Google']])}<button type="button" class="em-principal" data-cierra>Listo</button>`, (d) => {
    const m = () => d.querySelectorAll('[data-f]').forEach((b) => { const s = b.dataset.f === aj.fondo; b.setAttribute('aria-pressed', s); b.firstChild.innerHTML = s ? emi('visto') : 'Aa'; }); m();
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-f],[data-v]'); if (!b) return; if (b.dataset.f) { aj.fondo = b.dataset.f; m(); } else { aj.mapas = b.dataset.v; [...b.parentNode.children].forEach((x) => x.setAttribute('aria-pressed', x === b)); } guarda('ajustes', aj); ponFondo(); }); d.addEventListener('close', () => pinta()); }),
  fuentes: () => hoja('De dónde salen los horarios', `<h3>Parroquias y diócesis</h3><p class="em-nota">La app contrasta los horarios por iglesia y por día. Tiene en cuenta la vigencia, la fecha publicada y las diferencias entre fuentes. La lectura automática de Toledo se actualiza a partir del directorio de la Archidiócesis. Las webs parroquiales compatibles se consultan al buscar. Las fichas indican qué horarios se han podido comparar.</p><h3>Ember y OpenStreetMap</h3><p class="em-nota"><a href="https://ember.dpgu.me/app/" target="_blank" rel="noopener">Ember</a> aporta horarios de misa. OpenStreetMap aporta ubicaciones y, cuando están publicados, horarios orientativos.</p><p class="em-nota">© colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL).</p><h3>Tu ubicación</h3><p class="em-nota">Las distancias se calculan en este dispositivo. Al buscar cerca de ti se consulta a los proveedores con tu ubicación redondeada a unos 100 metros. Al buscar por localidad los proveedores reciben la zona elegida. <a href="https://operations.osmfoundation.org/policies/nominatim/" target="_blank" rel="noopener">Nominatim</a> consulta nombres, localidades y direcciones cuando pulsas Buscar.</p><h3>Tu horario</h3><p class="em-nota">Puedes apuntar un horario para consultarlo en este dispositivo.</p><button type="button" class="em-principal" data-cierra>Listo</button>`),
  instalar: () => hoja('Instalación y uso sin conexión', `<h3>En iPhone y iPad</h3><p class="em-nota">Abre esta página en Safari, toca Compartir y elige «Añadir a pantalla de inicio».</p><h3>En Android</h3><p class="em-nota">En el menú de Chrome, elige «Instalar aplicación».</p><h3>Sin conexión</h3><p class="em-nota">Puedes consultar la última zona cercana, la última localidad buscada y tus parroquias guardadas. Para buscar en otro sitio hace falta internet.</p><button type="button" class="em-principal" data-cierra>Listo</button>`),
  version: abrirVersion,
};
document.addEventListener('click', (e) => {
  const x = e.target.closest('[data-gps],[data-origen],[data-lejos],[data-orden],[data-p],[data-hoja],[data-sitio],[data-mapa-iglesias]'); if (!x || x.closest('dialog')) return; const d = x.dataset;
  if ('mapaIglesias' in d) ve('mapa');
  else if ('gps' in d) localiza();
  else if ('origen' in d) esVistaCerca() ? localiza() : actualizaOrigen({ solicitar: true });
  else if ('lejos' in d) localiza(false, { 5: 12, 12: 25 }[zonaCerca.radio] || 50);
  else if (d.orden) {
    aj.orden = d.orden;
    guarda('ajustes', aj);
    if (d.orden === 'hora') muestraAvisoGps = false;
    if (d.orden === 'distancia' && !origenCerca()) localiza();
    else pinta();
  } else if (d.p) abreP(d.p); else if (d.hoja) H[d.hoja](); else if ('sitio' in d && consulta.lugares[Number(d.sitio)]) {
    seleccionaLocalidad(consulta.lugares[Number(d.sitio)].lugar);
  }
});
document.addEventListener('change', (e) => { if (e.target.matches('[data-des]')) { aj.desenfoque = e.target.checked; guarda('ajustes', aj); ponFondo(); } });

// Evita el zoom de página de WebKit. Leaflet sigue recibiendo los gestos táctiles.
for (const evento of ['gesturestart', 'gesturechange']) {
  document.addEventListener(evento, (e) => e.preventDefault(), { passive: false });
}

/* ---------- fondo, versión y arranque ---------- */
const oscuro = matchMedia('(prefers-color-scheme: dark)');
function ponFondo() { const f = aj.fondo === 'auto' ? (oscuro.matches ? 'noche' : 'blanco') : aj.fondo; raiz.classList.remove('blanco', 'claro', 'noche'); raiz.classList.add(f); raiz.toggleAttribute('data-em-desenfoque', !!aj.desenfoque); $('meta[name=color-scheme]').content = f === 'noche' ? 'dark' : 'light'; if (!$('#misal')) $('meta[name=theme-color]').content = { noche: '#12302f', claro: '#e3efe4', blanco: '#dff4f2' }[f]; }
// Al salir, iOS fotografía la app en claro y en oscuro. Solo cuenta el tema que queda con la app a la vista.
let oscuroPuesto = oscuro.matches, esperaFondo = 0;
function revisaFondo() {
  clearTimeout(esperaFondo);
  if (document.hidden) return;
  esperaFondo = setTimeout(() => {
    if (document.hidden || oscuro.matches === oscuroPuesto) return;
    oscuroPuesto = oscuro.matches;
    const fijo = document.createElement('style'); fijo.textContent = '*,*::before,*::after{transition:none!important}';
    document.head.append(fijo); ponFondo(); setTimeout(() => fijo.remove(), 200);
  }, 120);
}
oscuro.addEventListener('change', revisaFondo);
document.addEventListener('visibilitychange', revisaFondo);
let reg = null;
if ('serviceWorker' in navigator && isSecureContext) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(async registro => {
    reg = registro;
    const { vigilarActualizaciones } = await import('./actualizaciones.js');
    vigilarActualizaciones(registro, opcionesVersion);
  }).catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  // Rehacer la página solo si ha cambiado algo: volver a crear los botones se ve como un parpadeo.
  if (!$('dialog[open]') && vista !== 'buscar' && (!V[vista] || V[vista]() !== pintado)) pinta();
  if (esVistaCerca()) actualizaCerca(true);
  else actualizaOrigen({ forzar: true });
});
setInterval(() => {
  if (document.hidden || zonaCerca.estado || vista !== 'inicio' || !zonaCerca.lugar || $('dialog[open]')) return;
  pinta();
  if (!origenCerca()) actualizaCerca();
}, 6e4);
Cristal.monta(PEST.map(([k, n, t]) => `<a href="#${k === 'inicio' ? '' : k}" data-tab="${k}" draggable="false">${ico(n)}<span>${t}</span></a>`).join(''), (i) => ve(PEST[i][0]));
ponFondo();
queueMicrotask(() => {
  if (ruta() !== 'buscar' || vista !== 'buscar') pinta();
  if (esVistaCerca()) localiza(true);
  else actualizaOrigen({ solicitar: true });
  setTimeout(() => { $('#marca-inicial')?.classList.add('salida'); setTimeout(() => $('#marca-inicial')?.remove(), 390); }, Math.max(0, 800 - (performance.now() - (window.comienzo || 0))));
});
})();

(() => {
// Con el teclado abierto, el iPhone mueve la ventana entera en vez de la lista y parece atascada.
// Como en las apps del sistema: al arrastrar, el buscador suelta el teclado y la lista se desplaza.
const esBuscador = e => e?.matches?.('input,textarea') && !e.closest('campo-buscador') &&
  (e.type === 'search' || e.enterKeyHint === 'search' || !!e.closest('[role=search]'));
let inicio = null;
addEventListener('touchstart', e => {
  const campo = document.activeElement, t = e.touches[0];
  inicio = e.touches.length === 1 && esBuscador(campo) ? { x: t.clientX, y: t.clientY, a: e.timeStamp, dentro: e.target === campo } : null;
}, { capture: true, passive: true });
addEventListener('touchmove', e => {
  if (!inicio) return;
  const t = e.touches[0], dx = Math.abs(t.clientX - inicio.x), dy = Math.abs(t.clientY - inicio.y);
  if (Math.max(dx, dy) < 9) return;
  // Dentro del campo, un gesto lento o de lado mueve el cursor.
  const cerrar = dy > dx && !(inicio.dentro && e.timeStamp - inicio.a > 350);
  inicio = null;
  if (cerrar && esBuscador(document.activeElement)) document.activeElement.blur();
}, { capture: true, passive: true });
})();
(() => {
// Con una ventana o un buscador abiertos, la página de detrás no se mueve. El iPhone le pasa
// el gesto cuando lo que se toca no puede desplazarse más en ese sentido.
const CAPAS = 'dialog[open],.pantalla-busqueda,.bq-activa,#misal';
const capaAbierta = nodo => {
  const capas = [...document.querySelectorAll(CAPAS)].filter(c => c.getClientRects().length);
  // La última ventana modal queda por encima de todo lo demás.
  return capas.filter(c => c.matches('dialog')).pop() || capas.find(c => c.contains(nodo));
};
function puedeMoverse(nodo, capa, dx, dy) {
  const vertical = Math.abs(dy) >= Math.abs(dx), d = vertical ? dy : dx;
  for (let n = nodo; n && capa.contains(n); n = n.parentElement) {
    const queda = vertical ? n.scrollHeight - n.clientHeight : n.scrollWidth - n.clientWidth;
    if (queda < 2) continue;
    const e = getComputedStyle(n);
    if (!/auto|scroll/.test(vertical ? e.overflowY : e.overflowX)) continue;
    const s = vertical ? n.scrollTop : n.scrollLeft;
    if (d > 0 ? s > 0 : s < queda - 1) return true;
  }
  return false;
}
let gesto = null;
addEventListener('touchstart', e => {
  const t = e.touches[0], nodo = e.target, capa = e.touches.length === 1 && nodo.closest && capaAbierta(nodo);
  gesto = capa && !nodo.closest('input[type=range]')
    ? { x: t.clientX, y: t.clientY, a: e.timeStamp, nodo, capa, campo: nodo === document.activeElement && nodo.matches('input,textarea') } : null;
}, { capture: true, passive: true });
addEventListener('touchmove', e => {
  if (!gesto) return;
  const t = e.touches[0], dx = t.clientX - gesto.x, dy = t.clientY - gesto.y;
  if (!dx && !dy) return;
  // Mantener pulsado el campo mueve el cursor.
  if (gesto.campo && e.timeStamp - gesto.a > 350 || puedeMoverse(gesto.nodo, gesto.capa, dx, dy)) gesto = null;
  else if (e.cancelable) e.preventDefault();
}, { capture: true, passive: false });
})();
