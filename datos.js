// Lógica sin pantalla: calendario, horarios, distancias y mezcla de fuentes. Se prueba con pruebas/datos.mjs.
const Datos = (() => {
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
  // El límite entre verano e invierno, si la fuente no lo da, es el cambio de hora (y se avisa en pantalla).
  function verano(p, d) { const a = d.getFullYear(), [x, y] = p.tv || []; const de = !x ? ultimoDomingo(a, 2) : x === 'pascua' ? suma(pascua(a), 1) : new Date(a, +x.slice(0, 2) - 1, +x.slice(3)), hasta = !y ? suma(ultimoDomingo(a, 9), -1) : new Date(a, +y.slice(0, 2) - 1, +y.slice(3)); return dia0(d) >= de && dia0(d) <= hasta; }
  const tabla = (p, d) => p.mio || p.todo || (p.inv || p.ver ? (verano(p, d) ? p.ver : p.inv) || null : null);
  const conHorario = (p) => !!(p.mio || p.todo || p.inv || p.ver);
  // null: la fuente no lo dice. []: ese día no hay misa.
  function misas(p, d) {
    const t = tabla(p, d); if (!t) return null; const w = d.getDay(), esFiesta = !!precepto(d), vis = !esFiesta && w !== 0 && (w === 6 || precepto(suma(d, 1)));
    let L = esFiesta ? t.f || t[0] : vis ? t[6] || t[w] : t[w];
    if (p.ps && !p.mio && w === 6 && d.getDate() <= 7) L = [...(L || []), p.ps];
    return L ? [...L].sort((a, b) => minutos(a) - minutos(b)) : null;
  }
  const minutos = (h) => { const [a, b] = h.split(':'); return a * 60 + +b; };
  function proxima(p, ahora, margen = 0) {
    let hueco = false; // algún día anterior del que la fuente no dice nada
    for (let i = 0; i < 8; i++) { const d = suma(ahora, i), L = misas(p, d); if (!L) hueco = true; for (const h of L || []) { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), ...h.split(':').map(Number)); if (t - ahora >= margen * 6e4) return { t, h, i, aviso: especial(d), hueco }; } }
    return null;
  }
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.lo - a.lo) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  // Aproximado: línea recta más un 30 %, a 4,5 km/h andando o 40 km/h en coche.
  const viaje = (k) => k <= 1.3 ? { min: Math.max(1, Math.round(k * 1.3 / 4.5 * 60)), pie: true } : { min: Math.round(3 + k * 1.3 / 40 * 60), pie: false };
  const horas = (s) => [...new Set([...String(s).matchAll(/(?<!\d)(\d{1,2})(?:\s*[:.hH]\s*(\d{2}))?(?!\d)/g)].filter((m) => +m[1] < 24 && +(m[2] || 0) < 60).map((m) => +m[1] + ':' + (m[2] || '00')))].sort((a, b) => minutos(a) - minutos(b));
  // Lee service_times de OpenStreetMap: «Mo-Fr 19:00; Su,PH 10:00,12:00». Si hay algo que no entiende, devuelve null y se enseña el texto tal cual.
  function osmHoras(s) {
    const N = { Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6 }, t = {}; if (!s) return null;
    for (const r of s.split(/;/).map((x) => x.trim()).filter(Boolean)) {
      const m = r.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?\s*,?\s*)*)((?:\d{1,2}:\d{2}(?:-\d{1,2}:\d{2}|\+)?\s*,?\s*)+|off)(?:"[^"]*")?$/); if (!m) return null;
      const hs = m[2].startsWith('off') ? [] : m[2].split(',').map((h) => h.trim().replace(/[-+].*$/, '').replace(/^0(\d)/, '$1')).filter(Boolean); if (hs.some((h) => +h.split(':')[0] > 23)) return null;
      const D = new Set(); for (const x of m[1].split(',').map((q) => q.trim()).filter(Boolean)) { if (x === 'PH') { D.add('f'); continue; } const [a, b] = x.split('-').map((q) => N[q]); if (a == null) return null; if (b == null) D.add(a); else for (let i = a; ; i = (i + 1) % 7) { D.add(i); if (i === b) break; } }
      if (!D.size) for (let i = 0; i < 7; i++) D.add(i); for (const k of D) t[k] = [...new Set([...(t[k] || []), ...hs])];
    }
    return Object.keys(t).length ? t : null;
  }
  const llano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const COMUN = new Set('parroquia iglesia parroquial templo catolica de del la las el los y e san santo santa santuario ermita capilla convento monasterio basilica catedral apostol martir nuestra senora ntra sra virgen'.split(' '));
  const claves = (s) => llano(s).split(/[^a-z0-9]+/).filter((x) => x && !COMUN.has(x));
  const OTRAS = /protestant|evangelical|orthodox|baptist|pentecostal|adventist|jehovah|mormon|latter|anglican|lutheran|methodist|presbyterian|reformed|coptic|quaker|salvation|new_apostolic/;
  function deOsm(e) {
    const g = e.tags || {}, la = e.lat ?? e.center?.lat, lo = e.lon ?? e.center?.lon; if (la == null || !g.name || OTRAS.test(g.denomination || '') || (g.religion && g.religion !== 'christian') || /testigos de jehov|evang[eé]lic|adventista|ortodox|pentecostal|bautista\s+de\s+la\s+gracia/i.test(g.name)) return null;
    const v = g['addr:city'] || '', calle = [g['addr:street'], g['addr:housenumber']].filter(Boolean).join(', '), st = g.service_times || g['service_times:es'] || g.mass_times, t = osmHoras(st), web = g['contact:website'] || g.website || g.url || '';
    return { id: e.type[0] + e.id, n: g['name:es'] || g.name, v, d: calle ? [calle, [g['addr:postcode'], v].filter(Boolean).join(' ')].filter(Boolean).join(', ') : '', la, lo, tel: (g['contact:phone'] || g.phone || g['contact:mobile'] || '').split(';')[0].trim(), web: /^https?:\/\//i.test(web) ? web : /^www\./i.test(web) ? 'https://' + web : '', ...(t ? { todo: t } : {}), ...(st ? { crudo: st } : {}), ...(st ? { fu: 'OpenStreetMap', u: `https://www.openstreetmap.org/${e.type}/${e.id}`, of: 0, c: g['check_date:service_times'] || '' } : {}), sin: !/catholic/.test(g.denomination || '') };
  }
  // Une la lista comprobada con la del mapa: gana la comprobada y el mapa aporta el sitio exacto y lo que falte.
  function une(osm, fijas, aqui, radio) {
    const M = []; for (const p of osm.map(deOsm).filter(Boolean)) { const a = M.find((q) => km(p, q) < 0.15 && (claves(p.n).some((c) => claves(q.n).includes(c)) || llano(p.n) === llano(q.n))); if (a) { for (const k of ['d', 'tel', 'web', 'v']) a[k] ||= p[k]; if (!conHorario(a) && conHorario(p)) Object.assign(a, { todo: p.todo, crudo: p.crudo, fu: p.fu, u: p.u, of: 0, c: p.c }); } else M.push(p); }
    const usadas = new Set(), R = fijas.filter((f) => km(f, aqui) <= radio + 0.3).map((f) => {
      const c = claves(f.n), m = M.filter((q) => !usadas.has(q) && km(f, q) < 0.6).map((q) => [claves(q.n).filter((x) => c.includes(x)).length, q]).filter((x) => x[0]).sort((a, b) => b[0] - a[0] || km(f, a[1]) - km(f, b[1]))[0]?.[1];
      if (!m) return { ...f }; usadas.add(m); return { ...f, la: m.la, lo: m.lo, tel: f.tel || m.tel, web: f.web || m.web, ...(!conHorario(f) && conHorario(m) ? { todo: m.todo, fu: m.fu, u: m.u, of: 0, c: m.c } : {}) };
    });
    return [...R, ...M.filter((q) => !usadas.has(q))];
  }
  return { DIAS, pascua, precepto, especial, verano, tabla, conHorario, misas, proxima, km, viaje, horas, osmHoras, une, suma, llano, minutos };
})();
if (typeof module !== 'undefined') module.exports = Datos;
