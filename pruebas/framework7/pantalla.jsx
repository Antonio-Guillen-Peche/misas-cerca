import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import Framework7 from 'framework7';
import Framework7React, { App, List, Navbar, Page, Preloader, Searchbar, Toggle, Toolbar, View } from 'framework7-react';
import Sheet from 'framework7/components/sheet';
import Search from 'framework7/components/searchbar';
import Switch from 'framework7/components/toggle';
import Loading from 'framework7/components/preloader';
import FormInput from 'framework7/components/input';
import 'framework7/css';
import 'framework7/components/sheet/css';
import 'framework7/components/searchbar/css';
import 'framework7/components/toggle/css';
import 'framework7/components/preloader/css';
import 'framework7/components/input/css';
import './tema.css';
import {
  actualizaOrigen, ajusta, ampliar, buscaPueblo, cuando, D, datosVista, dist,
  eligeLugar, estimaViaje, inicia, llega, localiza, MISAL, nTel, ordena, porHora, repetir,
  revisa, rutaA, suscribe, ve, VERSION,
} from './estado.js';
import { Accion, Aviso, Iglesias, Selector } from './componentes.jsx';
import { Icono, Simbolo } from './iconos.jsx';
import { Ventana } from './hojas.jsx';

Framework7.use([Framework7React, Sheet, Search, Switch, Loading, FormInput]);
const MENU = [['inicio', 'cerca', 'Cerca'], ['buscar', 'buscar', 'Buscar'], ['guardadas', 'marca', 'Guardadas'], ['ajustes', 'rueda', 'Ajustes']];
const TITULOS = { buscar: 'Buscar', guardadas: 'Guardadas', ajustes: 'Ajustes', misal: 'Misal Romano' };
const CIELO = { noche: '#12302f', claro: '#e3efe4', blanco: '#dff4f2' };
const oscuro = matchMedia('(prefers-color-scheme: dark)');
const HOJA_HISTORIAL = 'misasFramework7Hoja';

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

function Cabecera({ ruta, abrir, hoja }) {
  const inicio = ruta === 'inicio';
  return <Navbar className="cabecera" outline={false} role="banner">
    <div className="barra-contenido">
      {inicio ? <div className="marca"><Simbolo /><span>Misas cerca</span></div>
        : <Accion className="boton-cabecera volver" aria-label="Volver" onClick={() => ve(ruta === 'misal' ? 'ajustes' : 'inicio')}><Icono nombre="atras" /></Accion>}
      {!inicio && <div className="titulo-cabecera">{TITULOS[ruta]}</div>}
      {ruta !== 'misal' && <div className="acciones-cabecera">
        <Accion className="boton-cabecera boton-aa" aria-label="Fondo y mapas" aria-haspopup="dialog" aria-expanded={hoja?.abierta && hoja.tipo === 'aa'} onClick={() => abrir('aa')}>Aa</Accion>
        {inicio && <Accion className="boton-cabecera" aria-label="Buscar por pueblo" onClick={() => ve('buscar')}><Icono nombre="buscar" /></Accion>}
      </div>}
    </div>
  </Navbar>;
}

function Pestanas({ ruta }) {
  const indice = MENU.findIndex(([id]) => id === ruta);
  return <Toolbar bottom outline={false} tabbar tabbarLabels className="pie-pestanas" role="navigation" aria-label="Secciones">
    <div className="indicador" aria-hidden="true" style={{ transform: `translateX(${indice * 100}%)` }} />
    {MENU.map(([id, icono, titulo]) => <Accion key={id} className="pestana" data-tab={id}
      aria-current={ruta === id ? 'page' : undefined} onClick={() => ve(id)}><Icono nombre={icono} /><span>{titulo}</span></Accion>)}
  </Toolbar>;
}

function AvisoOrigen({ s }) {
  if (s.punto || !s.muestraAvisoGps) return null;
  if (s.solicitando) return <p className="texto-secundario aviso-origen" role="status">Buscando tu ubicación…</p>;
  if (!s.falloGps || s.falloGps === s.fallo) return null;
  return <Aviso nombre="cerca" className="aviso-origen">{s.falloGps}{navigator.geolocation && <>
    {' '}<button type="button" className="accion-texto" onClick={() => actualizaOrigen({ solicitar: true, actualizarCerca: true })}>Usar mi ubicación</button>
  </>}</Aviso>;
}

