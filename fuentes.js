/* Lee fuentes públicas. Los resultados se vinculan por identidad y localidad de la iglesia. */
const Fuentes = (() => {
  const D = typeof module === 'undefined' ? Datos : require('./datos.js');
  const DIA = 864e5;
  const TOLEDO = 'https://www.architoledo.org/vicarias/vicaria-la-sagra/';
  const LECTURA_TOLEDO = 'https://raw.githubusercontent.com/Antonio-Guillen-Peche/misas-cerca/main/fuentes/toledo.json';
  const MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
  const cache = new Map();
  const clave = (s) => D.llano(s || '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const nombre = (s) => clave(s).replace(/^(?:(?:iglesia|parroquia|santuario|ermita|capilla|basilica|catedral) (?:de |del )?)+/, '')
    .replace(/\bntra sra\b|\bn sra\b/g, 'nuestra senora');

  function urlPublica(valor) {
    try {
      const u = new URL(valor);
      return u.protocol === 'https:' && !u.username && !u.password && !u.port &&
        /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname) &&
        !/\.(?:local|internal|test|localhost)$/i.test(u.hostname) ? u : null;
    } catch { return null; }
  }

  async function json(url) {
    const aborta = new AbortController(), limite = setTimeout(() => aborta.abort(), 5200);
    try {
      const r = await fetch(url, { signal: aborta.signal, redirect: 'error', credentials: 'omit',
        cache: 'no-cache', referrerPolicy: 'no-referrer' });
      if (!r.ok) throw new Error('Fuente no disponible');
      // Evita aceptar una página intermedia como si fuera el horario.
      if (!/\b(?:json|plain)\b/i.test(r.headers.get('content-type') || '')) throw new Error('Formato inesperado');
      const body = await r.text();
      if (body.length > 1500000) throw new Error('Fuente demasiado grande');
      return JSON.parse(body);
    } finally { clearTimeout(limite); }
  }

  function reutiliza(id, lee, vida = 12 * 60e3) {
    const ahora = Date.now(), previa = cache.get(id);
    if (previa && previa.hasta > ahora) return previa.valor;
    if (cache.size >= 45) cache.delete(cache.keys().next().value);
    const entrada = { hasta: ahora + vida };
    entrada.valor = Promise.resolve().then(lee).catch(e => {
      entrada.hasta = Date.now() + 30e3;
      throw e;
    });
    cache.set(id, entrada);
    return entrada.valor;
  }

  function fechaMes(dia, mes) {
    const m = MESES.indexOf(mes), n = Number(dia);
    if (m < 0 || !Number.isInteger(n) || n < 1 || n > new Date(Date.UTC(2024, m + 1, 0)).getUTCDate()) return null;
    return String(m + 1).padStart(2, '0') + '-' + String(n).padStart(2, '0');
  }

  function periodo(estacion, condiciones = '') {
    const t = clave(condiciones);
    if (t.includes('cambio de hora')) return { tipo: 'cambio-hora', estacion };
    if ((estacion === 'invierno' && /\b0?1 de octubre\b/.test(t) && t.includes('finalizar semana santa')) ||
        (estacion === 'verano' && t.includes('despues de semana santa') && t.includes('30 de septiembre'))) {
      return { tipo: 'pascua', estacion };
    }
    const fechas = [...t.matchAll(/\b(\d{1,2})\s+de\s+([a-z]+)\b/g)].map(([, d, m]) => fechaMes(d, m));
    if (fechas.length === 2 && fechas.every(Boolean) && !/primer|segundo|antes|excepto|cambio|festiv|segun/.test(t)) {
      return { tipo: 'rango', estacion, desde: fechas[0], hasta: fechas[1] };
    }
    return null;
  }

  function dias(etiqueta) {
    const t = clave(etiqueta);
    if (/\bexcepto\b|durante|\bsolo\b|\bprimer\b|calendario/.test(t)) return [];
    if (/^domingos?(?: y (?:precepto|festivos?))?$/.test(t)) return t.includes(' y ') ? ['0', 'f'] : ['0'];
    if (/^laborables(?: y visperas)?$/.test(t)) return t.includes(' y ') ? ['1', '2', '3', '4', '5', '6', 'v'] : ['1', '2', '3', '4', '5'];
    if (/^(?:de )?lunes a viernes$/.test(t)) return ['1', '2', '3', '4', '5'];
    if (/^(?:de )?lunes a sabados?$/.test(t)) return ['1', '2', '3', '4', '5', '6'];
    if (/^sabados? y visperas(?: de festivos?)?$/.test(t)) return ['6', 'v'];
    if (/^visperas(?: de festivos?)?$/.test(t)) return ['v'];
    if (/^festivos?$/.test(t)) return ['f'];
    const d = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'].findIndex(x => x === t || x + 's' === t);
    return d >= 0 ? [String(d)] : [];
  }

  function horasDeTexto(texto) {
    const condicion = /\([^)]*\)|\[[^\]]*\]/g;
    const t = String(texto).trim().replace(/^[\s:–—-]+/, '');
    if (/^(?:sin misa|no hay misa)\.?$/i.test(t)) return { horas: [], cierre: true, parcial: false };
    const separadas = t.replace(condicion, m => m.replace(/[,|/]/g, ' ')).split(/\s*(?:[,/;]|\by\b(?=\s+\d))\s*/);
    const horas = [];
    let parcial = false;
    for (const parte of separadas) {
      const m = /^(?:a las\s+)?([01]?\d|2[0-3])[:.]([0-5]\d)\s*(?:h(?:oras?)?)?\.?$/i.exec(parte.trim());
      if (m) horas.push(m[1].padStart(2, '0') + ':' + m[2]);
      else if (parte.trim()) parcial = true;
    }
    return horas.length ? { horas: [...new Set(horas)].sort(), cierre: false, parcial } : null;
  }

  function nuevo(tramo) {
    return { ...tramo, horas: {}, parciales: [], cierres: [] };
  }

  function agrega(tramo, etiqueta, texto) {
    const entrada = horasDeTexto(texto), claves = dias(etiqueta);
    if (!entrada || !claves.length) return;
    for (const d of claves) {
      // Una regla posterior y más concreta puede precisar un solo día.
      tramo.horas[d] = entrada.horas;
      if (entrada.parcial && !tramo.parciales.includes(d)) tramo.parciales.push(d);
      if (entrada.cierre && !tramo.cierres.includes(d)) tramo.cierres.push(d);
    }
  }

  function leeDiocesis(lineas) {
    const tramos = [];
    let actual = nuevo({ tipo: 'todo' }), c = '';
    for (const l of lineas || []) {
      const fecha = /actualizad[oa]\s+(?:en\s+)?([a-zá]+)\s+de\s+(20\d{2})/i.exec(l);
      if (fecha) {
        const mes = fechaMes(1, D.llano(fecha[1]));
        if (mes) c = fecha[2] + '-' + mes.slice(0, 2);
        continue;
      }
      const cab = /^horario de (invierno|verano)\s*(?:\(([^)]*)\))?\s*:?\s*/i.exec(l);
      if (cab) {
        if (actual && Object.keys(actual.horas).length) tramos.push(actual);
        const p = periodo(cab[1].toLowerCase(), cab[2]);
        actual = p ? nuevo(p) : null;
      }
      if (!actual) continue;
      const cuerpo = cab ? l.slice(cab[0].length) : l;
      for (const fila of cuerpo.split('|')) {
        const m = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d(?!\d)|\b(?:sin misa|no hay misa)\b/i.exec(fila);
        if (m) agrega(actual, fila.slice(0, m.index), fila.slice(m.index));
      }
    }
    if (actual && Object.keys(actual.horas).length) tramos.push(actual);
    return { temporadas: tramos, c };
  }

  async function directorio() {
    return reutiliza('toledo', async () => {
      let datos;
      try { datos = await json(LECTURA_TOLEDO); }
      catch { datos = await json('./fuentes/toledo.json'); }
      const revisada = Date.parse(datos.consultada);
      if (datos.version !== 1 || datos.fuente !== TOLEDO || !Number.isFinite(revisada) ||
          Date.now() - revisada > 3 * DIA || revisada - Date.now() > DIA || !Array.isArray(datos.templos) ||
          datos.templos.length < 70) throw new Error('Lectura del directorio caducada o incompleta');
      return datos;
    }, 22 * 60e3);
  }

  function esZona(p) {
    return (!p.pais || p.pais === 'es') && p.la >= 39.3 && p.la <= 40.55 && p.lo >= -5.55 && p.lo <= -2.55;
  }

  async function identificaLocalidad(consulta, lugares) {
    const texto = clave(consulta), opciones = lugares.filter(esZona);
    if (!opciones.length) return null;
    const datos = await directorio().catch(() => null);
    if (!datos) return null;
    const identificadas = opciones.filter(l => {
      const localidad = clave(l.n), sufijo = ' ' + localidad;
      if (!texto.endsWith(sufijo)) return false;
      const iglesia = nombre(texto.slice(0, -sufijo.length));
      return datos.templos.some(t => nombre(t.n) === iglesia && clave(t.v) === localidad);
    });
    return identificadas.length === 1 ? identificadas[0] : null;
  }

  function partido(p, oficial) {
    if (nombre(p.n) !== nombre(oficial.n)) return false;
    const sitio = urlPublica(p.web), sitioDiocesano = urlPublica(oficial.web);
    return [p.v, ...p.localidades || []].some(v => clave(v) === clave(oficial.v)) ||
      Boolean(sitio && sitioDiocesano && sitio.href === sitioDiocesano.href);
  }

  function fichaDiocesana(p, datos) {
    if (!datos || !esZona(p)) return p;
    const coincidencias = datos.templos.filter(t => partido(p, t));
    if (coincidencias.length !== 1) return p;
    const t = coincidencias[0];
    const web = urlPublica(t.web);
    const identificada = { ...p, catolica: true, pais: 'es', v: p.v || t.v, web: web?.href || p.web,
      webOficial: web?.origin || '', d: p.d || t.d };
    const horario = leeDiocesis(t.lineas);
    if (!horario.temporadas.length) return identificada;
    return D.completaTemplo(identificada, [{
      id: p.id, catolica: true, la: p.la, lo: p.lo, n: p.n, pais: 'es',
      fu: 'Archidiócesis de Toledo', u: TOLEDO, clase: 'diocesis', of: 1,
      consultada: datos.consultada, ...horario,
    }]);
  }

  function arbol(html) {
    const molde = document.createElement('template');
    molde.innerHTML = html;
    return molde.content;
  }

  function leeWeb(pagina, p) {
    const html = pagina.content?.rendered;
    if (!html || pagina.content.protected) return [];
    const raiz = arbol(html);
    const literal = ' ' + clave(raiz.textContent) + ' ';
    if (!p.webOficial && (!literal.includes(' ' + nombre(p.n) + ' ') || ![p.v, ...p.localidades || []].some(v => v && literal.includes(' ' + clave(v) + ' ')))) return [];
    let enMisas = false, tramo = null, estacion = '';
    const resultado = [];
    for (const el of raiz.querySelectorAll('h1,h2,h3,h4,.wpr-business-hours-item')) {
      if (/^H[1-4]$/.test(el.tagName)) {
        const t = clave(el.textContent);
        if (/^(?:horario(?:s)? de (?:las )?misas?|santa misa|horario de celebraciones eucaristicas)$/.test(t)) {
          enMisas = true;
          tramo = nuevo({ tipo: 'todo' });
          resultado.push(tramo);
        } else if (enMisas && /^(?:invierno|verano)$/.test(t)) {
          estacion = t;
          tramo = null;
        } else if (enMisas && estacion) {
          const r = periodo(estacion, t);
          if (r) {
            tramo = nuevo(r);
            resultado.push(tramo);
          } else if (/\b\d+\b/.test(t) || t.includes('semana santa')) tramo = null;
          else enMisas = false;
          estacion = '';
        } else if (enMisas && !/\bhorarios? de misa\b/.test(t)) enMisas = false;
      } else if (enMisas && tramo) {
        agrega(tramo, el.querySelector('.wpr-business-day')?.textContent || '', el.querySelector('.wpr-business-time')?.textContent || '');
      }
    }
    return resultado.filter(r => Object.keys(r.horas).length);
  }

  async function parroquia(p) {
    const web = urlPublica(p.web);
    if (!web || web.hostname.endsWith('ember.dpgu.me') || web.hostname.endsWith('facebook.com') || web.hostname === 'www.architoledo.org') return [];
    const api = web.origin + '/wp-json/wp/v2/pages';
    return reutiliza(`web:${p.id}:${web.origin}`, async () => {
      const paginas = await json(api + '?per_page=24&_fields=id,link,slug,title');
      if (!Array.isArray(paginas)) return [];
      const elegibles = paginas.filter(x => Number.isSafeInteger(x.id) && urlPublica(x.link)?.origin === web.origin);
      const horarios = elegibles.filter(x => /(?:^|[-_])(?:horario(?:s)?|misas?)(?:[-_]|$)/i.test(x.slug)).slice(0, 1);
      const inicio = elegibles.find(x => x.link === web.href) || elegibles.find(x => x.link === web.origin + '/');
      const candidatas = [...new Map([...horarios, inicio].filter(Boolean).map(x => [x.id, x])).values()];
      const versiones = await Promise.allSettled(candidatas.map(x => json(api + '/' + x.id + '?_fields=id,link,content')));
      return versiones.flatMap(x => {
        if (x.status !== 'fulfilled' || urlPublica(x.value.link)?.origin !== web.origin) return [];
        const temporadas = leeWeb(x.value, p);
        return temporadas.length ? [{
          id: p.id, n: p.n, la: p.la, lo: p.lo, catolica: true, pais: p.pais,
          fu: 'Web de la parroquia', u: x.value.link, clase: p.webOficial === web.origin ? 'parroquia' : 'web',
          consultada: new Date().toISOString(), temporadas,
        }] : [];
      });
    });
  }

  async function coteja(templos, maxWebs = 4) {
    let incompleta = false;
    const datos = templos.some(esZona) ? await directorio().catch(() => { incompleta = true; return null; }) : null;
    const encontrados = templos.map(p => fichaDiocesana(p, datos)).filter(p => p.catolica);
    const conWeb = encontrados.filter(p => p.web).slice(0, maxWebs);
    const webs = await Promise.allSettled(conWeb.map(parroquia));
    incompleta ||= webs.some((w, i) => w.status === 'rejected' && conWeb[i].webOficial);
    const horarios = webs.flatMap(w => w.status === 'fulfilled' ? w.value : []);
    return { templos: encontrados.map(p => D.completaTemplo(p, horarios)), incompleta };
  }

  return { coteja, identificaLocalidad, leeDiocesis, leeWeb, periodo, horasDeTexto };
})();
if (typeof module !== 'undefined') module.exports = Fuentes;
