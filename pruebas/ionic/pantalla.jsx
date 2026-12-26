import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import {
  IonApp, IonButton, IonButtons, IonContent, IonFooter, IonHeader, IonItem,
  IonLabel, IonList, IonPage, IonSearchbar, IonSegment, IonSegmentButton,
  IonSpinner, IonTabBar, IonTabButton, IonTitle, IonToggle, IonToolbar, setupIonicReact,
} from '@ionic/react';
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import './tema.css';
import {
  actualizaOrigen, ajusta, ampliar, buscaPueblo, cuando, D, datosVista, dist,
  eligeLugar, estimaViaje, inicia, llega, localiza, MISAL, nTel, ordena, porHora, repetir,
  revisa, rutaA, suscribe, ve, VERSION,
} from './estado.js';
import { Aviso, Icono, Iglesias, Simbolo } from './componentes.jsx';
import { Ventana } from './hojas.jsx';

setupIonicReact({ animated: !matchMedia('(prefers-reduced-motion: reduce)').matches });
const MENU = [['inicio', 'cerca', 'Cerca'], ['buscar', 'buscar', 'Buscar'], ['guardadas', 'marca', 'Guardadas'], ['ajustes', 'ajustes', 'Ajustes']];
const TITULOS = { buscar: 'Buscar', guardadas: 'Guardadas', ajustes: 'Ajustes', misal: 'Misal Romano' };
const CIELO = { noche: '#12302f', claro: '#e3efe4', blanco: '#dff4f2' };
const oscuro = matchMedia('(prefers-color-scheme: dark)');

function usaFondo(preferencia) {
  const [estiloOscuro, setEstiloOscuro] = useState(oscuro.matches);
  useEffect(() => {
    const cambia = ({ matches }) => setEstiloOscuro(matches);
    oscuro.addEventListener('change', cambia);
    return () => oscuro.removeEventListener('change', cambia);
  }, []);
  const fondo = preferencia === 'auto' ? (estiloOscuro ? 'noche' : 'blanco') : preferencia;
  useEffect(() => {
    document.documentElement.classList.remove('noche', 'claro', 'blanco');
    document.documentElement.classList.add(fondo);
    document.querySelector('meta[name=theme-color]').content = CIELO[fondo];
    document.querySelector('meta[name=color-scheme]').content = fondo === 'noche' ? 'dark' : 'light';
  }, [fondo]);
  return fondo;
}

function Cabecera({ ruta, abrir }) {
  const inicio = ruta === 'inicio';
  return <IonHeader className="ion-no-border cabecera">
    <IonToolbar>
      <IonButtons slot="start">
        {inicio ? <div className="identidad-cabecera"><Simbolo /><span>Misas <b>cerca</b><small>Pruebas Ionic</small></span></div>
          : <IonButton aria-label="Volver" onClick={() => ve(ruta === 'misal' ? 'ajustes' : 'inicio')}><Icono nombre="atras" slot="icon-only" /></IonButton>}
      </IonButtons>
      {!inicio && <IonTitle>{TITULOS[ruta]}</IonTitle>}
      <IonButtons slot="end">
        {ruta !== 'misal' && <IonButton className="boton-aa" aria-label="Fondo y mapas" aria-haspopup="dialog" onClick={() => abrir('aa')}>Aa</IonButton>}
        {inicio && <IonButton aria-label="Buscar por pueblo" onClick={() => ve('buscar')}><Icono nombre="buscar" slot="icon-only" /></IonButton>}
      </IonButtons>
    </IonToolbar>
  </IonHeader>;
}

function Pestanas({ ruta }) {
  return <IonFooter className="pie-pestanas ion-no-border">
    <IonTabBar aria-label="Secciones" selectedTab={ruta}>
      {MENU.map(([id, icono, titulo]) => <IonTabButton key={id} tab={id} href={id === 'inicio' ? '#' : `#${id}`} selected={ruta === id}
        onClick={e => { e.preventDefault(); ve(id); }}>
        <Icono nombre={icono} /><IonLabel>{titulo}</IonLabel>
      </IonTabButton>)}
    </IonTabBar>
  </IonFooter>;
}

function AvisoOrigen({ s }) {
  if (s.punto || !s.muestraAvisoGps) return null;
  if (s.solicitando) return <p className="texto-secundario" role="status">Buscando tu ubicación…</p>;
  if (!s.falloGps || s.falloGps === s.fallo) return null;
  return <Aviso nombre="cerca" className="aviso-origen">{s.falloGps}{navigator.geolocation && <>
    {' '}<button className="accion-texto" onClick={() => actualizaOrigen({ solicitar: true, actualizarCerca: true })}>Usar mi ubicación</button>
  </>}</Aviso>;
}