function Portada({ s, abrir }) {
  const { lugar, estado, fallo, resultados, punto } = s;
  if (!lugar && !estado) return <>
    <section className="lectura-portada">
      <div className="rotulo-lectura">Iglesias a tu alrededor</div>
      <h1>¿Dónde hay misa?</h1>
      <p>La app busca las iglesias cercanas y te dice la próxima misa. Si no hay horario publicado, te da la dirección y el teléfono.</p>
      <div className="continuar"><Accion className="principal" onClick={() => localiza()}><Icono nombre="cerca" />Buscar cerca de mí</Accion></div>
    </section>
    {fallo && <Aviso>{fallo}</Aviso>}
    <Accion className="acceso" onClick={() => ve('buscar')}>
      <Icono nombre="buscar" /><span><strong>Buscar por pueblo o ciudad</strong><small>Para un viaje o si no quieres dar tu ubicación</small></span><Icono nombre="der" />
    </Accion>
  </>;
  if (estado === 'sitio' || (estado && !resultados.length)) return <div className="estado-centrado" role="status">
    <Preloader size={32} /><p>{estado === 'sitio' ? 'Buscando dónde estás…' : 'Buscando iglesias…'}</p>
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
      <div className="continuar">
        <Accion className="principal como-llegar" href={rutaA(m)} target="_blank" rel="noopener noreferrer"><Icono nombre="ruta" />Cómo llegar<Icono nombre="flecha" /></Accion>
        {m.tel && <Accion className="icono-portada" href={`tel:${nTel(m)}`} aria-label="Llamar a la parroquia"><Icono nombre="tel" /></Accion>}
        <Accion className="icono-portada" aria-label="Ver el horario completo" onClick={() => abrir('iglesia', m)}><Icono nombre="info" /></Accion>
      </div>
    </section> : <section className="lectura-portada">
      <div className="rotulo-lectura">Iglesias {donde}</div>
      <h1>{resultados.length ? 'Sin horario disponible' : 'Sin iglesias católicas encontradas'}</h1>
      <p>{resultados.length ? 'Abre una iglesia para consultar su web o llamar.' : lugar.gps ? 'Prueba a buscar más lejos o por localidad.' : 'Prueba a buscar otra localidad.'}</p>
    </section>}
    {especial && <Aviso>Hoy es {especial}. Las parroquias suelen cambiar el horario. Confírmalo antes de ir.</Aviso>}
    {fallo && <Aviso>{fallo} <button type="button" className="accion-texto" onClick={repetir}>Reintentar</button></Aviso>}
    <div className="titulo-explorar">
      <h2>{resultados.length} {resultados.length === 1 ? 'iglesia católica' : 'iglesias católicas'} {lugar.gps && punto ? `a ${s.radio || 5} km` : donde}</h2>
      <Accion className="accion-texto" onClick={repetir} disabled={!!estado}>{estado ? 'Buscando…' : 'Actualizar'}</Accion>
    </div>
    {resultados.length > 0 && <AvisoOrigen s={s} />}
    <Selector titulo="Ordenar iglesias" className="ordenar" opciones={[
      ['distancia', 'Por distancia', !punto && s.solicitando], ['hora', 'Por hora'],
    ]} valor={orden} alCambiar={ordena} />
    {resultados.length > 0 && <Iglesias iglesias={orden === 'hora' ? [...resultados].sort(porHora) : resultados} abrir={p => abrir('iglesia', p)} />}
    {lugar.gps && (s.radio || 5) < 50 && <Accion className="principal boton-inferior" disabled={!!estado} onClick={ampliar}><Icono nombre="buscar" />Buscar más lejos</Accion>}
    <p className="pie-ajustes">© colaboradores de <a className="external" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>.</p>
  </>;
}

function Buscador({ s }) {
  const barra = useRef(null);
  useEffect(() => {
    const entrada = barra.current.el.querySelector('input');
    entrada.id = 'q';
    entrada.autocomplete = 'off';
    entrada.enterKeyHint = 'search';
  }, []);
  function buscar(e) {
    e.preventDefault();
    const entrada = barra.current.el.querySelector('input');
    const consulta = entrada.value.trim();
    if (consulta.length < 2) return;
    entrada.blur();
    buscaPueblo(consulta);
  }
  return <>
    <Searchbar ref={barra} className="busqueda" role="search" inline customSearch backdrop={false} disableButton={false}
      placeholder="Pueblo, ciudad o dirección" spellcheck={false} onSubmit={buscar}>
      <label className="solo-lector" htmlFor="q" slot="input-wrap-start">Pueblo, ciudad o dirección</label>
      <Accion type="submit" className="buscar-submit" slot="inner-end">Buscar</Accion>
    </Searchbar>
    <p className="texto-secundario" role="status">{s.mensajeBusqueda}</p>
    {s.coincidencias.length > 0 && <List className="tarjetas" id="lq" aria-label="Localidades encontradas">
      {s.coincidencias.map(({ etiqueta, lugar }) => {
        const [nombre, ...ambito] = etiqueta.split(', ');
        return <li key={lugar.clave}><Accion className="fila" onClick={() => eligeLugar(lugar)}>
          <Icono nombre="cerca" /><span className="rotulo-fila">{nombre}<small>{ambito.join(', ') || lugar.n}</small></span><Icono nombre="der" />
        </Accion></li>;
      })}
    </List>}
    <Accion className="principal boton-inferior" onClick={() => localiza()}><Icono nombre="cerca" />Cerca de mí</Accion>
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
    {!s.punto && !s.muestraAvisoGps && navigator.geolocation && <Accion className="principal boton-inferior" onClick={() => actualizaOrigen({ solicitar: true })}>Usar mi ubicación</Accion>}
    <p className="pie-ajustes">Se ven también sin conexión.</p>
  </>;
}

