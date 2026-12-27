// Consulta pública de Ember: https://ember.dpgu.me/developers/api/
const Ember = (() => {
  const { RRule, RRuleSet } = typeof module === 'undefined' ? globalThis.rrule : require('./vendor/rrule-2.8.1.min.js');
  const BASE = 'https://ember-mass-times.dpgu.workers.dev';
  const WEB = 'https://ember.dpgu.me';
  const MILISEGUNDOS_DIA = 864e5;
  const FRECUENCIAS = new Set([RRule.YEARLY, RRule.MONTHLY, RRule.WEEKLY, RRule.DAILY]);
  const formatos = new Map(), semanas = new WeakMap();

  function urlCerca(lugar, radio) {
    const parametros = new URLSearchParams({ lat: lugar.la.toFixed(3), lng: lugar.lo.toFixed(3), radiusKm: radio, kind: 'mass', limit: 80 });
    return `${BASE}/churches/near?${parametros}`;
  }

  function urlNombre(q) {
    return `${BASE}/churches?${new URLSearchParams({ q, kind: 'mass', status: 'active', limit: 12 })}`;
  }

  function formato(zona) {
    if (!formatos.has(zona)) formatos.set(zona, new Intl.DateTimeFormat('en-GB', {
      timeZone: zona, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23',
    }));
    return formatos.get(zona);
  }

  function partes(fecha, zona) {
    return Object.fromEntries(formato(zona).formatToParts(fecha).filter(({ type }) => type !== 'literal').map(({ type, value }) => [type, Number(value)]));
  }

  function normaliza(iglesia) {
    const { id, name, lat, lng, timezone, status } = iglesia;
    if (!id || !name || !Number.isFinite(lat) || !Number.isFinite(lng) || (status && status !== 'active')) return null;
    if (!timezone) return null;
    try { formato(timezone); } catch { return null; }
    const servicios = (iglesia.services || []).filter((s) => s.kind === 'mass' && !s.heldAsWordCelebration && typeof s.rrule === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.startTime));
    if (!servicios.length) return null;
    const enlace = /^https:\/\/ember\.dpgu\.me\//.test(iglesia.url || '') ? iglesia.url : `${WEB}/mass-times/`;
    return {
      id: `ember:${id}`, n: name, v: iglesia.city || '', d: iglesia.address || '', region: iglesia.region || '', la: lat, lo: lng,
      pais: iglesia.countryCode?.toLowerCase() || '', tel: iglesia.phoneE164 || '',
      web: (iglesia.links || []).find((a) => a.kind === 'website' && /^https?:\/\//i.test(a.url))?.url || '',
      catolica: true, horario: { zona: timezone, servicios }, enlaceEmber: enlace,
      fu: 'Ember', u: enlace, of: 0, c: String(iglesia.lastVerifiedAt || '').match(/^\d{4}-\d{2}-\d{2}/)?.[0] || '',
    };
  }

  function diasIndicados(valor) {
    return (Array.isArray(valor) ? valor : String(valor || '').split(',')).flatMap((texto) => {
      const m = /^(\d{4})-?(\d{2})-?(\d{2})/.exec(String(texto).trim());
      if (!m) return [];
      const y = Number(m[1]), mes = Number(m[2]), d = Number(m[3]);
      const dia = new Date(Date.UTC(y, mes - 1, d));
      return dia.getUTCMonth() === mes - 1 && dia.getUTCDate() === d ? [dia] : [];
    });
  }

  function fechas(servicio, desde, hasta) {
    try {
      const opciones = RRule.parseString(servicio.rrule);
      if (!FRECUENCIAS.has(opciones.freq)) return [];
      const inicio = opciones.dtstart;
      opciones.dtstart = inicio ? new Date(Date.UTC(inicio.getUTCFullYear(), inicio.getUTCMonth(), inicio.getUTCDate())) : desde;
      const citas = new RRuleSet();
      citas.rrule(new RRule(opciones));
      for (const dia of diasIndicados(servicio.exdate)) citas.exdate(dia);
      for (const dia of diasIndicados(servicio.rdate)) citas.rdate(dia);
      return citas.between(desde, hasta, true);
    } catch { return []; }
  }

  function calendario(horario, ahora) {
    const p = partes(ahora, horario.zona);
    const inicio = Date.UTC(p.year, p.month - 1, p.day), previo = semanas.get(horario);
    if (previo?.inicio === inicio) return previo.dias;
    const dias = Array.from({ length: 8 }, (_, i) => ({ dia: new Date(inicio + i * MILISEGUNDOS_DIA), horas: [] }));
    for (const servicio of horario.servicios) {
      for (const dia of fechas(servicio, dias[0].dia, dias.at(-1).dia)) {
        const i = Math.floor((dia.getTime() - inicio) / MILISEGUNDOS_DIA);
        if (dias[i] && !dias[i].horas.includes(servicio.startTime)) dias[i].horas.push(servicio.startTime);
      }
    }
    for (const d of dias) d.horas.sort();
    semanas.set(horario, { inicio, dias });
    return dias;
  }

  function diaCivil(ahora, zona) {
    const p = partes(ahora, zona);
    return new Date(Date.UTC(p.year, p.month - 1, p.day));
  }

  function instante(dia, hora, zona) {
    const [h, min] = hora.split(':').map(Number);
    const civil = dia.getTime() + (h * 60 + min) * 6e4;
    let t = civil;
    // Corrige el desfase del huso en la fecha de la misa, también tras un cambio de hora.
    for (let i = 0; i < 3; i++) {
      const p = partes(new Date(t), zona);
      const diferencia = civil - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      if (!diferencia) return new Date(t);
      t += diferencia;
    }
    return null;
  }

  function proxima(horario, ahora, margen) {
    for (const [i, { dia, horas }] of calendario(horario, ahora).entries()) {
      for (const h of horas) {
        const t = instante(dia, h, horario.zona);
        if (t && t - ahora >= margen * 6e4) return { t, h, i, dia: dia.getUTCDay() };
      }
    }
    return null;
  }

  return { urlCerca, urlNombre, normaliza, proxima, calendario, diaCivil, instante };
})();
if (typeof module !== 'undefined') module.exports = Ember;
