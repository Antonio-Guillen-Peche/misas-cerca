// Lógica sin pantalla: calendario, horarios, distancias y mezcla de fuentes. Se prueba con pruebas/datos.mjs.
const Datos = (() => {
  const ember = typeof module === 'undefined' ? Ember : require('./ember.js');
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dia0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()), suma = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const mmdd = (d) => String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function pascua(a) { const g = a % 19, c = a / 100 | 0, h = (c - (c / 4 | 0) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30, i = h - (h / 28 | 0) * (1 - (h / 28 | 0) * (29 / (h + 1) | 0) * ((21 - g) / 11 | 0)), j = (a + (a / 4 | 0) + i + 2 - c + (c / 4 | 0)) % 7, l = i - j, m = 3 + ((l + 40) / 44 | 0); return new Date(a, m - 1, l + 28 - 31 * (m / 4 | 0)); }
  // Fiestas de precepto comunes en toda España y los días en que el horario suele cambiar.
  const PRECEPTO = { '01-01': 'Santa María, Madre de Dios', '01-06': 'la Epifanía', '08-15': 'la Asunción', '11-01': 'Todos los Santos', '12-08': 'la Inmaculada', '12-25': 'Navidad' };
  const precepto = (d) => PRECEPTO[mmdd(d)];
  function especial(d) {
    if (precepto(d)) return precepto(d); const m = mmdd(d); if (m === '12-24') return 'Nochebuena'; if (m === '12-31') return 'Nochevieja';
    const n = Math.round((dia0(d) - pascua(d.getFullYear())) / 864e5); return { '-7': 'Domingo de Ramos', '-3': 'Jueves Santo', '-2': 'Viernes Santo', '-1': 'Sábado Santo', 0: 'Domingo de Pascua' }[n] || (precepto(suma(d, 1)) ? 'víspera de ' + precepto(suma(d, 1)) : '');
  }
  const ultimoDomingo = (a, m) => { const d = new Date(a, m + 1, 0); return suma(d, -d.getDay()); };
  // tv vacío representa un horario que la fuente vincula al cambio de hora.
  function verano(p, d) { const a = d.getFullYear(), [x, y] = p.tv || []; const de = !x ? ultimoDomingo(a, 2) : x === 'pascua' ? suma(pascua(a), 1) : new Date(a, +x.slice(0, 2) - 1, +x.slice(3)), hasta = !y ? suma(ultimoDomingo(a, 9), -1) : new Date(a, +y.slice(0, 2) - 1, +y.slice(3)); return dia0(d) >= de && dia0(d) <= hasta; }
  function tabla(p, d) {
    if (p.mio) return p.mio;
    const coincidentes = p.inv && p.ver && !p.tv
      ? Object.fromEntries(Object.entries(p.inv).filter(([dia, horas]) => JSON.stringify(horas) === JSON.stringify(p.ver[dia]))) : null;
    const base = p.todo || coincidentes || (verano(p, d) ? p.ver : p.inv);
    const variante = p.variantes?.find(({ desde, hasta }) => desde <= mmdd(d) && mmdd(d) <= hasta);
    return variante ? { ...base, ...variante.horas } : base || null;
  }
  const conHorario = (p) => !!(p.mio || p.todo || p.inv || p.ver || p.horario?.servicios?.length);
  // null: la fuente no lo dice. []: ese día no hay misa.
  function misas(p, d) {
    const t = tabla(p, d); if (!t) return null;
    const w = d.getDay(), calendarioEspanol = p.pais === 'es' || (!p.pais && !p.mapa);
    const fiesta = calendarioEspanol && precepto(d), vispera = calendarioEspanol && precepto(suma(d, 1));
    let L = fiesta ? t.f ?? (p.mio ? t[0] : null) : vispera && w !== 0 ? t.v ?? (w === 6 || p.mio ? t[6] : null) : t[w];
    if (p.ps && !p.mio && w === 6 && d.getDate() <= 7) L = [...(L || []), p.ps];
    return L ? [...L].sort((a, b) => minutos(a) - minutos(b)) : null;
  }
  const minutos = (h) => { const [a, b] = h.split(':'); return a * 60 + +b; };
  function proxima(p, ahora, margen = 0) {
    if (!p.mio && p.horario) return ember.proxima(p.horario, ahora, margen);
    let hueco = false; // algún día anterior del que la fuente no dice nada
    for (let i = 0; i < 8; i++) { const d = suma(ahora, i), L = misas(p, d); if (!L) hueco = true; for (const h of L || []) { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), ...h.split(':').map(Number)); if (t - ahora >= margen * 6e4) return { t, h, i, aviso: especial(d), hueco }; } }
    return null;
  }
  function discrepancias(p, ahora, cita) {
    if (!cita || p.mio || !p.alternativas?.length) return [];
    const civil = p.horario ? ember.calendario(p.horario, ahora)[cita.i].dia : new Date(Date.UTC(cita.t.getFullYear(), cita.t.getMonth(), cita.t.getDate()));
    const dia = new Date(civil.getUTCFullYear(), civil.getUTCMonth(), civil.getUTCDate());
    const horas = (fuente) => (fuente.horario ? ember.calendario(fuente.horario, ahora).find((d) => +d.dia === +civil)?.horas : misas(fuente, dia))?.map(minutos).sort((a, b) => a - b);
    const principal = horas(p);
    return principal?.length ? p.alternativas.filter((fuente) => {
      const otras = horas(fuente);
      return otras?.length && (otras.length !== principal.length || otras.some((h, i) => h !== principal[i]));
    }) : [];
  }
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.lo - a.lo) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(Math.min(1, x))); };
  // Aproximado: línea recta más un 30 %, a 4,5 km/h andando o 40 km/h en coche.
  const viaje = (k) => k <= 1.3 ? { min: Math.max(1, Math.round(k * 1.3 / 4.5 * 60)), pie: true } : { min: Math.round(3 + k * 1.3 / 40 * 60), pie: false };
  const horas = (s) => [...new Set([...String(s).matchAll(/(?<!\d)(\d{1,2})(?:\s*[:.hH]\s*(\d{2}))?(?!\d)/g)].filter((m) => +m[1] < 24 && +(m[2] || 0) < 60).map((m) => +m[1] + ':' + (m[2] || '00')))].sort((a, b) => minutos(a) - minutos(b));
  // Lee service_times de OpenStreetMap: «Mo-Fr 19:00; Su,PH 10:00,12:00». Si hay algo que no entiende, devuelve null y se enseña el texto tal cual.
  function osmHoras(s) {
    const N = { Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6 }, t = {}; if (!s) return null;
    for (const r of s.split(/;/).map((x) => x.trim()).filter(Boolean)) {
      const m = r.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?\s*,?\s*)*)((?:\d{1,2}:\d{2}(?:-\d{1,2}:\d{2}|\+)?\s*,?\s*)+|off)(?:"[^"]*")?$/); if (!m) return null;
      const hs = m[2].startsWith('off') ? [] : m[2].split(',').map((h) => h.trim().replace(/[-+].*$/, '').replace(/^0(\d)/, '$1')).filter(Boolean); if (hs.some((h) => !/^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(h))) return null;
      const D = new Set(); for (const x of m[1].split(',').map((q) => q.trim()).filter(Boolean)) { if (x === 'PH') { D.add('f'); continue; } const [a, b] = x.split('-').map((q) => N[q]); if (a == null) return null; if (b == null) D.add(a); else for (let i = a; ; i = (i + 1) % 7) { D.add(i); if (i === b) break; } }
      if (!D.size) for (let i = 0; i < 7; i++) D.add(i); for (const k of D) t[k] = [...new Set([...(t[k] || []), ...hs])];
    }
    return Object.keys(t).length ? t : null;
  }
  const llano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const COMUN = new Set('parroquia iglesia parroquial templo catolica catolico church parish catholic igreja paroquia de del da do das dos la las el los y e san sao santo santa santuario ermita capilla capela convento monasterio basilica catedral apostol martir nuestra nossa senora senhora ntra sra virgen'.split(' '));
  const claves = (s) => llano(s).split(/[^a-z0-9]+/).filter((x) => x && !COMUN.has(x));
  const CATOLICAS = new Set('catholic roman_catholic latin_catholic eastern_catholic greek_catholic byzantine_catholic ukrainian_greek_catholic ruthenian_catholic romanian_catholic slovak_greek_catholic hungarian_greek_catholic melkite melkite_catholic maronite chaldean chaldean_catholic syriac_catholic coptic_catholic armenian_catholic syro_malabar syro_malankara'.split(' '));
  const OTROS_NOMBRES = /\b(testigos de jehova|jehovah.s witness|evangelic[ao]|evangelical|adventista?|ortodox[ao]|orthodox|pentecostal|protestant[ea]?|iglesia bautista|igreja batista|baptist church|luteran[ao]|lutheran|anglican[ao]?|anglican church|metodista|methodist|presbiterian[ao]|presbyterian|catolica independiente|old catholic|independent catholic|viejo catolic[ao]s?|veterocatolic[ao]s?|iglesia catolica apostolica brasilena)\b/;
  const NOMBRE_CATOLICO = /\b(iglesia catolica|parroquia catolica|igreja catolica|paroquia catolica|catholic church|catholic parish|eglise catholique|chiesa cattolica|katholische kirche)\b/;
  const LOCALIDAD = (s) => llano(s || '').replace(/^\d{4,6}\s+/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const SITIOS = ['municipality', 'city', 'town', 'village', 'hamlet', 'borough', 'city_district', 'suburb', 'quarter', 'neighbourhood', 'locality'];
  const ELEMENTOS_DE_TRANSITO = new Set(['bus_stop', 'stop_position', 'platform', 'crossing', 'traffic_signals', 'motorway_junction']);
  const EDIFICIOS_CULTO = new Set(['church', 'chapel', 'cathedral', 'basilica', 'monastery', 'mosque', 'synagogue', 'temple']);
  const categoria = (x) => x.category || x.class;
  const esTemploBuscado = (x) => x.type === 'place_of_worship' || x.extratags?.amenity === 'place_of_worship'
    || EDIFICIOS_CULTO.has(x.extratags?.building) || (['building', 'historic'].includes(categoria(x)) && EDIFICIOS_CULTO.has(x.type));

  function lugarBuscado(x) {
    const clase = categoria(x), a = x.address || {};
    if (esTemploBuscado(x) || ELEMENTOS_DE_TRANSITO.has(x.type) || ELEMENTOS_DE_TRANSITO.has(x.addresstype)) return null;
    if (clase && !['place', 'boundary', 'highway'].includes(clase) && !(clase === 'building' && a.house_number)) return null;
    const la = Number(x.lat), lo = Number(x.lon);
    if (!Number.isFinite(la) || !Number.isFinite(lo)) return null;
    const esLugar = SITIOS.includes(x.addresstype);
    const n = esLugar ? x.name || a[x.addresstype] : a.city || a.town || a.village || a.hamlet || a.municipality || a.borough || a.suburb;
    if (!n) return null;
    const forma = esLugar && ['Polygon', 'MultiPolygon'].includes(x.geojson?.type) ? x.geojson : null;
    let alcance = 12;
    if (forma && x.boundingbox?.length === 4) {
      const [sur, norte, oeste, este] = x.boundingbox.map(Number);
      alcance = Math.min(50, Math.max(5, Math.ceil(Math.max(km({ la, lo }, { la: sur, lo: oeste }), km({ la, lo }, { la: sur, lo: este }), km({ la, lo }, { la: norte, lo: oeste }), km({ la, lo }, { la: norte, lo: este })) + 1)));
    }
    return { la, lo, n, pais: a.country_code || '', forma, alcance, esLocalidad: esLugar, clave: `${x.osm_type || ''}:${x.osm_id || x.place_id || ''}:${LOCALIDAD(n)}` };
  }

  // El directorio busca el nombre del templo. Una localidad reconocida al final
  // de la consulta sirve para acotar coincidencias, incluso si el mapa dio una parada.
  function separaLocalidad(consulta, resultados) {
    const palabras = [...consulta.matchAll(/[\p{L}\p{N}]+/gu)];
    const coincidencias = [];
    for (const resultado of resultados) {
      const a = resultado.address || {};
      for (const n of [a.city, a.town, a.village, a.hamlet, a.municipality]) {
        if (!n) continue;
        const sufijos = [n, ...(a.country ? [`${n} ${a.country}`] : [])];
        for (const sufijo of sufijos) {
          const partes = LOCALIDAD(sufijo).split(' '), inicio = palabras.length - partes.length;
          if (inicio <= 0 || !partes.every((parte, i) => parte === llano(palabras[inicio + i][0]))) continue;
          coincidencias.push({ n, pais: a.country_code || '', inicio });
        }
      }
    }
    coincidencias.sort((a, b) => a.inicio - b.inicio);
    const primera = coincidencias[0];
    if (!primera) return null;
    const paises = new Set(coincidencias.filter(c => c.inicio === primera.inicio && c.pais).map(c => c.pais));
    const nombre = consulta.slice(0, palabras[primera.inicio].index).replace(/[\s,;]+$/, '');
    return nombre ? { nombre, localidad: { n: primera.n, pais: paises.size === 1 ? [...paises][0] : '' } } : null;
  }

  function referenciaTemplo(x) {
    if (!esTemploBuscado(x) || !['node', 'way', 'relation'].includes(x.osm_type)) return null;
    const id = Number(x.osm_id), lat = Number(x.lat), lon = Number(x.lon);
    const nombre = x.name || x.namedetails?.name || x.display_name?.split(',')[0];
    if (!Number.isSafeInteger(id) || id < 1 || !Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180 || !nombre) return null;
    const a = x.address || {};
    const tags = { ...x.extratags, name: nombre };
    if (x.type === 'place_of_worship') tags.amenity = x.type;
    for (const [k, v] of Object.entries({ ...a, country: a.country_code, street: a.road || a.pedestrian || a.square, housenumber: a.house_number, province: a.province || a.state || a.county })) {
      if (v && (SITIOS.includes(k) || ['street', 'housenumber', 'postcode', 'country', 'province'].includes(k))) tags[`addr:${k}`] ||= v;
    }
    return { type: x.osm_type, id, lat, lon, tags };
  }

  function enAnillo(p, anillo) {
    let dentro = false;
    for (let i = 0, j = anillo.length - 1; i < anillo.length; j = i++) {
      const [a, b] = anillo[i], [c, d] = anillo[j];
      if (p.lo >= Math.min(a, c) && p.lo <= Math.max(a, c) && p.la >= Math.min(b, d) && p.la <= Math.max(b, d) && Math.abs((p.lo - a) * (d - b) - (p.la - b) * (c - a)) < 1e-10) return true;
      if ((b > p.la) !== (d > p.la) && p.lo < (c - a) * (p.la - b) / (d - b) + a) dentro = !dentro;
    }
    return dentro;
  }

  function enLocalidad(p, lugar) {
    if (lugar.gps || !lugar.n) return true;
    if (lugar.pais && p.pais && llano(lugar.pais) !== llano(p.pais)) return false;
    if (lugar.forma) {
      const { type, coordinates } = lugar.forma;
      const poligonos = type === 'Polygon' ? [coordinates] : coordinates;
      return poligonos.some(([perimetro, ...huecos]) => perimetro?.length > 2 && enAnillo(p, perimetro) && !huecos.some((anillo) => enAnillo(p, anillo)));
    }
    return [p.v, ...(p.localidades || [])].some((nombre) => LOCALIDAD(nombre) === LOCALIDAD(lugar.n));
  }

  function mismoTemplo(p, q) {
    if (p.pais && q.pais && p.pais !== q.pais) return false;
    const distancia = km(p, q);
    if (distancia > 0.25) return false;
    if (llano(p.n) === llano(q.n)) return true;
    const a = claves(p.n), b = claves(q.n), menor = a.length <= b.length ? a : b, mayor = menor === a ? b : a;
    return menor.length > 0 && menor.every((palabra) => mayor.includes(palabra)) && (menor.length > 1 || distancia <= 0.12);
  }

  function deOsm(e) {
    const g = e.tags || {}, la = e.lat ?? e.center?.lat, lo = e.lon ?? e.center?.lon, n = g['name:es'] || g.name;
    if (!Number.isFinite(la) || !Number.isFinite(lo) || !n || OTROS_NOMBRES.test(llano(`${n} ${g.name || ''}`)) || (g.religion && g.religion !== 'christian')) return null;
    const denominaciones = llano(g.denomination || '').split(/[;,]/).map((s) => s.trim().replace(/[- ]/g, '_')).filter(Boolean);
    const catolica = denominaciones.length ? denominaciones.every((d) => CATOLICAS.has(d)) : NOMBRE_CATOLICO.test(llano(`${n} ${g.name || ''}`));
    if (!catolica && denominaciones.length) return null;
    const localidades = SITIOS.map((clave) => g[`addr:${clave}`]).filter(Boolean);
    const v = g['addr:city'] || g['addr:town'] || g['addr:village'] || g['addr:municipality'] || localidades[0] || '';
    const pais = /^[a-z]{2}$/i.test(g['addr:country'] || '') ? llano(g['addr:country']) : '';
    const calle = [g['addr:street'], g['addr:housenumber']].filter(Boolean).join(', ');
    const st = g.mass_times || g.service_times || g['service_times:es'], t = osmHoras(st), web = g['contact:website'] || g.website || g.url || '';
    return { id: e.type[0] + e.id, n, v, localidades, pais, region: g['addr:province'] || g['addr:state'] || '', d: calle ? [calle, [g['addr:postcode'], v].filter(Boolean).join(' ')].filter(Boolean).join(', ') : '', la, lo, tel: (g['contact:phone'] || g.phone || g['contact:mobile'] || '').split(';')[0].trim(), web: /^https?:\/\//i.test(web) ? web : /^www\./i.test(web) ? 'https://' + web : '', ...(t ? { todo: t } : {}), ...(st ? { crudo: st, fu: 'OpenStreetMap', u: `https://www.openstreetmap.org/${e.type}/${e.id}`, of: 0, c: g['check_date:service_times'] || '' } : {}), catolica, mapa: true };
  }
  const identificadores = (p) => [p.id, ...(p.alias || [])];
  const mismoId = (p, q) => identificadores(p).some((id) => q.id === id || q.alias?.includes(id));
  const camposHorario = ['todo', 'inv', 'ver', 'tv', 'ps', 'variantes', 'horario', 'crudo', 'fu', 'u', 'c', 'of', 'nota'];
  const prioridad = (p) => !p.catolica || !conHorario(p) ? 0 : p.of ? 4 : p.horario && p.c ? 3 : p.fu === 'OpenStreetMap' ? 1 : 2;

  function incorporaTemplo(q, p, preferir = false) {
    const alias = [...new Set([...identificadores(q), ...identificadores(p)])].filter((id) => id !== q.id);
    if (alias.length) q.alias = alias;
    for (const campo of ['d', 'tel', 'web', 'v', 'pais', 'region', 'enlaceEmber']) q[campo] ||= p[campo];
    const pesoNuevo = prioridad(p), pesoActual = prioridad(q);
    const gana = pesoNuevo > pesoActual || (pesoNuevo > 0 && pesoNuevo === pesoActual &&
      ((p.c && (!q.c || p.c > q.c)) || (preferir && (p.c || '') === (q.c || ''))));
    const alternativas = [...(q.alternativas || []), ...(p.alternativas || [])];
    if (pesoNuevo && pesoActual && p.u && q.u && p.u !== q.u) {
      const alterna = gana ? q : p;
      alternativas.push(Object.fromEntries([...camposHorario, 'pais', 'mapa'].map((campo) => [campo, alterna[campo]])));
    }
    if (gana) {
      for (const campo of camposHorario) {
        if (p[campo] === undefined) delete q[campo];
        else q[campo] = p[campo];
      }
    }
    const diferentes = [...new Map(alternativas.filter((a) => a.u && a.u !== q.u).map((a) => [a.u, a])).values()];
    if (diferentes.length) q.alternativas = diferentes;
    else delete q.alternativas;
    return q;
  }

  function completaTemplo(p, candidatas) {
    const catolicas = candidatas.filter((q) => q.catolica);
    const directa = catolicas.find((q) => mismoId(p, q));
    if (directa) return incorporaTemplo({ ...p }, directa, true);
    const similares = catolicas.filter((q) => mismoTemplo(p, q));
    return similares.length === 1 ? incorporaTemplo({ ...p }, similares[0], true) : p;
  }

  // El mapa sin denominación solo enriquece una iglesia identificada por otra fuente.
  function mezclaTemplos(fijas, mapa, externas) {
    const resultado = fijas.map((p) => ({ ...p, catolica: true }));
    const situadas = new Set();
    const directorio = externas.filter((p) => p.catolica && !OTROS_NOMBRES.test(llano(p.n)));
    for (const p of [...mapa.filter((m) => m.catolica), ...directorio, ...mapa.filter((m) => !m.catolica)]) {
      const q = resultado.find((r) => mismoId(r, p)) || resultado.filter((r) => mismoTemplo(r, p)).sort((a, b) => km(a, p) - km(b, p))[0];
      if (!q) { if (p.catolica) resultado.push({ ...p }); continue; }
      if (p.mapa && !q.mapa && !situadas.has(q)) {
        q.la = p.la; q.lo = p.lo;
        situadas.add(q);
      }
      incorporaTemplo(q, p);
    }
    return resultado;
  }
  function une(osm, fijas, aqui, radio, externas = []) {
    const cerca = (p) => km(p, aqui) <= radio + 0.3 && enLocalidad(p, aqui);
    return mezclaTemplos(fijas.filter(cerca), osm.map(deOsm).filter((p) => p && cerca(p)), externas.filter(cerca));
  }

  function iglesiasPorNombre(consulta, osm, fijas, externas, localidad) {
    const palabras = (s) => LOCALIDAD(s).split(' ').filter((x) => x && !COMUN.has(x));
    const buscadas = palabras(consulta);
    const coincide = (p) => {
      const nombre = palabras(p.n), direccion = palabras([p.v, p.d, p.region, ...(p.localidades || [])].filter(Boolean).join(' '));
      if (localidad && !enLocalidad(p, localidad)) return false;
      return buscadas.some((x) => nombre.includes(x)) && buscadas.every((x) => nombre.includes(x) || direccion.includes(x));
    };
    const mapa = osm.filter((e) => e.tags.amenity === 'place_of_worship').map(deOsm).filter(Boolean);
    const horarios = externas.filter((p) => p.catolica && coincide(p) && !OTROS_NOMBRES.test(llano(p.n)));
    const candidatos = [...mapa.filter(coincide), ...horarios];
    const oficiales = fijas.filter((p) => (!localidad || enLocalidad(p, localidad)) &&
      (coincide(p) || candidatos.some((q) => mismoTemplo(p, q))));
    const relevantes = mapa.filter((p) => coincide(p) ||
      [...oficiales, ...horarios].some((q) => mismoId(p, q) || mismoTemplo(p, q)));
    return mezclaTemplos(oficiales, relevantes, horarios);
  }
  return { DIAS, pascua, precepto, especial, verano, tabla, conHorario, misas, proxima, discrepancias, km, viaje, horas, osmHoras, une, suma, llano, minutos, lugarBuscado, separaLocalidad, enLocalidad, referenciaTemplo, iglesiasPorNombre, completaTemplo };
})();
if (typeof module !== 'undefined') module.exports = Datos;