function Ajustes({ s, abrir }) {
  const opciones = [
    ['mapa', 'Fondo y mapas', 'aa'], ['info', 'De dónde salen los horarios', 'fuentes'],
    ['actualizar', 'Buscar actualizaciones', 'version'], ['instalar', 'Instalación y uso sin conexión', 'instalar'],
    ['libro', 'Abrir el Misal', 'misal'],
  ];
  return <>
    <h2 className="titulo-pagina">Opciones</h2>
    <List className="tarjetas lista-ajustes" aria-label="Opciones">
      {opciones.map(([icono, titulo, tipo]) => <li key={tipo}>
        <Accion className="fila" onClick={tipo === 'misal' ? () => ve(tipo) : () => abrir(tipo)}>
          <Icono nombre={icono} /><span className="rotulo-fila">{titulo}</span><Icono nombre="der" />
        </Accion>
      </li>)}
    </List>
    <p className="pie-ajustes">Versión {VERSION} · Prueba Framework7</p>
    <h2 className="titulo-pagina">Menús emergentes</h2>
    <List className="tarjetas lista-ajustes"><li className="fila fila-interruptor">
      <span className="rotulo-fila" id="etiqueta-desenfoque">Desenfocar el fondo<small>Si lo desactivas, el fondo se oscurecerá.</small></span>
      <Toggle defaultChecked={s.aj.desenfoque} onToggleChange={valor => ajusta('desenfoque', valor)}
        ref={elemento => {
          const entrada = elemento?.el?.querySelector('input');
          entrada?.setAttribute('aria-labelledby', 'etiqueta-desenfoque');
          entrada?.setAttribute('role', 'switch');
        }} />
    </li></List>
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

function Misas() {
  const revision = useSyncExternalStore(suscribe, revisa);
  const s = useMemo(() => datosVista(), [revision]);
  const fondo = usaFondo(s.aj.fondo);
  const vista = useRef(null);
  const retornoFoco = useRef(null);
  const avisoMostrado = useRef(false);
  const [hoja, setHoja] = useState(null);
  function abrir(tipo, iglesia) {
    if (!hoja?.abierta) {
      retornoFoco.current = document.activeElement;
      if (!history.state?.[HOJA_HISTORIAL]) history.pushState({ ...history.state, [HOJA_HISTORIAL]: true }, '');
    }
    setHoja({ tipo, iglesia, abierta: true });
    if (tipo === 'version') avisoMostrado.current = true;
  }
  function cerrar() {
    if (!hoja?.abierta) return;
    setHoja({ ...hoja, abierta: false });
    if (history.state?.[HOJA_HISTORIAL]) history.back();
  }
  useLayoutEffect(() => { vista.current.el.inert = !!hoja?.abierta; }, [hoja?.abierta]);
  useEffect(() => {
    const contenido = vista.current.el.querySelector('.page-content');
    if (contenido) contenido.scrollTop = 0;
  }, [s.ruta]);
  useEffect(() => {
    if (s.actualizacion && !hoja?.abierta && !avisoMostrado.current) abrir('version');
  }, [s.actualizacion, hoja?.abierta]);
  useEffect(() => {
    const retrocede = () => {
      if (!history.state?.[HOJA_HISTORIAL]) setHoja(actual => actual?.abierta ? { ...actual, abierta: false } : actual);
    };
    addEventListener('popstate', retrocede);
    return () => removeEventListener('popstate', retrocede);
  }, []);
  let pantalla;
  if (s.ruta === 'buscar') pantalla = <Buscador s={s} />;
  else if (s.ruta === 'guardadas') pantalla = <Guardadas s={s} abrir={abrir} />;
  else if (s.ruta === 'ajustes') pantalla = <Ajustes s={s} abrir={abrir} />;
  else if (s.ruta === 'misal') pantalla = <MarcoMisal fondo={fondo} />;
  else pantalla = <Portada s={s} abrir={abrir} />;
  return <App name="Misas cerca" theme="auto" darkMode={false} className={`misas-app${s.aj.desenfoque ? ' con-desenfoque' : ''}`}>
    <View main ref={vista}>
      <Page className={`pagina pagina-${s.ruta}`}>
        <Cabecera slot="fixed" ruta={s.ruta} abrir={abrir} hoja={hoja} />
        <main className="pantalla" key={s.ruta} id="contenido" data-vista={s.ruta}>{pantalla}</main>
        {s.ruta !== 'misal' && <Pestanas slot="fixed" ruta={s.ruta} />}
      </Page>
    </View>
    <Ventana hoja={hoja} s={s} abrir={abrir} cerrar={cerrar} alCerrar={() => retornoFoco.current?.focus({ preventScroll: true })} />
  </App>;
}

createRoot(document.getElementById('root')).render(<Misas />);
inicia();
