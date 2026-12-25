(() => {
const VERSION = '1.2.2', D = Datos;
const $ = (s) => document.querySelector(s), raiz = document.documentElement, main = $('main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem('misas:' + k)) ?? d; } catch { return d; } };
const guarda = (k, v) => { try { localStorage.setItem('misas:' + k, JSON.stringify(v)); return true; } catch { return false; } };
const T = {
  cerca: 'M12 22s7-6.500 7-12.500A7 7 0 0 0 5 9.500C5 15.500 12 22 12 22zM14.500 9.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z', iglesia: 'M12 2v6M9.500 4.500h5M4 21V13l8-5 8 5v8zM10 21v-4a2 2 0 0 1 4 0v4',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.300-4.300', marca: 'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z', rueda: 'M9 4l1-2h4l1 2 2 1 2-.7 2 2.800-.9 2 1 2 1.400.7v3l-2 .7-1 2 .3 2-3 1.700L15 20l-2 .8-.8 1.200H9l-1-2-2-1-1.600.1L2 16l1-2-1-2V9l2-.7 1-2-.2-2L7 3z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  atras: 'M15 18l-6-6 6-6', der: 'M9 18l6-6-6-6', cerrar: 'M6 6l12 12M6 18L18 6', visto: 'M4 13l5 5L20 6', actualizar: 'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 4a9 9 0 0 1-16 5l-2-3m0 6v-6h6', instalar: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  ruta: 'M12 2l10 10-10 10L2 12zM9 14v-2.500h6M13 9l2.500 2.500L13 14', tel: 'M21 16.500v3a2 2 0 0 1-2.200 2A18 18 0 0 1 2.500 5.200 2 2 0 0 1 4.500 3h3l1.700 4.500L7.300 9a14 14 0 0 0 7.700 7.700l1.500-1.900z', lapiz: 'M4 20h4L20 8l-4-4L4 16zM14 6l4 4', aviso: 'M12 3L2 20h20zM12 10v4M12 17v.1', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.1', libro: 'M5 19a2 2 0 0 1 2-2h12V3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12M18 17v4', mapa: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14', web: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', flecha: 'M4 12h16m-7-7 7 7-7 7',
};
const ico = (n, lleno) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico${lleno ? ' lleno' : ''}"><path d="${T[n]}"/></svg>`, emi = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="em-icono"><path d="${T[n]}"/></svg>`;
const SIMBOLO = '<svg class="simbolo" viewBox="-62 -50 124 100" aria-hidden="true"><path d="M-36 42V8L0-16 36 8V42ZM-9 42V26a9 9 0 0 1 18 0V42" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0-46V-22M-9-37H9" fill="none" stroke="var(--gold)" stroke-width="8" stroke-linecap="round"/></svg>';
let aj = { fondo: 'auto', desenfoque: true, mapas: 'auto', orden: 'distancia', ...lee('ajustes', {}) };
let fijas = [], lugar = lee('lugar', null), crudas = lee('mapa', []), radio = lee('radio', 0), estado = '', fallo = '', turno = 0;
const MISAL = '../MisalRomano/react/v2/'; // mismo servidor: se abre dentro de esta app
let guardadas = lee('guardadas', []), mios = lee('mios', {});

/* ---------- textos ---------- */
const dist = (k) => k < 0.95 ? `${Math.max(50, Math.round(k * 20) * 50)} m` : `${k.toFixed(k < 10 ? 1 : 0).replace('.', ',')} km`;
const cuando = (x) => x.i === 0 ? 'Hoy' : x.i === 1 ? 'Mañana' : D.DIAS[x.t.getDay()];
const fecha = (s) => { const [a, m, d] = String(s).split('-'); return d ? `${+d}/${+m}/${a}` : s; };
const llega = (k) => { const v = D.viaje(k); return `unos ${v.min} min ${v.pie ? 'andando' : 'en coche'}`; };
const nTel = (t) => { const n = t.replace(/[^\d+]/g, ''); return /^[6789]\d{8}$/.test(n) ? '+34' + n : n; };
function rutaA(p) { const q = p.fija ? p.d : `${p.la},${p.lo}`, apple = aj.mapas === 'apple' || (aj.mapas === 'auto' && /iPhone|iPad|Macintosh/.test(navigator.userAgent)); return apple ? `https://maps.apple.com/?daddr=${encodeURIComponent(q)}` : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`; }
const enMapa = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.n, p.d || p.v || `${p.la},${p.lo}`].join(', '))}`;
const enRed = (p) => `https://www.google.com/search?q=${encodeURIComponent(`horario de misas ${p.n} ${p.v || p.d || lugar?.n || ''}`.trim())}`;

/* ---------- la lista ---------- */
function con(p) { const m = mios[p.id], q = { ...p }; if (m) { if (m.t) q.mio = m.t; if (m.tel) q.tel = m.tel; q.cm = m.c; } return q; }
function lista() {
  if (!lugar) return []; const ya = new Date(), R = radio || 5;
  return D.une(crudas, fijas.map((f) => ({ ...f, fija: 1 })), lugar, R).map((p) => { const q = con(p); q.k = D.km(lugar, q); q.x = D.proxima(q, ya); q.y = D.proxima(q, ya, D.viaje(q.k).min); return q; }).sort((a, b) => a.k - b.k).slice(0, 60);
}
const buscaP = (id) => { const p = lista().find((x) => x.id === id) || guardadas.map(con).find((x) => x.id === id); if (p && lugar && p.k == null) p.k = D.km(lugar, p); return p; };

/* ---------- mapa abierto: OpenStreetMap ---------- */
const SERVIDORES = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];
async function pide(url, op = {}, seg = 18, c = new AbortController()) { const t = setTimeout(() => c.abort(), seg * 1000); try { const r = await fetch(url, { ...op, signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } }
async function iglesias(l, r) { // el sitio se manda redondeado a unos 100 m
  const q = `[out:json][timeout:15];nwr[amenity=place_of_worship][religion=christian](around:${r * 1000},${l.la.toFixed(3)},${l.lo.toFixed(3)});out center tags 400;`, C = [];
  // Si el primer servidor falla o tarda más de 4 segundos, se pregunta también al segundo. Vale la primera respuesta.
  const uno = async (s) => { const c = new AbortController(); C.push(c); const j = await pide(s, { method: 'POST', body: new URLSearchParams({ data: q }) }, 25, c); if (j.remark && !j.elements?.length) throw new Error(j.remark); return j.elements || []; };
  const a = uno(SERVIDORES[0]), b = new Promise((s, n) => { let ya = false; const va = () => { if (!ya) { ya = true; uno(SERVIDORES[1]).then(s, n); } }, t = setTimeout(va, 4000); a.then(() => { clearTimeout(t); ya = true; }, va); });
  try { return await Promise.any([a, b]); } finally { C.forEach((c) => c.abort()); }
}
async function carga(l, r0) {
  const n = ++turno, mismo = lugar && D.km(lugar, l) < 2; lugar = l; guarda('lugar', l); if (!mismo) crudas = []; estado = 'busca'; fallo = ''; radio = r0 || radio || 5; pinta();
  try {
    let R = r0 || 5, L; for (;;) { L = await iglesias(l, R); if (n !== turno) return; radio = R; crudas = L; if (r0 || R >= 25 || lista().length >= 6) break; R = R === 5 ? 12 : 25; }
    guarda('mapa', L); guarda('radio', radio);
  } catch { if (n !== turno) return; fallo = navigator.onLine === false ? 'Estás sin conexión.' : 'El mapa de iglesias no responde ahora.'; fallo += lista().length ? ' Se muestra lo que ya estaba en la app.' : ' Prueba otra vez en un momento.'; }
  estado = ''; pinta();
}
function localiza() {
  if (!navigator.geolocation) { fallo = 'Este navegador no da la ubicación. Busca por pueblo o ciudad.'; return pinta(); }
  const n = ++turno; estado = 'sitio'; fallo = ''; if (ruta() !== 'inicio') ve('inicio'); else pinta();
  navigator.geolocation.getCurrentPosition(({ coords: c }) => { if (n !== turno) return; guarda('gps', true); carga({ la: c.latitude, lo: c.longitude, n: '', gps: true }); },
    (e) => { if (n !== turno) return; estado = ''; fallo = e.code === 1 ? 'La app no tiene permiso para ver tu ubicación. Dáselo en los ajustes del móvil, en Privacidad → Localización, o busca por pueblo.' : 'No se ha podido encontrar tu ubicación. Prueba otra vez o busca por pueblo.'; pinta(); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
}
let tn = 0;
async function buscaPueblo(q) {
  const n = ++tn, c = $('#lq'), m = $('#qn'); m.textContent = 'Buscando…'; c.hidden = true;
  try { const L = await pide(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=es&q=${encodeURIComponent(q)}`); if (n !== tn || !c.isConnected) return;
    m.textContent = L.length ? 'Elige el sitio.' : 'No se ha encontrado. Prueba a añadir la provincia.'; c.hidden = !L.length;
    c.innerHTML = L.map((x) => { const [a, ...b] = x.display_name.split(', '); return `<button class="fila" data-sitio="${esc(JSON.stringify({ la: +x.lat, lo: +x.lon, n: a }))}">${ico('cerca')}<span class="t">${esc(a)}<small>${esc(b.join(', '))}</small></span>${ico('der')}</button>`; }).join('');
  } catch { if (n === tn && m.isConnected) m.textContent = 'No se ha podido buscar. Revisa la conexión.'; }
}

/* ---------- pantallas ---------- */
let vista = '';
const PEST = [['inicio', 'cerca', 'Cerca'], ['buscar', 'buscar', 'Buscar'], ['guardadas', 'marca', 'Guardadas'], ['ajustes', 'rueda', 'Ajustes']], TITULO = { buscar: 'Buscar', guardadas: 'Guardadas', ajustes: 'Ajustes' };
const ruta = () => { const h = location.hash.slice(1); return TITULO[h] || h === 'misal' ? h : 'inicio'; }, ve = (v) => { if (ruta() !== v) location.hash = v === 'inicio' ? '' : v; else pinta(); };
const lado = (p) => p.x ? `<span class="h">${p.x.h}<small>${cuando(p.x)}</small></span>` : D.conHorario(p) ? '<span class="h sin">Horario<br>parcial</span>' : `<span class="h sin">Sin horario${p.tel ? '<br>Hay teléfono' : ''}</span>`;
const fila = (p) => `<button class="fila" data-p="${esc(p.id)}"><span class="t">${esc(p.n)}<small>${[p.k != null && dist(p.k), p.v, p.x?.hueco && 'faltan días'].filter(Boolean).map(esc).join(' · ')}</small></span>${lado(p)}</button>`;
const avisoDia = () => { const e = D.especial(new Date()); return e ? `<div class="aviso-dia">${ico('aviso')}<span>Hoy es ${esc(e)}. Las parroquias suelen cambiar el horario: confírmalo antes de ir.</span></div>` : ''; };
const V = {
  inicio() {
    if (!lugar && !estado) return `<section class="lectura-portada"><div class="rotulo-lectura">Iglesias a tu alrededor</div><div class="titulo-lectura"><h1>¿Dónde hay misa?</h1></div><p>La app busca las iglesias cercanas y te dice la próxima misa. Si no hay horario publicado, te da la dirección y el teléfono.</p>
      <div class="continuar"><button data-gps style="flex:1;width:auto;border-radius:50px;background:var(--ink);color:var(--paper);display:flex;align-items:center;justify-content:center;gap:11px;font:730 17px/1.3 var(--fu)">${ico('cerca')}Buscar cerca de mí</button></div></section>${fallo ? `<div class="aviso-dia">${ico('aviso')}<span>${esc(fallo)}</span></div>` : ''}<a class="acceso" href="#buscar" style="margin-top:22px">${ico('buscar')}<span><strong>Buscar por pueblo o ciudad</strong><small>Para un viaje o si no quieres dar tu ubicación</small></span>${ico('der')}</a>`;
    const L = lista(), donde = lugar?.gps ? 'cerca de ti' : lugar?.n ? 'en ' + lugar.n : '', ord = (a, b) => (a.x ? 0 : 1) - (b.x ? 0 : 1) || (a.x ? a.x.t - b.x.t : 0) || a.k - b.k;
    if (estado === 'sitio' || (estado && !L.length)) return `<div class="vacio" role="status"><div class="gira"></div><p>${estado === 'sitio' ? 'Buscando dónde estás…' : 'Buscando iglesias…'}</p></div>`;
    // Primero, la misa a la que da tiempo a llegar; entre las de la misma media hora, la más cercana.
    const C = L.filter((p) => p.y).sort((a, b) => Math.floor(a.y.t / 18e5) - Math.floor(b.y.t / 18e5) || a.k - b.k), m = C[0];
    const cab = m ? `<section class="lectura-portada"><div class="rotulo-lectura">Próxima misa ${esc(donde)}</div><div class="titulo-lectura"><h1>${cuando(m.y)}, ${m.y.h}</h1></div><div class="referencia-lectura">${esc([m.n, m.v].filter(Boolean).join(' · '))}</div><p>A ${dist(m.k)}${lugar.gps ? ', ' + llega(m.k) : ''}. ${m.mio ? 'Horario apuntado por ti.' : m.of ? `Horario de la ${esc(m.fu)}.` : `Horario de ${esc(m.fu)}, sin confirmar por la parroquia.`}</p>
      <div class="continuar"><a href="${esc(rutaA(m))}" target="_blank" rel="noopener">${ico('ruta')}Cómo llegar${ico('flecha')}</a>${m.tel ? `<a class="icono-solo" href="tel:${esc(nTel(m.tel))}" aria-label="Llamar a la parroquia">${ico('tel')}</a>` : ''}<button data-p="${esc(m.id)}" aria-label="Ver el horario completo">${ico('info')}</button></div></section>`
      : `<section class="lectura-portada"><div class="rotulo-lectura">Iglesias ${esc(donde)}</div><div class="titulo-lectura"><h1>${L.length ? 'Sin horario publicado' : 'No hay iglesias en el mapa'}</h1></div><p>${L.length ? 'Ninguna de estas iglesias tiene su horario en los datos abiertos. Abre una para ver la dirección y llamar.' : 'Prueba a buscar más lejos o en otro sitio.'}</p></section>`;
    return cab + avisoDia() + (fallo ? `<div class="aviso-dia">${ico('aviso')}<span>${esc(fallo)} <button data-otra style="border:0;background:none;padding:0;color:var(--app);font:inherit;font-weight:750">Reintentar</button></span></div>` : '') + `<div class="titulo-explorar"><h2>${L.length} ${L.length === 1 ? 'iglesia' : 'iglesias'} a ${radio || 5} km</h2><button data-gps style="border:0;background:none;color:var(--app);font:700 14px/1.3 var(--fu);min-height:44px">${estado ? 'Buscando…' : 'Actualizar'}</button></div>
      <div class="seg" role="group" aria-label="Ordenar">${[['distancia', 'Por distancia'], ['hora', 'Por hora']].map(([k, t]) => `<button data-orden="${k}" class="${aj.orden === k ? 'on' : ''}" aria-pressed="${aj.orden === k}">${t}</button>`).join('')}</div>
      ${L.length ? `<div class="list" style="overflow:hidden;margin-top:12px">${(aj.orden === 'hora' ? [...L].sort(ord) : L).map(fila).join('')}</div>` : ''}${(radio || 5) < 50 ? `<button class="negro" data-lejos ${estado ? 'disabled' : ''}>${ico('buscar')}Buscar más lejos</button>` : ''}<p class="pie-ajustes">Iglesias: © colaboradores de OpenStreetMap. Distancias en línea recta.</p>`;
  },
  buscar: () => `<form class="sbox" role="search">${ico('buscar')}<input id="q" type="search" placeholder="Pueblo, ciudad o dirección" aria-label="Pueblo, ciudad o dirección" autocomplete="off" enterkeyhint="search"></form><p class="intro" id="qn" role="status">Escribe el sitio y toca Buscar en el teclado.</p><div class="list" id="lq" style="margin-top:14px;overflow:hidden" hidden></div><button class="negro" data-gps>${ico('cerca')}Cerca de mí</button>`,
  guardadas() { const L = guardadas.map((g) => { const p = con({ ...g, ...(fijas.find((f) => f.id === g.id) || {}), ...(fijas.some((f) => f.id === g.id) ? { fija: 1 } : {}) }); if (lugar) p.k = D.km(lugar, p); p.x = D.proxima(p, new Date()); return p; }); return L.length ? `<div class="lh">Tus parroquias</div><div class="list" style="overflow:hidden">${L.map(fila).join('')}</div><p class="pie-ajustes">Se ven también sin conexión.</p>` : `<div class="vacio">${ico('marca')}<p>Aún no hay parroquias guardadas.</p><p class="intro">Abre una iglesia y toca Guardar.</p></div>`; },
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
function pinta(paso) {
  if (ruta() === 'misal') return misal(true); misal(false);
  const v = ruta(), igual = v === vista, y = scrollY; vista = v; const aa = '<button class="aa" data-hoja="aa" aria-label="Fondo y mapas" aria-haspopup="dialog">Aa</button>';
  main.dataset.vista = v; main.innerHTML = V[v]();
  $('.bar').innerHTML = v === 'inicio' ? `<a class="marca" href="#" aria-label="Misas cerca, inicio">${SIMBOLO}<span>Misas <b>cerca</b></span></a><div class="acciones">${aa}<a href="#buscar" aria-label="Buscar por pueblo" style="display:grid;place-items:center;width:44px;height:44px">${ico('buscar')}</a></div>` : `<a class="back" href="#" aria-label="Volver">${ico('atras')}</a><div class="bt">${TITULO[v]}</div><div class="acciones">${aa}</div>`;
  Cristal.a(PEST.findIndex((p) => p[0] === v)); if (!igual) Cristal.grande();
  if (paso) { delete main.dataset.emPaso; void main.offsetWidth; main.dataset.emPaso = paso; } scrollTo(0, igual ? y : 0);
  if (v === 'buscar') $('.sbox').onsubmit = (e) => { e.preventDefault(); const q = $('#q').value.trim(); $('#q').blur(); if (q.length > 1) buscaPueblo(q); };
}
addEventListener('hashchange', () => pinta('tab'));

/* ---------- hojas ---------- */
function hoja(titulo, html, monta, { deslizable = false } = {}) {
  $('dialog[open]')?.close(); const d = document.createElement('dialog'); d.className = 'em-menu em-hoja'; d.setAttribute('aria-labelledby', 'th');
  const cabecera = `<div class="em-titulo"><h2 id="th" tabindex="-1">${esc(titulo)}</h2><button type="button" aria-label="Cerrar ventana" data-cierra>${emi('cerrar')}</button></div>`;
  const contenido = deslizable
    ? `<div class="ficha-cabecera"><button type="button" class="tirador-ficha" aria-label="Ampliar ficha" aria-expanded="false" aria-controls="contenido-ficha"></button>${cabecera}</div><div class="em-contenido" id="contenido-ficha">${html}</div>`
    : `${cabecera}<div class="em-contenido">${html}</div>`;
  d.innerHTML = `<span class="color-estado-dialogo" aria-hidden="true"></span><div class="em-superficie">${contenido}</div>`;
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
function filasHorario(p) { // agrupa los días seguidos con las mismas horas
  const hoy = new Date(), t = D.tabla(p, hoy); if (!t) return ''; const F = [], orden = [1, 2, 3, 4, 5, 6, 0], di = (i) => i === 0 ? 'Domingos y festivos' : D.DIAS[i];
  for (const i of orden) { const h = t[i] ? t[i].join(' · ') || 'No hay' : 'No consta', a = F.at(-1); if (a && a.h === h && i !== 0) a.b = i; else F.push({ a: i, b: i, h, no: !t[i]?.length }); }
  return `<table class="tabla">${F.map((f) => { const w = hoy.getDay(), en = D.precepto(hoy) ? f.a === 0 : w === 0 ? f.a === 0 : f.a !== 0 && w >= f.a && w <= f.b; return `<tr class="${en ? 'es-hoy' : ''}"><td>${f.a === f.b ? di(f.a) : f.b - f.a === 1 ? `${di(f.a)} y ${di(f.b).toLowerCase()}` : `${di(f.a)} a ${di(f.b).toLowerCase()}`}</td><td class="${f.no ? 'no' : ''}">${esc(f.h)}</td></tr>`; }).join('')}</table>`;
}
function abreP(id) {
  const p = buscaP(id); if (!p) return; const tb = filasHorario(p), es = guardadas.some((g) => g.id === id), hoy = new Date(), est = p.inv || p.ver ? (D.verano(p, hoy) ? 'verano' : 'invierno') : '';
  const fuente = p.mio ? `<p class="em-nota">Horario apuntado por ti el ${fecha(p.cm)}.</p>` : tb || p.crudo ? `<p class="em-nota">${p.of ? `Según la ${esc(p.fu)}` : `Según ${esc(p.fu)}, sin confirmar por la parroquia`}${p.c ? `. Consultado el ${fecha(p.c)}` : ''}. <a href="${esc(p.u)}" target="_blank" rel="noopener" style="color:var(--app);font-weight:700">Ver la fuente</a></p>${p.nota ? `<p class="em-nota">${esc(p.nota)}</p>` : ''}${est && !p.tv ? '<p class="em-nota">La fuente no dice cuándo empieza cada temporada. La app cambia con la hora oficial.</p>' : ''}` : '';
  const sin = tb ? '' : `<p class="em-nota">${D.conHorario(p) ? `No consta el horario de ${est}.` : p.crudo ? `El mapa lo escribe así: «${esc(p.crudo)}»` : 'No hay horario publicado en los datos de la app.'} ${p.tel ? 'Llama a la parroquia para saberlo.' : ''}</p>`;
  hoja(p.n, `<p class="dir"><span data-dir>${esc(p.d || (p.v ? p.v : 'Buscando la dirección…'))}</span>${p.tel ? `<small>Teléfono ${esc(p.tel)}</small>` : '<small>Teléfono: no consta</small>'}${p.k != null ? `<small>A ${dist(p.k)}</small>` : ''}${p.sin ? '<small>El mapa no indica si es católica.</small>' : ''}</p>
    <div class="tres"><a href="${esc(rutaA(p))}" target="_blank" rel="noopener">${emi('ruta')}Cómo llegar</a>${p.tel ? `<a href="tel:${esc(nTel(p.tel))}">${emi('tel')}Llamar</a>` : `<a href="${esc(enMapa(p))}" target="_blank" rel="noopener">${emi('tel')}Buscar teléfono</a>`}<button type="button" data-guarda aria-pressed="${es}">${emi('marca')}<span>${es ? 'Guardada' : 'Guardar'}</span></button></div>
    <h3>Misas${est && !p.mio ? ` · horario de ${est}` : ''}</h3>${tb}${sin}${D.especial(hoy) ? `<p class="em-nota"><b>Hoy es ${esc(D.especial(hoy))}: el horario puede ser distinto.</b></p>` : ''}${fuente}
    <a class="em-enlace" href="${esc(enRed(p))}" target="_blank" rel="noopener">Buscar el horario en internet${emi('der')}</a>${p.web ? `<a class="em-enlace" href="${esc(p.web)}" target="_blank" rel="noopener">Web de la parroquia${emi('der')}</a>` : ''}<button type="button" class="em-enlace" data-edita>${tb ? 'Corregir el horario' : 'Apuntar el horario'}${emi('lapiz')}</button>`, async (d, q) => {
    q('[data-guarda]').onclick = (e) => { const b = e.currentTarget, i = guardadas.findIndex((g) => g.id === id); if (i >= 0) guardadas.splice(i, 1); else { const { k, x, y, mio, cm, ...g } = p; guardadas.push(g); } guarda('guardadas', guardadas); b.setAttribute('aria-pressed', i < 0); b.lastChild.textContent = i < 0 ? 'Guardada' : 'Guardar'; if (vista === 'guardadas') pinta(); };
    q('[data-edita]').onclick = () => edita(p);
    if (!p.d) { const c = lee('dir', {}); let t = c[id]; if (!t) try { const a = (await pide(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=es&lat=${p.la}&lon=${p.lo}`)).address || {}, v = a.village || a.town || a.city || a.municipality || ''; t = [[a.road || a.pedestrian || a.square, a.house_number].filter(Boolean).join(', '), [a.postcode, v].filter(Boolean).join(' ')].filter(Boolean).join(', '); if (t) { c[id] = t; guarda('dir', c); } } catch {} const s = q('[data-dir]'); if (s) s.textContent = t ? t + ' (aproximada)' : p.v || 'Dirección: no consta'; }
  }, { deslizable: true });
}
function edita(p) {
  const t = p.mio || D.tabla(p, new Date()) || {}, orden = [1, 2, 3, 4, 5, 6, 0];
  hoja('Horario de misas', `<p class="em-nota" style="margin-top:0">${esc(p.n)}. Escribe las horas separadas por comas, por ejemplo 10:30, 19:30. Deja vacío el día sin misa.</p>${orden.map((i) => `<label class="campo"><span>${i ? D.DIAS[i] : 'Domingo y festivos'}</span><input data-dia="${i}" value="${esc((t[i] || []).join(', '))}" autocomplete="off" placeholder="Sin misa"></label>`).join('')}<button type="button" class="em-enlace" data-copia>Repetir el lunes hasta el viernes</button><label class="campo"><span>Teléfono</span><input data-tel type="tel" value="${esc(p.tel || '')}" autocomplete="off"></label><p class="em-nota" role="status" data-m>Se guarda solo en este dispositivo.</p><button type="button" class="em-principal" data-ok>Guardar</button>${mios[p.id] ? '<button type="button" class="em-enlace" data-borra style="margin-top:12px">Quitar mi horario</button>' : ''}`, (d, q) => {
    q('[data-copia]').onclick = () => { for (const i of [2, 3, 4, 5]) q(`[data-dia="${i}"]`).value = q('[data-dia="1"]').value; };
    q('[data-ok]').onclick = () => { const n = {}; let mal = null; for (const i of orden) { const e = q(`[data-dia="${i}"]`), h = D.horas(e.value); if (e.value.trim() && !h.length) mal ||= e; n[i] = h; } if (mal) { q('[data-m]').textContent = 'Hay una hora que no se entiende. Escríbela así: 19:30'; mal.focus(); return; } const f = new Date(), tel = q('[data-tel]').value.trim(), algo = orden.some((i) => n[i].length); mios[p.id] = { ...(algo ? { t: n } : {}), tel, c: `${f.getFullYear()}-${f.getMonth() + 1}-${f.getDate()}` }; if (!algo && !tel) delete mios[p.id]; if (!guarda('mios', mios)) { q('[data-m]').textContent = 'No se ha podido guardar en este dispositivo.'; return; } d.close(); pinta(); abreP(p.id); };
    if (q('[data-borra]')) q('[data-borra]').onclick = () => { delete mios[p.id]; guarda('mios', mios); d.close(); pinta(); abreP(p.id); };
  });
}
const selector = (n, tit, v, L) => `<div class="em-selector" role="group" aria-label="${tit}" data-s="${n}">${L.map(([x, t]) => `<button type="button" data-v="${x}" aria-pressed="${x === v}">${t}</button>`).join('')}</div>`;
const H = {
  aa: () => hoja('Fondo y mapas', `<h3>Fondo</h3><div class="em-fondos" role="group" aria-label="Fondo">${[['auto', 'Auto'], ['blanco', 'Blanco'], ['claro', 'Claro'], ['noche', 'Noche']].map(([f, t]) => `<button type="button" data-f="${f}"><span aria-hidden="true" data-muestra="${f}"></span>${t}</button>`).join('')}</div><h3>Abrir «Cómo llegar» con</h3>${selector('mapas', 'Mapas', aj.mapas, [['auto', 'Auto'], ['apple', 'Apple'], ['google', 'Google']])}<button type="button" class="em-principal" data-cierra>Listo</button>`, (d) => {
    const m = () => d.querySelectorAll('[data-f]').forEach((b) => { const s = b.dataset.f === aj.fondo; b.setAttribute('aria-pressed', s); b.firstChild.innerHTML = s ? emi('visto') : 'Aa'; }); m();
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-f],[data-v]'); if (!b) return; if (b.dataset.f) { aj.fondo = b.dataset.f; m(); } else { aj.mapas = b.dataset.v; [...b.parentNode.children].forEach((x) => x.setAttribute('aria-pressed', x === b)); } guarda('ajustes', aj); ponFondo(); }); d.addEventListener('close', () => pinta()); }),
  fuentes: () => hoja('De dónde salen los horarios', `<h3>Tu horario</h3><p class="em-nota">Lo que apuntas tú manda sobre lo demás.</p><h3>Parroquias comprobadas</h3><p class="em-nota">${fijas.length} iglesias de Cubas de la Sagra y alrededores, consultadas una a una. Cada ficha dice de dónde sale y cuándo se consultó.</p><h3>OpenStreetMap</h3><p class="em-nota">En el resto de sitios, las iglesias, direcciones, teléfonos y horarios salen de este mapa abierto, que rellenan voluntarios. En muchas iglesias falta el horario.</p><h3>Tu ubicación</h3><p class="em-nota">Se guarda solo en este dispositivo. Al mapa se le envía redondeada a unos 100 metros.</p><button type="button" class="em-principal" data-cierra>Listo</button>`),
  instalar: () => hoja('Instalación y uso sin conexión', `<h3>En iPhone y iPad</h3><p class="em-nota">Abre esta página en Safari, toca Compartir y elige «Añadir a pantalla de inicio».</p><h3>En Android</h3><p class="em-nota">En el menú de Chrome, elige «Instalar aplicación».</p><h3>Sin conexión</h3><p class="em-nota">Se ven la última búsqueda y tus parroquias guardadas. Para buscar en otro sitio hace falta internet.</p><button type="button" class="em-principal" data-cierra>Listo</button>`),
  version: () => hoja('Actualizaciones', '<p class="em-nota" role="status">Buscando actualizaciones…</p><div data-b></div>', async (h, q) => {
    const di = (t, b = '') => { q('.em-nota').textContent = t; q('[data-b]').innerHTML = b; };
    const cerrar = '<button type="button" class="em-principal" data-cierra>Cerrar</button>', tope = (p, s) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error('tarda')), s * 1000))]);
    if (!hay()) try { if (navigator.onLine === false) throw 0; reg ||= await tope(navigator.serviceWorker.ready, 6); await tope(reg.update(), 12); const n = reg.installing; if (n) await new Promise((s) => { n.addEventListener('statechange', () => { if (n.state !== 'installing') s(); }); setTimeout(s, 30000); }); } catch { return di(`No se ha podido comprobar si hay actualizaciones. Revisa la conexión y prueba otra vez. Tienes la versión ${VERSION}.`, cerrar); }
    if (!hay()) return di(`No hay actualizaciones. Ya tienes la última versión, la ${VERSION}.`, cerrar); di('Hay una actualización disponible. Tus parroquias y horarios se conservan.', '<button type="button" class="em-principal">Actualizar ahora</button>');
    q('[data-b] button').onclick = () => { di('Actualizando…'); navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); reg.waiting.postMessage({ type: 'INSTALAR' }); };
  }),
};
document.addEventListener('click', (e) => {
  const x = e.target.closest('[data-gps],[data-otra],[data-lejos],[data-orden],[data-p],[data-hoja],[data-sitio]'); if (!x || x.closest('dialog')) return; const d = x.dataset;
  if ('gps' in d) { if (vista === 'inicio' && lugar && !lugar.gps && x.closest('.titulo-explorar')) carga(lugar, radio); else localiza(); } else if ('otra' in d) carga(lugar, radio); else if ('lejos' in d) carga(lugar, { 5: 12, 12: 25 }[radio || 5] || 50);
  else if (d.orden) { aj.orden = d.orden; guarda('ajustes', aj); pinta(); } else if (d.p) abreP(d.p); else if (d.hoja) H[d.hoja](); else if (d.sitio) { radio = 0; const s = JSON.parse(d.sitio); location.hash = ''; carga(s); }
});
document.addEventListener('change', (e) => { if (e.target.matches('[data-des]')) { aj.desenfoque = e.target.checked; guarda('ajustes', aj); ponFondo(); } });