function FinalPortada() {
  return <p className="pie-ajustes">© colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>.</p>;
}

function Portada({ s, abrir }) {
  const { lugar, estado, fallo, resultados, punto } = s;
  if (!lugar && !estado) return <>
    <section className="lectura-portada">
      <div className="rotulo-lectura">Iglesias a tu alrededor</div>
      <h1>¿Dónde hay misa?</h1>
      <p>Busca iglesias cercanas y consulta la próxima misa, la dirección y el teléfono disponibles.</p>
      <IonButton className="principal" expand="block" onClick={() => localiza()}><Icono nombre="cerca" slot="start" />Buscar cerca de mí</IonButton>
    </section>
    {fallo && <Aviso>{fallo}</Aviso>}
    <IonList className="lista-iglesias acceso-buscar"><IonItem button detail onClick={() => ve('buscar')}>
      <Icono nombre="buscar" slot="start" /><IonLabel><h3>Buscar por pueblo o ciudad</h3><p>Para un viaje o si no quieres dar tu ubicación</p></IonLabel>
    </IonItem></IonList>
  </>;
  if (estado === 'sitio' || (estado && !resultados.length)) return <div className="estado-centrado" role="status">
    <IonSpinner name="crescent" /><p>{estado === 'sitio' ? 'Buscando dónde estás…' : 'Buscando iglesias…'}</p>
  </div>;

  const donde = lugar.gps ? (punto ? 'cerca de ti' : 'en tu última zona') : `en ${lugar.n}`;
  const orden = punto ? s.aj.orden : 'hora';
  const m = resultados.filter(p => p.y).sort((a, b) => (
    Math.floor(a.y.t / 18e5) - Math.floor(b.y.t / 18e5)
    || Number(a.discrepan) - Number(b.discrepan)
    || Number(!!(b.of || b.mio)) - Number(!!(a.of || a.mio))
    || (a.k ?? Infinity) - (b.k ?? Infinity)
    || a.n.localeCompare(b.n, 'es')
  ))[0];
  const especial = (lugar.pais === 'es' || resultados.some(p => p.pais === 'es')) && D.especial(new Date());
  return <>
    {m ? <section className="lectura-portada">
      <div className="rotulo-lectura">{m.discrepan ? 'Horario por confirmar' : 'Próxima misa'} {donde}</div>
      <h1>{cuando(m.y)}, {m.y.h}</h1>
      <div className="referencia-lectura">{[m.n, m.v].filter(Boolean).join(' · ')}</div>
      {m.k != null && <p>A {dist(m.k)} de ti{estimaViaje(m) ? `, ${llega(m.k)}` : ''}.</p>}
      {m.discrepan ? <p>Los horarios publicados difieren.</p> : !m.of && !m.mio && <p>Horario orientativo.</p>}
      <div className="acciones-portada">
        <IonButton className="principal" href={rutaA(m)} target="_blank" rel="noopener noreferrer"><Icono nombre="ruta" slot="start" />Cómo llegar<Icono nombre="flecha" slot="end" /></IonButton>
        {m.tel && <IonButton className="icono-portada" href={`tel:${nTel(m)}`} aria-label="Llamar a la parroquia"><Icono nombre="tel" slot="icon-only" /></IonButton>}
        <IonButton className="icono-portada" aria-label="Ver el horario completo" onClick={() => abrir('iglesia', m)}><Icono nombre="info" slot="icon-only" /></IonButton>
      </div>
    </section> : <section className="lectura-portada">
      <div className="rotulo-lectura">Iglesias {donde}</div>
      <h1>{resultados.length ? 'Sin horario disponible' : 'Sin iglesias católicas encontradas'}</h1>
      <p>{resultados.length ? 'Abre una iglesia para consultar su web o llamar.' : lugar.gps ? 'Prueba a buscar más lejos o por localidad.' : 'Prueba a buscar otra localidad.'}</p>
    </section>}
    {especial && <Aviso>Hoy es {especial}. Las parroquias suelen cambiar el horario. Confírmalo antes de ir.</Aviso>}
    {fallo && <Aviso>{fallo} <button className="accion-texto" onClick={repetir}>Reintentar</button></Aviso>}
    <div className="titulo-lista">
      <h2>{resultados.length} {resultados.length === 1 ? 'iglesia católica' : 'iglesias católicas'} {lugar.gps && punto ? `a ${s.radio || 5} km` : donde}</h2>
      <IonButton fill="clear" size="small" onClick={repetir} disabled={!!estado}>{estado ? 'Buscando…' : 'Actualizar'}</IonButton>
    </div>
    {resultados.length > 0 && <AvisoOrigen s={s} />}
    <IonSegment className="ordenar" aria-label="Ordenar iglesias" value={orden} onIonChange={e => {
      const solicitada = e.detail.value;
      if (solicitada === 'distancia' && !punto) e.currentTarget.value = 'hora';
      if (solicitada) ordena(solicitada);
    }}>
      <IonSegmentButton value="distancia" disabled={!punto && s.solicitando}><IonLabel>Por distancia</IonLabel></IonSegmentButton>
      <IonSegmentButton value="hora" onClick={() => { if (orden === 'hora' && s.muestraAvisoGps) ordena('hora'); }}><IonLabel>Por hora</IonLabel></IonSegmentButton>
    </IonSegment>
    {resultados.length > 0 && <Iglesias iglesias={orden === 'hora' ? [...resultados].sort(porHora) : resultados} abrir={p => abrir('iglesia', p)} />}
    {lugar.gps && (s.radio || 5) < 50 && <IonButton className="principal" expand="block" disabled={!!estado} onClick={ampliar}><Icono nombre="buscar" slot="start" />Buscar más lejos</IonButton>}
    <FinalPortada />
  </>;
}

