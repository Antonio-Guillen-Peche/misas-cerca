import { useEffect, useRef, useState } from 'react';
import { IonButton, IonInput, IonLabel, IonModal, IonSegment, IonSegmentButton, IonSpinner } from '@ionic/react';
import {
  ajusta, alternaGuardada, buscaP, compruebaVersion, D, direccion, dist, Ember,
  enMapa, enRed, estaGuardada, fecha, instalaVersion, nota, nTel, rutaA, tieneNota, VERSION,
} from './estado.js';
import { Icono } from './componentes.jsx';

const DIAS = [1, 2, 3, 4, 5, 6, 0];
const ALTURAS = [0, 0.6, 1];
const ALTURAS_CORTAS = [0, 1];
const TITULOS = {
  aa: 'Fondo y mapas', fuentes: 'De dónde salen los horarios', instalar: 'Instalación y uso sin conexión',
  version: 'Actualizaciones', editar: 'Horario de misas',
};

function Externo({ href, children }) {
  return /^https?:\/\//i.test(href || '') ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> : <>{children}</>;
}

function Semanal({ tabla, destacado, personal = false }) {
  if (!tabla) return null;
  const filas = [];
  const nombre = i => i === 0 ? (personal ? 'Domingos y festivos' : 'Domingos') : i === 'f' ? 'Festivos' : i === 'v' ? 'Vísperas de festivo' : D.DIAS[i];
  for (const i of [...DIAS, ...['f', 'v'].filter(dia => tabla[dia])]) {
    const texto = tabla[i] ? tabla[i].join(' · ') || 'Sin misa' : 'No consta';
    const anterior = filas.at(-1);
    if (anterior?.texto === texto && i > 0 && i < 7) anterior.ultimo = i;
    else filas.push({ primero: i, ultimo: i, texto, sinHoras: !tabla[i]?.length });
  }
  return <table className="tabla"><tbody>{filas.map(({ primero, ultimo, texto, sinHoras }) => {
    const activo = primero === destacado || (Number.isInteger(primero) && destacado >= primero && destacado <= ultimo);
    const titulo = primero === ultimo ? nombre(primero) : `${nombre(primero)} ${ultimo - primero === 1 ? 'y' : 'a'} ${nombre(ultimo).toLowerCase()}`;
    return <tr key={primero} className={activo ? 'es-hoy' : undefined}><th scope="row">{titulo}</th><td className={sinHoras ? 'sin' : undefined}>{texto}</td></tr>;
  })}</tbody></table>;
}

function Horario({ iglesia: p, hoy }) {
  if (p.horario && !p.mio) return <table className="tabla"><tbody>
    {Ember.calendario(p.horario, hoy).slice(0, 7).map(({ dia, horas }, i) => <tr key={dia.toISOString()} className={i === 0 ? 'es-hoy' : undefined}>
      <th scope="row">{D.DIAS[dia.getUTCDay()]} {dia.getUTCDate()}/{dia.getUTCMonth() + 1}</th>
      <td className={horas.length ? undefined : 'sin'}>{horas.length ? horas.join(' · ') : 'Sin horario publicado'}</td>
    </tr>)}
  </tbody></table>;
  if (!p.mio && p.inv && p.ver && !p.tv) return <>
    <h4>Invierno</h4><Semanal tabla={p.inv} /><h4>Verano</h4><Semanal tabla={p.ver} />
  </>;
  const tabla = D.tabla(p, hoy);
  if (!tabla) return null;
  const festivo = (p.pais === 'es' || p.fija) && D.precepto(hoy);
  return <Semanal tabla={tabla} destacado={festivo ? (p.mio ? 0 : 'f') : hoy.getDay()} personal={!!p.mio} />;
}

