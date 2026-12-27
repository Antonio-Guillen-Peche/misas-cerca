import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import test from 'node:test';

const require = createRequire(import.meta.url);
const D = require('../datos.js');
const H = require('../horarios.js');
const E = require('../ember.js');
const F = require('../fuentes.js');
const ahora = new Date('2026-12-27T08:30:00Z');
const templo = { id: 'control', n: 'San Andrés de prueba', v: 'Localidad de prueba', pais: 'es',
  la: 40.19, lo: -3.84, catolica: true };
const registro = (id, clase, horas, extra = {}) => ({ ...templo, fu: id, u: `https://${id}.example/horarios`,
  clase, todo: { 0: horas }, ...extra });
const mapa = (id, tags, la = 40.19, lo = -3.84) => ({ type: 'node', id, lat: la, lon: lo,
  tags: { religion: 'christian', amenity: 'place_of_worship', ...tags } });
const para = (...fuentes) => H.analiza({ ...templo, fuentesHorario: fuentes }, ahora).dias[0];

test('La fecha publicada pesa más que una lectura reciente de un horario antiguo', () => {
  const viejo = registro('diocesis', 'diocesis', ['09:00'], { c: '2024-07', consultada: ahora.toISOString() });
  const nuevo = registro('parroquia', 'parroquia', ['12:00'], { c: '2026-12-19' });
  assert.deepEqual(para(viejo, nuevo).horas, ['12:00']);
  assert.deepEqual(para(nuevo, viejo).horas, ['12:00']);
  assert.equal(para(viejo, nuevo).otras.length, 2);
});

test('Un directorio reciente puede superar una ficha oficial antigua', () => {
  const viejo = registro('diocesis', 'diocesis', ['09:00'], { c: '2025-01-21' });
  const nuevo = registro('directorio', 'directorio', ['12:00'], { c: '2026-12-21' });
  assert.deepEqual(para(viejo, nuevo).horas, ['12:00']);
});

test('Dos fuentes plausibles sin una hora en común quedan por confirmar', () => {
  const parroquia = registro('parroquia', 'parroquia', ['11:00'], { c: '2026-12-21' });
  const diocesis = registro('diocesis', 'diocesis', ['12:00'], { c: '2026-12-20' });
  const d = para(parroquia, diocesis);
  assert.equal(d.estado, 'discrepa');
  assert.equal(d.horas, null);
  assert.equal(H.proxima(H.analiza({ ...templo, fuentesHorario: [parroquia, diocesis] }, ahora), ahora), null);
});

test('En desacuerdo solo queda la hora común y conserva la advertencia', () => {
  const a = registro('parroquia', 'parroquia', ['09:00', '11:00']);
  const b = registro('diocesis', 'diocesis', ['10:00', '11:00']);
  assert.deepEqual(para(a, b).horas, ['11:00']);
  assert.equal(para(a, b).estado, 'discrepa');
});

test('Una cancelación publicada para esa fecha prevalece sobre la rutina', () => {
  const a = registro('parroquia', 'parroquia', ['09:00'], { excepciones: [{ fecha: '2026-12-27', horas: [], cancelada: true }] });
  const b = registro('diocesis', 'diocesis', ['09:00']);
  assert.deepEqual(para(a, b).horas, []);
  assert.equal(para(a, b).estado, 'publicado');
});

test('La caché de una web caduca aunque siga accesible en el dispositivo', () => {
  const obsoleta = registro('parroquia', 'parroquia', ['09:00'], { consultada: '2026-12-20T08:30:00Z' });
  assert.equal(para(obsoleta).estado, 'desconocido');
  assert.equal(para(registro('mapa', 'mapa', ['09:00'])).estado, 'orientativo');
});

test('La zona horaria de la iglesia decide la fecha y el instante', () => {
  const m = registro('mapa', 'mapa', ['09:00'], { pais: 'br', la: -23.55, lo: -46.63 });
  const bras = H.analiza({ ...m, fuentesHorario: [m] }, ahora);
  assert.equal(H.proxima(bras, ahora).t.toISOString(), '2026-12-27T12:00:00.000Z');
  assert.equal(H.proxima(bras, ahora).dia, 0);
});

test('Navidad no hereda el horario semanal de mapas', () => {
  const f = registro('mapa', 'mapa', ['09:00'], { todo: { 5: ['12:00'], f: ['13:00'] } });
  assert.equal(H.analiza({ ...templo, fuentesHorario: [f] }, new Date('2026-12-25T01:00Z')).dias[0].horas, null);
});