function Buscador({ s }) {
  const [texto, setTexto] = useState('');
  const barra = useRef(null);
  async function buscar(e) {
    e.preventDefault();
    const consulta = texto.trim();
    if (consulta.length < 2) return;
    const input = await barra.current?.getInputElement();
    input?.blur();
    buscaPueblo(consulta);
  }
  return <>
    <form className="busqueda" role="search" onSubmit={buscar}>
      <IonSearchbar ref={barra} id="q" value={texto} onIonInput={e => setTexto(e.detail.value || '')} enterkeyhint="search"
        onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) buscar(e); }} aria-label="Pueblo, ciudad o dirección" placeholder="Pueblo, ciudad o dirección" autocomplete="off" />
      <IonButton type="submit" disabled={texto.trim().length < 2}>Buscar</IonButton>
    </form>
    <p className="texto-secundario" role="status">{s.mensajeBusqueda}</p>
    {s.coincidencias.length > 0 && <IonList className="lista-iglesias" id="lq" aria-label="Localidades encontradas">
      {s.coincidencias.map(({ etiqueta, lugar }) => {
        const [nombre, ...ambito] = etiqueta.split(', ');
        return <IonItem button key={lugar.clave} onClick={() => eligeLugar(lugar)}><Icono nombre="cerca" slot="start" />
          <IonLabel><h3>{nombre}</h3><p>{ambito.join(', ') || lugar.n}</p></IonLabel>
        </IonItem>;
      })}
    </IonList>}
    <IonButton className="principal" expand="block" onClick={() => localiza()}><Icono nombre="cerca" slot="start" />Cerca de mí</IonButton>
  </>;
}

function Guardadas({ s, abrir }) {
  if (!s.favoritas.length) return <div className="estado-centrado">
    <Icono nombre="marca" /><p>{s.hayGuardadas ? 'Pendientes de confirmar como católicas' : 'Aún no hay parroquias guardadas.'}</p>
    <p className="texto-secundario">{s.hayGuardadas ? 'Vuelve a buscar en la localidad de la iglesia.' : 'Abre una iglesia y toca Guardar.'}</p>
  </div>;
  return <>
    <h2 className="titulo-pagina">Tus parroquias</h2><AvisoOrigen s={s} />
    <Iglesias iglesias={s.favoritas} abrir={p => abrir('iglesia', p)} />
    {!s.punto && !s.muestraAvisoGps && navigator.geolocation && <IonButton fill="clear" onClick={() => actualizaOrigen({ solicitar: true })}>Usar mi ubicación</IonButton>}
    <p className="pie-ajustes">Se ven también sin conexión.</p>
  </>;
}

