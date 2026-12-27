import { createRequire } from 'module'; import assert from 'assert'; import fs from 'fs';
const D = createRequire(import.meta.url)('../datos.js'), P = Object.fromEntries(JSON.parse(fs.readFileSync(new URL('../parroquias.json', import.meta.url))).map((p) => [p.id, p])), d = (s) => new Date(s);
for (const [a, f] of [[2024, '3-31'], [2025, '4-20'], [2026, '4-5'], [2027, '3-28'], [2038, '4-25']]) { const p = D.pascua(a); assert.equal(`${p.getMonth() + 1}-${p.getDate()}`, f); }
const J = P['illescas-juan-pablo'], S = P['cubas-santa-juana'], A = P['cubas-san-andres'];
assert.deepEqual(D.misas(J, d('2026-12-25T12:00')), ['11:30', '13:00']); // Navidad: horario de festivo
assert.deepEqual(D.misas(J, d('2027-03-28T12:00')), ['11:30', '13:00']); assert.deepEqual(D.misas(J, d('2027-03-29T12:00')), ['20:00']); assert.deepEqual(D.misas(J, d('2026-09-30T12:00')), ['20:00']); assert.deepEqual(D.misas(J, d('2026-10-01T12:00')), ['19:00']);
assert.deepEqual(D.misas(S, d('2027-01-02T12:00')), ['9:00', '18:00']); assert.deepEqual(D.misas(S, d('2027-01-09T12:00')), ['9:00']);
assert.equal(D.misas(A, d('2026-12-28T12:00')), null); // el cambio de temporada no se publica
assert.deepEqual(D.misas(A, d('2026-12-27T12:00')), ['10:00', '12:00']);
assert.equal(D.misas(A, d('2027-01-05T12:00')), null); // una víspera no hereda la hora del sábado
assert.equal(D.misas(P['grinon-asuncion'], d('2026-12-28T12:00')), null);
assert.deepEqual(D.misas(P['casarrubuelos-santiago'], d('2026-12-25T10:00')), ['12:00']);
assert.deepEqual(D.misas(P['ugena-san-juan'], d('2027-07-19T10:00')), ['10:30']);
let x = D.proxima(J, d('2026-12-25T16:30')); assert.equal(x.h + x.i, '19:001'); x = D.proxima(J, d('2026-12-28T18:55'), 12); assert.equal(x.i, 1);
assert.deepEqual(D.osmHoras('Mo-Fr 19:00; Sa 18:00,20:00; Su,PH 10:00,12:00'), { 1: ['19:00'], 2: ['19:00'], 3: ['19:00'], 4: ['19:00'], 5: ['19:00'], 6: ['18:00', '20:00'], 0: ['10:00', '12:00'], f: ['10:00', '12:00'] });
assert.deepEqual(D.osmHoras('Su 09:00-10:00'), { 0: ['9:00'] }); assert.equal(D.osmHoras('Domingos a las 12'), null); assert.equal(D.osmHoras('Su[1] 12:00'), null); assert.equal(D.osmHoras('Jul-Aug Su 12:00'), null);
assert.deepEqual(D.horas('10.30, 19:30 y 12'), ['10:30', '12:00', '19:30']); assert.deepEqual(D.horas('nada'), []); assert.deepEqual(D.horas('99:99'), []);
const aqui = { la: 40.19, lo: -3.84 }, o = (id, lat, lon, tags) => ({ type: 'node', id, lat, lon, tags: { religion: 'christian', ...tags } });
const antipodal = D.km({ la: 3 / 37, lo: 0 }, { la: -3 / 37, lo: 180 });
assert.ok(Math.abs(antipodal - Math.PI * 6371) < 0.001);
const U = D.une([o(1, 40.19157, -3.83789, { name: 'Iglesia de San Andrés Apóstol' }), o(2, 40.19159, -3.8379, { name: 'San Andrés', phone: '1' }), o(3, 40.2, -3.84, { name: 'Iglesia Evangélica' }), o(4, 40.2, -3.84, { name: 'Ermita del Cristo', denomination: 'catholic' }), o(5, 40.2, -3.84, {})], Object.values(P), aqui, 3);
assert.deepEqual(U.map((p) => p.id), ['cubas-san-andres', 'cubas-santa-juana', 'grinon-asuncion', 'casarrubuelos-santiago', 'n4']); assert.equal(U[0].la, 40.19157); assert.equal(U[0].tel, '627 483 472');