test('La lectura distingue horarios válidos, condiciones y límites imposibles', () => {
  const tr = F.leeDiocesis([
    'Horario de invierno (Desde el 1 de octubre al 31 de marzo): Laborables y vísperas: 19:00h | Domingos: 13:00h.',
    'Horario de verano (Desde el 1 de abril al 31 de septiembre): Domingos: 10:00h.',
    '(actualizado en julio de 2025)',
  ]);
  assert.equal(tr.temporadas.length, 1);
  assert.equal(tr.c, '2025-07');
  assert.deepEqual(tr.temporadas[0].horas['0'], ['13:00']);
  assert.deepEqual(tr.temporadas[0].horas.v, ['19:00']);
  assert.deepEqual(F.horasDeTexto('11:30 (durante el curso) y 12:00'), { horas: ['12:00'], parcial: true, cierre: false });
  assert.equal(F.horasDeTexto('en el despacho a las 16:00'), null);
  assert.equal(F.periodo('verano', 'Después de Semana Santa al 30 de septiembre').tipo, 'pascua');
});

test('Se filtra por denominación y por perímetro de la localidad', () => {
  const zona = { ...templo, esLocalidad: true,
    forma: { type: 'Polygon', coordinates: [[[-3.85, 40.18], [-3.83, 40.18], [-3.83, 40.20], [-3.85, 40.20], [-3.85, 40.18]]] } };
  const fuentes = [
    mapa(1, { name: 'Parroquia católica de prueba', denomination: 'roman_catholic' }),
    mapa(2, { name: 'Iglesia Evangélica', denomination: 'protestant' }),
    mapa(3, { name: 'Templo sin denominación' }),
    mapa(4, { name: 'Ermita del Cristo', denomination: 'catholic' }, 40.21),
  ];
  assert.deepEqual(D.une(fuentes, zona, 12).map(x => x.id), ['n1']);
});

test('Un templo puede acumular horarios de diversas fuentes sin sustituir el resto', () => {
  const mismaIglesia = mapa(1, { name: templo.n, denomination: 'roman_catholic', mass_times: 'Su 11:00' });
  const f = registro('diocesis', 'diocesis', ['12:00']);
  const p = D.une([mismaIglesia], { ...templo, gps: true }, 12, [f])[0];
  assert.deepEqual(D.fuentesHorario(p).map(x => x.fu).sort(), ['OpenStreetMap', 'diocesis']);
  assert.deepEqual(H.analiza(p, ahora).dias[0].horas, ['12:00']);
});

test('Ember descarta celebraciones de la Palabra y respeta fechas añadidas y anuladas', () => {
  const p = E.normaliza({
    id: 'prueba', name: 'Ermita del Cristo', timezone: 'America/Sao_Paulo', countryCode: 'BR',
    city: 'São Paulo', lat: -23.55, lng: -46.63, status: 'active', url: 'https://ember.dpgu.me/mass-times/prueba/',
    services: [
      { kind: 'mass', rrule: 'FREQ=WEEKLY;BYDAY=SU', startTime: '10:00', exdate: '2026-12-27', rdate: '2026-12-28' },
      { kind: 'mass', rrule: 'FREQ=DAILY', startTime: '08:00', heldAsWordCelebration: 'always' },
      { kind: 'confession', rrule: 'FREQ=DAILY', startTime: '09:00' },
    ],
  });
  assert.equal(p.horario.servicios.length, 1);
  const a = H.analiza(p, ahora);
  assert.deepEqual(a.dias[0].horas, []);
  assert.equal(H.proxima(a, ahora).t.toISOString(), '2026-12-28T13:00:00.000Z');
});

test('Los resultados homónimos se separan por país y el GPS no se cambia por buscar otra localidad', () => {
  const q = { ...templo, id: 'otro', pais: 'co' };
  const l = { n: templo.v, pais: 'es' };
  assert.deepEqual(D.iglesiasPorNombre(templo.n, [], [q, templo], l).map(p => p.id), ['control']);
});

test('Interpreta las etiquetas conocidas y rechaza reglas que no entiende', () => {
  assert.deepEqual(D.osmHoras('Mo-Fr 19:00; Sa 18:00,20:00; Su,PH 10:00,12:00'), { 1: ['19:00'], 2: ['19:00'], 3: ['19:00'], 4: ['19:00'], 5: ['19:00'], 6: ['18:00', '20:00'], 0: ['10:00', '12:00'], f: ['10:00', '12:00'] });
  assert.equal(D.osmHoras('Domingos a las 12'), null);
  assert.equal(D.deOsm(mapa(3, { name: 'Parroquia católica', denomination: 'catholic', service_times: 'Su 11:00 "Adoration"' })).todo, undefined);
});