function Ficha({ p, editar }) {
  const [dir, setDir] = useState(p.d || p.v || 'Buscando la dirección…');
  const [error, setError] = useState('');
  useEffect(() => {
    let vigente = true;
    direccion(p).then(d => { if (vigente) setDir(d); }).catch(() => { if (vigente) setDir(p.v || 'Dirección: no consta'); });
    return () => { vigente = false; };
  }, [p.id, p.d]);
  const hoy = new Date();
  const guardada = estaGuardada(p);
  const estacion = p.tv && (p.inv || p.ver) && !p.mio ? (D.verano(p, hoy) ? 'verano' : 'invierno') : '';
  const tablaVisible = !!(p.horario || (!p.mio && p.inv && p.ver && !p.tv) || D.tabla(p, hoy));
  const alternas = D.discrepancias(p, hoy, p.y || D.proxima(p, hoy));
  const especial = (p.pais === 'es' || p.fija) && D.especial(hoy);
  return <>
    <p className="direccion"><span data-dir>{dir}</span><small>{p.tel ? `Teléfono ${p.tel}` : 'Teléfono: no consta'}</small>{p.k != null && <small>A {dist(p.k)} de ti</small>}</p>
    <div className="acciones-ficha">
      <IonButton href={rutaA(p)} target="_blank" rel="noopener noreferrer" fill="outline"><span className="accion-ficha"><Icono nombre="ruta" />Cómo llegar</span></IonButton>
      {p.tel ? <IonButton href={`tel:${nTel(p)}`} fill="outline"><span className="accion-ficha"><Icono nombre="tel" />Llamar</span></IonButton>
        : <IonButton href={enMapa(p)} target="_blank" rel="noopener noreferrer" fill="outline"><span className="accion-ficha"><Icono nombre="tel" />Buscar teléfono</span></IonButton>}
      <IonButton fill="outline" aria-pressed={guardada} onClick={() => setError(alternaGuardada(p) ? '' : 'No se ha podido guardar en este dispositivo.')}>
        <span className="accion-ficha"><Icono nombre="marca" />{guardada ? 'Guardada' : 'Guardar'}</span>
      </IonButton>
    </div>
    {error && <p className="texto-secundario" role="status">{error}</p>}
    <h3>Misas{estacion ? ` · horario de ${estacion}` : ''}</h3>
    {alternas.length > 0 && <p className="texto-secundario"><strong>Horario por confirmar.</strong>{' '}
      {alternas.map((a, i) => <span key={a.u}>{i > 0 && ' y '}<Externo href={a.u}>{a.fu}</Externo></span>)}
      {alternas.length === 1 ? ' publica ' : ' publican '}horas distintas para ese día.</p>}
    <Horario iglesia={p} hoy={hoy} />
    {!tablaVisible && <p className="texto-secundario">{estacion && D.conHorario(p) ? `No consta el horario de ${estacion}.` : p.crudo ? `El mapa lo publica así. «${p.crudo}»` : 'No hay horario disponible en las fuentes consultadas.'}
      {p.tel && ' Consulta el horario con la parroquia.'}</p>}
    {especial && <p className="texto-secundario"><strong>Hoy es {especial}.</strong> El horario puede ser distinto.</p>}
    {p.mio ? <p className="texto-secundario">Horario apuntado por ti el {fecha(p.cm)}.</p> : (tablaVisible || p.crudo) && <>
      <p className="texto-secundario"><Externo href={p.u}>{p.fu}</Externo>{!p.of && ' · horario orientativo'}
        {p.c && ` · ${p.of ? 'Fuente consultada' : 'Fecha indicada por la fuente'} el ${fecha(p.c)}`}.</p>
      {p.nota && <p className="texto-secundario">{p.nota}</p>}
    </>}
    {p.enlaceEmber && (p.fu !== 'Ember' || p.mio) && <p className="texto-secundario">Ficha adicional en <Externo href={p.enlaceEmber}>Ember</Externo>.</p>}
    <div className="enlaces-ficha">
      <IonButton href={enRed(p)} fill="clear" target="_blank" rel="noopener noreferrer">Buscar el horario en internet<Icono nombre="der" slot="end" /></IonButton>
      {p.web && <IonButton href={p.web} fill="clear" target="_blank" rel="noopener noreferrer">Web de la parroquia<Icono nombre="der" slot="end" /></IonButton>}
      <IonButton fill="clear" onClick={editar}>{tablaVisible ? 'Corregir el horario' : 'Apuntar el horario'}<Icono nombre="lapiz" slot="end" /></IonButton>
    </div>
  </>;
}