const localidad = D.lugarBuscado({
  lat: '40.19', lon: '-3.84', addresstype: 'village', name: 'Cubas de la Sagra',
  address: { country_code: 'es' }, boundingbox: ['40.18', '40.20', '-3.85', '-3.83'],
  geojson: { type: 'Polygon', coordinates: [[[-3.85, 40.18], [-3.83, 40.18], [-3.83, 40.20], [-3.85, 40.20], [-3.85, 40.18]]] },
});
const templos = [
  o(10, 40.19, -3.84, { name: 'San Juan Bautista', denomination: 'roman_catholic', mass_times: 'Su 11:00' }),
  o(11, 40.19, -3.84, { name: 'Sin denominación' }),
  o(12, 40.19, -3.84, { name: 'Parroquia veterocatólica', denomination: 'old_catholic' }),
  o(13, 40.19, -3.84, { name: 'Primera Iglesia Bautista' }),
  o(14, 40.21, -3.84, { name: 'San Pedro', denomination: 'catholic', 'addr:city': 'Cubas de la Sagra' }),
];
assert.deepEqual(D.une(templos, [], localidad, 5).map((p) => p.id), ['n10']);
assert.deepEqual(D.une(templos, [], { ...localidad, gps: true }, 5).map((p) => p.id), ['n10', 'n14']);
assert.equal(D.enLocalidad({ v: '28013 Madrid', pais: 'es' }, { n: 'Madrid', pais: 'es' }), true);
assert.equal(D.enLocalidad({ v: 'Madrid', pais: 'co' }, { n: 'Madrid', pais: 'es' }), false);

const parada = { category: 'highway', type: 'bus_stop', addresstype: 'highway', name: 'San Francisco El Grande',
  lat: '40.4100', lon: '-3.7140', address: { city: 'Madrid', country_code: 'es' } };
assert.equal(D.lugarBuscado(parada), null);
assert.equal(D.referenciaTemplo(parada), null);
const nombreCompleto = 'San Francisco el Grande, Madrid';
const contexto = D.separaLocalidad(nombreCompleto, [parada]);
assert.deepEqual(contexto, { nombre: 'San Francisco el Grande', localidad: { n: 'Madrid', pais: 'es' } });
assert.equal(D.separaLocalidad('Madrid', [parada]), null);
const basilica = { n: 'San Francisco El Grande', id: 'madrid', v: 'Madrid', pais: 'es', la: 40.41, lo: -3.71,
  catolica: true, todo: { 0: ['12:00'] } };
const homonima = { ...basilica, id: 'guatemala', v: 'Antigua Guatemala', pais: 'gt', la: 14.55, lo: -90.73 };
const noCatolica = { ...basilica, id: 'otra', n: 'Iglesia evangélica San Francisco El Grande' };
assert.deepEqual(D.iglesiasPorNombre(nombreCompleto, [], [], [homonima, basilica, noCatolica], contexto.localidad)
  .map(p => p.id), ['madrid']);
assert.deepEqual(D.une([], [], { ...basilica, gps: true }, 2, [noCatolica]), []);

const Ember = createRequire(import.meta.url)('../ember.js');
const misaEmber = Ember.normaliza({
  id: 'prueba', name: 'Ermita del Cristo', timezone: 'America/Sao_Paulo', countryCode: 'BR',
  city: 'São Paulo', lat: -23.55, lng: -46.63, status: 'active', url: 'https://ember.dpgu.me/mass-times/prueba/',
  services: [
    { kind: 'mass', rrule: 'FREQ=WEEKLY;BYDAY=SU', startTime: '10:00', exdate: '2026-12-27', rdate: '2026-12-28' },
    { kind: 'mass', rrule: 'FREQ=DAILY', startTime: '08:00', heldAsWordCelebration: 'always' },
    { kind: 'confession', rrule: 'FREQ=DAILY', startTime: '09:00' },
  ],
});
assert.ok(misaEmber.catolica);
assert.equal(misaEmber.horario.servicios.length, 1);
assert.equal(Ember.calendario(misaEmber.horario, d('2026-12-27T12:00Z'))[0].horas.length, 0);
assert.equal(D.proxima(misaEmber, d('2026-12-27T12:00Z')).t.toISOString(), '2026-12-28T13:00:00.000Z');
const dupEmber = { ...misaEmber, la: 40.19, lo: -3.84, n: 'San Juan Bautista', pais: 'es' };
const fusion = D.une(templos, [], localidad, 5, [dupEmber]);
assert.equal(fusion.length, 1);
assert.equal(fusion[0].id, 'n10');
assert.equal(fusion[0].fu, 'Ember');
assert.deepEqual(fusion[0].alias, ['ember:prueba']);
const domingo = d('2027-01-03T07:00:00Z');
assert.deepEqual(D.discrepancias(fusion[0], domingo, D.proxima(fusion[0], domingo)).map((p) => p.fu), ['OpenStreetMap']);
const fija = { ...P['cubas-san-andres'], n: 'San Juan Bautista', la: 40.19001, lo: -3.84001 };
assert.equal(D.une(templos, [fija], localidad, 5, [dupEmber])[0].fu, 'Arciprestazgo de Griñón');
console.log('datos: todo bien');
