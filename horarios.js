/* Resuelve cada fecha civil en el huso de la iglesia. Las fuentes conservan sus propios horarios. */
const Horarios = (() => {
  const D = typeof module === 'undefined' ? Datos : require('./datos.js');
  const calendario = typeof module === 'undefined' ? Ember : require('./ember.js');
  const huso = typeof module === 'undefined' ? tzlookup : require('./vendor/tz-lookup.js');
  const DIA = 864e5;
  const PESO = { parroquia: 60, diocesis: 60, web: 43, directorio: 36, mapa: 12 };
  const minutosISO = (dia) => dia.toISOString().slice(0, 10);
  const local = (dia) => new Date(dia.getUTCFullYear(), dia.getUTCMonth(), dia.getUTCDate(), 12);

  function zona(p) {
    for (const z of [p.horario?.zona, ...D.fuentesHorario(p).map(x => x.horario?.zona)]) {
      if (z) return z;
    }
    try { return huso(p.la, p.lo); } catch { return ''; }
  }

  function categoria(f) {
    if (f.clase) return f.clase;
    if (f.fu === 'Ember') return 'directorio';
    if (f.fu === 'OpenStreetMap') return 'mapa';
    return '';
  }

  // Una fecha de consulta acredita la lectura. La fecha c procede del editor del horario.
  function antiguedad(f, ahora) {
    if (!/^\d{4}-\d{2}(?:-\d{2})?$/.test(f.c || '')) return null;
    const iso = f.c.length === 7 ? f.c + '-01' : f.c;
    const t = Date.parse(iso);
    if (!Number.isFinite(t) || minutosISO(new Date(t)) !== iso || t > ahora.getTime() + DIA) return null;
    return Math.max(0, Math.floor((ahora - t) / DIA));
  }

  function horasValidas(horas) {
    if (!Array.isArray(horas)) return null;
    const validas = horas.filter(h => /^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(h)).map(h => h.padStart(5, '0'));
    if (validas.length !== horas.length) return null;
    return [...new Set(validas)].sort();
  }

  function dentro(dia, tramo) {
    if (tramo.tipo === 'todo') return true;
    if (tramo.tipo === 'cambio-hora') return D.verano({ tv: [] }, local(dia)) === (tramo.estacion === 'verano');
    if (tramo.tipo === 'pascua') return D.verano({ tv: ['pascua', '09-30'] }, local(dia)) === (tramo.estacion === 'verano');
    if (!tramo.desde || !tramo.hasta) return false;
    const md = minutosISO(dia).slice(5);
    return tramo.desde <= tramo.hasta ? tramo.desde <= md && md <= tramo.hasta : tramo.desde <= md || md <= tramo.hasta;
  }

  function semanal(tramo, dia, p, especial) {
    const d = local(dia), w = d.getDay(), h = tramo.horas;
    if (!h) return null;
    let clave = w;
    if (especial && !D.precepto(d) && !String(especial).startsWith('víspera de ')) return null;
    if (p.pais === 'es' && D.precepto(d)) clave = 'f';
    else if (p.pais === 'es' && w !== 0 && D.precepto(D.suma(d, 1))) clave = 'v';
    const horas = horasValidas(h[clave]);
    return horas?.length || (horas && tramo.cierres?.includes(String(clave)))
      ? { horas, parcial: Boolean(tramo.parciales?.includes(String(clave))), concreta: clave === 'f' || clave === 'v' || tramo.tipo !== 'todo' }
      : null;
  }

  function horasDe(f, dia, p, ahora, especial) {
    const iso = minutosISO(dia);
    const excepcion = f.excepciones?.find(e => e.fecha === iso);
    if (excepcion) {
      const horas = horasValidas(excepcion.horas);
      if (horas?.length || (horas && excepcion.cancelada)) return { horas, exacta: true, concreta: true };
    }
    if (f.horario) {
      const diaR = calendario.calendario(f.horario, ahora).find(d => +d.dia === +dia);
      const marcas = /(?:^|[,\s])(?:(\d{4})(\d{2})(\d{2})|(\d{4}-\d{2}-\d{2}))(?=$|[,\sT])/g;
      const citaEspecial = (texto) => [...String(texto || '').matchAll(marcas)].some(m => (m[4] || `${m[1]}-${m[2]}-${m[3]}`) === iso);
      const exacta = f.horario.servicios.some(s => citaEspecial(s.rdate) || citaEspecial(s.exdate));
      // El directorio puede publicar solo algunos servicios. Un día vacío ordinario no es un cierre.
      if ((especial && !exacta) || !diaR || (!diaR.horas.length && !exacta)) return null;
      return { horas: horasValidas(diaR.horas), exacta, concreta: exacta };
    }
    if (f.temporadas?.length) {
      const tramos = f.temporadas.filter(t => dentro(dia, t));
      return tramos.length === 1 ? semanal(tramos[0], dia, p, especial) : null;
    }
    if (especial && categoria(f) === 'mapa') return null;
    const h = D.tabla(f, local(dia));
    return semanal({ tipo: 'todo', horas: h }, dia, p, especial);
  }

  function candidato(f, dia, p, ahora, especial) {
    const clase = categoria(f), base = PESO[clase];
    if (!base) return null;
    const revisada = Date.parse(f.consultada || '');
    // Los datos obtenidos automáticamente de webs oficiales dejan de participar si falla su renovación.
    if (Number.isFinite(revisada) && (ahora - revisada > 3 * DIA || revisada - ahora > DIA)) return null;
    const horario = horasDe(f, dia, p, ahora, especial);
    if (!horario?.horas) return null;
    const edad = antiguedad(f, ahora);
    const oficial = clase === 'parroquia' || clase === 'diocesis';
    const reciente = edad === null ? 0 : edad <= 45 ? 23 : edad <= 180 ? 14 : edad <= 365 ? 5 : -30;
    const peso = base + reciente + (horario.exacta ? (oficial ? 55 : 24) : horario.concreta ? 5 : 0) - (horario.parcial ? 9 : 0);
    return { ...horario, fuente: f, clase, oficial, edad, peso, firma: horario.horas.join('/') };
  }

  function decide(candidatos) {
    if (!candidatos.length) return { horas: null, estado: 'desconocido', fuentes: [] };
    const orden = [...candidatos].sort((a, b) => b.peso - a.peso || String(a.fuente.u).localeCompare(String(b.fuente.u)));
    const primero = orden[0];
    const cercanos = orden.filter(c => c.peso >= Math.max(42, primero.peso - 15) && c.clase !== 'mapa');
    const divergen = cercanos.filter(c => c.firma !== primero.firma &&
      !(c.parcial && c.horas.every(h => primero.horas.includes(h))));
    if (divergen.length) {
      const comunes = primero.horas.filter(h => divergen.every(c => c.horas.includes(h)));
      return { horas: comunes.length ? comunes : null, estado: 'discrepa', fuentes: [primero, ...divergen], otras: orden };
    }
    const estado = (primero.oficial && (primero.edad === null || primero.edad <= 365) ||
      primero.clase === 'directorio' && primero.edad !== null && primero.edad <= 45) && !primero.parcial
      ? 'publicado' : 'orientativo';
    return { horas: primero.horas, estado, fuentes: [primero], otras: orden };
  }

  function analiza(p, ahora = new Date()) {
    const z = zona(p);
    if (!z) return { zona: '', dias: [] };
    const inicio = +calendario.diaCivil(ahora, z), registros = D.fuentesHorario(p);
    const dias = Array.from({ length: 8 }, (_, i) => {
      const dia = new Date(inicio + i * DIA), d = local(dia);
      if (p.mio) return { dia, horas: horasValidas(D.misas(p, d)), estado: 'personal', fuentes: [] };
      const especial = p.pais === 'es' ? D.especial(d) : '';
      const candidatas = registros.map(f => candidato(f, dia, p, ahora, especial)).filter(Boolean);
      return { dia, ...decide(candidatas) };
    });
    return { zona: z, dias };
  }

  function proxima({ zona: z, dias }, ahora, margen = 0) {
    let hueco = false;
    for (const [i, decision] of dias.entries()) {
      if (!decision.horas || decision.estado === 'discrepa') hueco = true;
      for (const h of decision.horas || []) {
        const t = calendario.instante(decision.dia, h, z);
        if (t && t - ahora >= margen * 6e4) return { ...decision, t, h, i, dia: decision.dia.getUTCDay(), hueco };
      }
    }
    return null;
  }

  return { analiza, proxima, zona };
})();
if (typeof module !== 'undefined') module.exports = Horarios;