function Editar({ p, volver }) {
  const [horas, setHoras] = useState(() => {
    const ahora = new Date();
    const base = p.mio || D.tabla(p, ahora) || (p.horario ? Object.fromEntries(Ember.calendario(p.horario, ahora).slice(0, 7).map(({ dia, horas }) => [dia.getUTCDay(), horas])) : {});
    return Object.fromEntries(DIAS.map(i => [i, (base[i] || []).join(', ')]));
  });
  const [tel, setTel] = useState(p.tel || '');
  const [mensaje, setMensaje] = useState('Se guarda solo en este dispositivo.');
  const campos = useRef({});
  function guarda(e) {
    e.preventDefault();
    const tabla = Object.fromEntries(DIAS.map(i => [i, D.horas(horas[i])]));
    const invalida = DIAS.find(i => horas[i].trim() && !tabla[i].length);
    if (invalida != null) {
      setMensaje('Hay una hora que no se entiende. Escríbela así: 19:30');
      campos.current[invalida]?.setFocus();
      return;
    }
    if (nota(p, DIAS.some(i => tabla[i].length) ? tabla : null, tel.trim())) volver();
    else setMensaje('No se ha podido guardar en este dispositivo.');
  }
  function borra() {
    if (nota(p, null, '')) volver();
    else setMensaje('No se ha podido quitar el horario en este dispositivo.');
  }
  return <form className="formulario-horarios" onSubmit={guarda}>
    <p className="texto-secundario">{p.n}. Separa las horas con comas, por ejemplo 10:30, 19:30. Deja vacío el día sin misa.</p>
    {DIAS.map(i => <IonInput key={i} ref={elemento => { campos.current[i] = elemento; }} label={i ? D.DIAS[i] : 'Domingo y festivos'}
      labelPlacement="stacked" fill="outline" placeholder="Sin misa" value={horas[i]} onIonInput={e => setHoras(anterior => ({ ...anterior, [i]: e.detail.value || '' }))} />)}
    <IonButton fill="clear" onClick={() => setHoras(anterior => ({ ...anterior, 2: anterior[1], 3: anterior[1], 4: anterior[1], 5: anterior[1] }))}>Repetir el lunes hasta el viernes</IonButton>
    <IonInput label="Teléfono" labelPlacement="stacked" type="tel" fill="outline" value={tel} onIonInput={e => setTel(e.detail.value || '')} />
    <p className="texto-secundario" role="status">{mensaje}</p>
    <IonButton type="submit" expand="block" className="principal">Guardar</IonButton>
    {tieneNota(p) && <IonButton fill="clear" onClick={borra}>Quitar mi horario</IonButton>}
  </form>;
}

function Segmento({ titulo, opciones, valor, alCambiar }) {
  return <IonSegment aria-label={titulo} value={valor} onIonChange={e => { if (e.detail.value) alCambiar(e.detail.value); }}>
    {opciones.map(([val, label]) => <IonSegmentButton key={val} value={val}><IonLabel>{label}</IonLabel></IonSegmentButton>)}
  </IonSegment>;
}

function Fondo({ ajustes, cerrar }) {
  return <>
    <h3>Fondo</h3>
    <Segmento titulo="Fondo" opciones={[["auto", "Auto"], ["blanco", "Blanco"], ["claro", "Claro"], ["noche", "Noche"]]} valor={ajustes.fondo} alCambiar={valor => ajusta('fondo', valor)} />
    <h3>Abrir «Cómo llegar» con</h3>
    <Segmento titulo="Mapas" opciones={[["auto", "Auto"], ["apple", "Apple"], ["google", "Google"]]} valor={ajustes.mapas} alCambiar={valor => ajusta('mapas', valor)} />
    <IonButton className="principal" expand="block" onClick={cerrar}>Listo</IonButton>
  </>;
}

function Fuentes({ cerrar }) {
  return <>
    <h3>Parroquias y diócesis</h3><p className="texto-secundario">Los horarios publicados por la iglesia tienen prioridad. En su ficha puedes consultar el enlace y la fecha, cuando constan.</p>
    <h3>Ember y OpenStreetMap</h3><p className="texto-secundario"><Externo href="https://ember.dpgu.me/app/">Ember</Externo> aporta horarios. <Externo href="https://www.openstreetmap.org/copyright">OpenStreetMap</Externo> aporta ubicaciones y algunos horarios orientativos.</p>
    <h3>Tu ubicación</h3><p className="texto-secundario">Las distancias se calculan aquí. Al buscar cerca de ti se consulta a los proveedores con tu ubicación redondeada a unos 100 metros. Al buscar por localidad los proveedores reciben la zona elegida. <Externo href="https://operations.osmfoundation.org/policies/nominatim/">Nominatim</Externo> resuelve el nombre de la localidad.</p>
    <h3>Tu horario</h3><p className="texto-secundario">Puedes apuntar un horario para consultarlo en este dispositivo.</p>
    <IonButton className="principal" expand="block" onClick={cerrar}>Listo</IonButton>
  </>;
}