function Ajustes({ s, abrir }) {
  const opciones = [
    ['mapa', 'Fondo y mapas', 'aa'], ['info', 'De dónde salen los horarios', 'fuentes'],
    ['actualizar', 'Buscar actualizaciones', 'version'], ['instalar', 'Instalación y uso sin conexión', 'instalar'],
  ];
  return <>
    <h2 className="titulo-pagina">Opciones</h2>
    <IonList className="lista-iglesias lista-ajustes" aria-label="Opciones">
      {opciones.map(([icono, titulo, tipo]) => <IonItem button detail key={tipo} onClick={() => abrir(tipo)}>
        <Icono nombre={icono} slot="start" /><IonLabel>{titulo}</IonLabel>
      </IonItem>)}
      <IonItem button detail onClick={() => ve('misal')}><Icono nombre="libro" slot="start" /><IonLabel>Abrir el Misal</IonLabel></IonItem>
    </IonList>
    <p className="pie-ajustes">Versión {VERSION}</p>
    <h2 className="titulo-pagina">Menús emergentes</h2>
    <IonList className="lista-iglesias lista-ajustes">
      <IonItem lines="none"><IonToggle checked={s.aj.desenfoque} onIonChange={e => ajusta('desenfoque', e.detail.checked)}>
        Desenfocar el fondo
      </IonToggle></IonItem>
    </IonList>
  </>;
}

function MarcoMisal({ fondo }) {
  const observa = useRef(null);
  useEffect(() => () => {
    observa.current?.disconnect();
    document.documentElement.style.removeProperty('--cielo');
    document.querySelector('meta[name=theme-color]').content = CIELO[fondo];
  }, [fondo]);
  function alCargar({ currentTarget }) {
    observa.current?.disconnect();
    try {
      const documento = currentTarget.contentDocument;
      const color = () => {
        const tono = documento?.querySelector('meta[name=theme-color]')?.content;
        if (/^#[0-9a-f]{6}$/i.test(tono || '')) {
          document.documentElement.style.setProperty('--cielo', tono);
          document.querySelector('meta[name=theme-color]').content = tono;
        }
      };
      color();
      if (documento?.head) {
        observa.current = new MutationObserver(color);
        observa.current.observe(documento.head, { subtree: true, attributes: true, attributeFilter: ['content'] });
      }
    } catch {}
  }
  return <iframe className="marco-misal" src={MISAL} onLoad={alCargar} title="Misal Romano" allow="autoplay; fullscreen; screen-wake-lock" />;
}

function App() {
  const revision = useSyncExternalStore(suscribe, revisa);
  const s = useMemo(() => datosVista(), [revision]);
  const fondo = usaFondo(s.aj.fondo);
  const contenido = useRef(null);
  const avisoMostrado = useRef(false);
  const [hoja, setHoja] = useState(null);
  const [abierta, setAbierta] = useState(false);
  function abrir(tipo, iglesia) {
    setHoja({ tipo, iglesia });
    setAbierta(true);
    if (tipo === 'version') avisoMostrado.current = true;
  }
  useEffect(() => { contenido.current?.scrollToTop(0); }, [s.ruta]);
  useEffect(() => {
    if (s.actualizacion && !abierta && !avisoMostrado.current) abrir('version');
  }, [s.actualizacion, abierta]);
  useEffect(() => {
    const retrocede = () => setAbierta(false);
    addEventListener('popstate', retrocede);
    return () => removeEventListener('popstate', retrocede);
  }, []);
  let pantalla;
  if (s.ruta === 'buscar') pantalla = <Buscador s={s} />;
  else if (s.ruta === 'guardadas') pantalla = <Guardadas s={s} abrir={abrir} />;
  else if (s.ruta === 'ajustes') pantalla = <Ajustes s={s} abrir={abrir} />;
  else pantalla = <Portada s={s} abrir={abrir} />;
  return <IonApp className={`misas-app${abierta && s.aj.desenfoque ? ' fondo-desenfocado' : ''}`}>
    <IonPage>
      <Cabecera ruta={s.ruta} abrir={abrir} />
      {s.ruta === 'misal' ? <MarcoMisal fondo={fondo} /> : <>
        <IonContent ref={contenido} className="contenido-misas">
          <main className="pantalla" id="contenido" key={s.ruta} data-vista={s.ruta}>{pantalla}</main>
        </IonContent>
        <Pestanas ruta={s.ruta} />
      </>}
    </IonPage>
    <Ventana hoja={hoja} abierta={abierta} s={s} abrir={abrir} cerrar={() => setAbierta(false)} alCerrar={() => { setAbierta(false); setHoja(null); }} />
  </IonApp>;
}

document.title = 'Misas Cerca · Prueba Ionic';
createRoot(document.getElementById('root')).render(<App />);
inicia();