/* ---------- fondo, versión y arranque ---------- */
const oscuro = matchMedia('(prefers-color-scheme: dark)');
function ponFondo() { const f = aj.fondo === 'auto' ? (oscuro.matches ? 'noche' : 'blanco') : aj.fondo; raiz.classList.remove('blanco', 'claro', 'noche'); raiz.classList.add(f); raiz.toggleAttribute('data-em-desenfoque', !!aj.desenfoque); $('meta[name=color-scheme]').content = f === 'noche' ? 'dark' : 'light'; if (!$('#misal')) $('meta[name=theme-color]').content = { noche: '#12302f', claro: '#e3efe4', blanco: '#dff4f2' }[f]; }
oscuro.addEventListener('change', ponFondo);
let reg = null; const hay = () => reg?.waiting && reg.active;
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((r) => { reg = r; if (hay()) H.version(); r.addEventListener('updatefound', () => { const n = r.installing; n?.addEventListener('statechange', () => { if (n.state === 'installed' && r.active && !$('dialog[open]')) setTimeout(() => { if (hay()) H.version(); }, 80); }); }); }).catch(() => {});
let visto = Date.now(); document.addEventListener('visibilitychange', () => { if (document.hidden) { visto = Date.now(); return; } reg?.update().catch(() => {}); if ($('dialog[open]') || vista === 'buscar') return; if (lugar?.gps && Date.now() - visto > 6e5 && vista === 'inicio') localiza(); else pinta(); });
setInterval(() => { if (!document.hidden && !estado && vista === 'inicio' && lugar && !$('dialog[open]')) pinta(); }, 6e4);
Cristal.monta(PEST.map(([k, n, t]) => `<a href="#${k === 'inicio' ? '' : k}" draggable="false">${ico(n)}<span>${t}</span></a>`).join(''), (i) => ve(PEST[i][0]));
ponFondo();
fetch('parroquias.json').then((r) => r.json()).then((j) => { fijas = j; }).catch(() => {}).finally(() => { pinta(); if (lugar?.gps && lee('gps')) localizaEnFondo(); setTimeout(() => { $('#marca-inicial')?.classList.add('salida'); setTimeout(() => $('#marca-inicial')?.remove(), 390); }, Math.max(0, 800 - (performance.now() - (window.comienzo || 0)))); });
// Al abrir se enseña lo último y se actualiza por detrás, sin pantalla de espera.
function localizaEnFondo() { const n = ++turno; navigator.geolocation?.getCurrentPosition(({ coords: c }) => { if (n === turno) carga({ la: c.latitude, lo: c.longitude, n: '', gps: true }); }, () => {}, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }); }
})();