function Instalar({ cerrar }) {
  return <>
    <h3>En iPhone y iPad</h3><p className="texto-secundario">Abre esta página en Safari, toca Compartir y elige «Añadir a pantalla de inicio».</p>
    <h3>En Android</h3><p className="texto-secundario">En el menú de Chrome, elige «Instalar aplicación».</p>
    <h3>Sin conexión</h3><p className="texto-secundario">Se ven la última búsqueda y las parroquias guardadas en esta prueba.</p>
    <IonButton className="principal" expand="block" onClick={cerrar}>Listo</IonButton>
  </>;
}

function Version({ cerrar }) {
  const [estado, setEstado] = useState('comprueba');
  useEffect(() => {
    let vigente = true;
    compruebaVersion().then(disponible => { if (vigente) setEstado(disponible ? 'disponible' : 'al-dia'); })
      .catch(() => { if (vigente) setEstado('error'); });
    return () => { vigente = false; };
  }, []);
  const mensajes = {
    comprueba: 'Buscando actualizaciones…',
    'al-dia': `No hay actualizaciones. Ya tienes la última versión, la ${VERSION}.`,
    disponible: 'Hay una actualización disponible. Tus parroquias y horarios se conservan.',
    instala: 'Actualizando…',
    error: `No se ha podido comprobar si hay actualizaciones. Tienes la versión ${VERSION}.`,
  };
  return <>
    <p className="mensaje-version" role="status">{mensajes[estado]}</p>
    {estado === 'comprueba' || estado === 'instala' ? <div className="acciones-version"><IonSpinner name="crescent" aria-hidden="true" /></div>
      : <div className="acciones-version"><IonButton className="principal" expand="block" onClick={estado === 'disponible' ? () => setEstado(instalaVersion() ? 'instala' : 'al-dia') : cerrar}>
        {estado === 'disponible' ? 'Actualizar ahora' : 'Cerrar'}
      </IonButton></div>}
  </>;
}

export function Ventana({ hoja, abierta, s, abrir, cerrar, alCerrar }) {
  const ref = useRef(null);
  const tipo = hoja?.tipo;
  const iglesia = hoja?.iglesia;
  const p = iglesia && (buscaP(iglesia.id) || iglesia);
  const ficha = tipo === 'iglesia';
  const alta = ficha || tipo === 'editar';
  const titulo = ficha ? p.n : TITULOS[tipo];
  useEffect(() => {
    if (abierta && tipo === 'editar') ref.current?.setCurrentBreakpoint(1).catch(() => {});
  }, [abierta, tipo]);
  let contenido;
  if (ficha) contenido = <Ficha key={p.id} p={p} editar={() => abrir('editar', p)} />;
  else if (tipo === 'editar') contenido = <Editar key={p.id} p={p} volver={() => abrir('iglesia', p)} />;
  else if (tipo === 'aa') contenido = <Fondo ajustes={s.aj} cerrar={cerrar} />;
  else if (tipo === 'fuentes') contenido = <Fuentes cerrar={cerrar} />;
  else if (tipo === 'instalar') contenido = <Instalar cerrar={cerrar} />;
  else if (tipo === 'version') contenido = <Version cerrar={cerrar} />;
  if (!hoja) return null;
  return <IonModal ref={ref} isOpen={abierta} aria-label={titulo} className={`hoja-ionic ${alta ? 'hoja-alta' : ''} ${tipo === 'version' ? 'hoja-version' : ''}`}
    breakpoints={alta ? ALTURAS : ALTURAS_CORTAS} initialBreakpoint={ficha ? 0.6 : 1} handle={ficha}
    handleBehavior={ficha ? 'cycle' : 'none'}
    expandToScroll={ficha} onDidDismiss={alCerrar}>
    <section className="hoja-interior">
      <header className="hoja-cabecera"><h2 id="titulo-ventana">{titulo}</h2><IonButton fill="clear" aria-label="Cerrar ventana" onClick={cerrar}><Icono nombre="cerrar" slot="icon-only" /></IonButton></header>
      <div className="hoja-contenido">{contenido}</div>
    </section>
  </IonModal>;
}
