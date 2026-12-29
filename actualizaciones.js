// Ventana de actualización de las aplicaciones Godworker.
/**
 * @typedef {{nombre:string, version?:string, registro?:ServiceWorkerRegistration|null,
 *   mensaje?:string, ocupada?:()=>boolean}} Opciones
 * @typedef {{clave:string|ServiceWorker, instalar:()=>Promise<void>}} Oferta
 */
const estilos = `
#actualizar-app {
  position:fixed;inset:0;margin:auto;box-sizing:border-box;
  width:min(400px, calc(100% - 32px));max-width:none;
  max-height:calc(100dvh - max(24px, env(safe-area-inset-top)) - max(24px, env(safe-area-inset-bottom)));
  padding:0;border:0;border-radius:24px;overflow:auto;overscroll-behavior:contain;
  background:var(--paper,var(--bg,#fff));color:var(--ink,var(--text,#182337));
  box-shadow:0 12px 48px #07172933;font-family:var(--fu,Manrope,system-ui,sans-serif);
  text-align:center;animation:none;
}
#actualizar-app::backdrop {background:var(--sombra-aviso,rgba(8,21,39,.48))}
html:has(#actualizar-app[open]) {overflow:hidden}
#actualizar-app * {box-sizing:border-box}
#actualizar-app header {position:relative;padding:14px 52px;min-height:60px;display:grid;place-items:center;
  border-bottom:1px solid var(--line,#ddd);background:transparent;color:inherit}
#actualizar-app h2 {margin:0;font:800 19px/1.26 var(--fu,Manrope,system-ui,sans-serif);
  letter-spacing:-.03em;color:inherit;text-transform:none;text-align:center;outline:none}
#actualizar-app .version-cuerpo {padding:20px 20px 22px}
#actualizar-app .version-icono {display:grid;place-items:center;width:52px;height:52px;margin:0 auto 13px;
  border-radius:50%;background:var(--tint,var(--surface,#eef1f5));color:var(--app,var(--accent,#31465e))}
#actualizar-app svg {width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;
  stroke-linecap:round;stroke-linejoin:round}
#actualizar-app strong {display:block;font:800 21px/1.28 var(--fu,Manrope,system-ui,sans-serif);text-wrap:balance}
#actualizar-app p {margin:8px 0 0;font:500 15px/1.5 var(--fu,Manrope,system-ui,sans-serif);
  color:var(--soft,var(--muted,var(--sub,inherit)));text-wrap:pretty;text-align:center}
#actualizar-app .version-detalle {margin-top:12px}
#actualizar-app .version-acciones {display:grid;gap:8px;margin-top:18px}
#actualizar-app button {appearance:none;display:inline-grid;place-items:center;margin:0;padding:10px 12px;
  min-height:48px;border:1px solid transparent;border-radius:24px;box-shadow:none;
  font:750 15px/1.3 var(--fu,Manrope,system-ui,sans-serif);letter-spacing:normal;
  text-align:center;text-transform:none;color:inherit;background:transparent;cursor:pointer;touch-action:manipulation}
#actualizar-app button[hidden] {display:none}
#actualizar-app button:focus-visible {outline:2px solid currentColor;outline-offset:3px}
#actualizar-app button:disabled {opacity:.55;cursor:default}
#actualizar-app .version-primario {width:100%;background:var(--ink,var(--text,#182337));color:var(--paper,var(--bg,#fff))}
#actualizar-app .version-secundario {width:100%;border-color:var(--line,#ddd)}
#actualizar-app .version-cerrar {position:absolute;inset-inline-end:8px;top:7px;width:46px;min-height:46px;padding:0}
`;

const estados = {
  buscando: ['Buscando actualizaciones…', '', '', 'Cerrar'],
  actual: ['Tienes la última versión', '', 'Cerrar', ''],
  disponible: ['Actualización disponible', 'La aplicación se volverá a abrir. Tus datos se conservarán.', 'Actualizar ahora', 'Más tarde'],
  instalando: ['Actualizando…', '', '', ''],
  fallo: ['No se pudo comprobar la versión', 'Comprueba la conexión e inténtalo de nuevo.', 'Reintentar', 'Cerrar'],
  falloInstalacion: ['No se pudo aplicar la actualización', 'Puedes seguir usando la versión actual.', 'Reintentar', 'Cerrar'],
};

function dialogo(opciones, alCerrar) {
  const panel = document.createElement('dialog');
  panel.id = 'actualizar-app';
  panel.setAttribute('aria-labelledby', 'actualizar-titulo');
  panel.innerHTML = `<style>${estilos}</style><span class="color-estado-dialogo" aria-hidden="true"></span>
    <header><h2 id="actualizar-titulo" tabindex="-1">Actualizaciones</h2>
      <button class="version-cerrar" type="button" aria-label="Cerrar ventana">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button></header>
    <div class="version-cuerpo" data-em-superficie>
      <div class="version-icono" aria-hidden="true"><svg viewBox="0 0 24 24"><path/></svg></div>
      <strong role="status" aria-live="polite"></strong>
      <p class="version-nombre"></p><p class="version-detalle" hidden></p>
      <div class="version-acciones"><button type="button" class="version-primario"></button>
        <button type="button" class="version-secundario"></button></div>
    </div>`;
  const buscar = selector => panel.querySelector(selector);
  const [x, primario, secundario] = panel.querySelectorAll('button');
  const titulo = buscar('h2');
  const icono = buscar('.version-icono path');
  const detalle = buscar('.version-detalle');
  const nombre = buscar('.version-nombre');
  nombre.textContent = [opciones.nombre, opciones.version].filter(Boolean).join(' · ');
  const foco = document.activeElement;
  let aplicando = false;

  function cerrar() {
    if (!aplicando) panel.close();
  }
  x.onclick = secundario.onclick = cerrar;
  panel.addEventListener('cancel', evento => { evento.preventDefault(); cerrar(); });
  panel.addEventListener('click', evento => { if (evento.target === panel) cerrar(); });
  panel.addEventListener('close', () => {
    panel.remove();
    if (foco?.isConnected && !document.querySelector('dialog[open]')) foco.focus({ preventScroll: true });
    alCerrar?.();
  }, { once: true });
  document.body.append(panel);
  panel.showModal();
  titulo.focus({ preventScroll: true });

  return {
    panel,
    pintar(estado, accion, aviso) {
      const [estadoTexto, explicacion, accionTexto, cierreTexto] = estados[estado];
      aplicando = estado === 'instalando';
      if (aplicando && panel.contains(document.activeElement)) titulo.focus({ preventScroll: true });
      buscar('strong').textContent = estadoTexto;
      detalle.textContent = aviso || explicacion;
      detalle.hidden = !detalle.textContent;
      x.disabled = aplicando;
      primario.hidden = !accionTexto;
      primario.textContent = accionTexto;
      primario.onclick = accion || cerrar;
      secundario.hidden = !cierreTexto;
      secundario.textContent = cierreTexto;
      icono.setAttribute('d', estado === 'actual' ? 'm5 12 4 4L19 6' : 'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 4a9 9 0 0 1-16 5l-2-3m0 6v-6h6');
    },
    quitar() {
      panel.remove();
    },
  };
}

export function consultar(servicio, datos, espera = 8000) {
  if (!servicio) return Promise.resolve(null);
  return new Promise(resolve => {
    const { port1, port2 } = new MessageChannel();
    const limite = setTimeout(() => terminar(null), espera);
    function terminar(respuesta) {
      clearTimeout(limite);
      port1.close();
      resolve(respuesta);
    }
    port1.onmessage = evento => terminar(evento.data);
    port1.onmessageerror = () => terminar(null);
    try { servicio.postMessage(datos, [port2]); }
    catch { terminar(null); }
  });
}

function esperarDescarga(servicio, modo) {
  return new Promise((resolve, reject) => {
    const limite = setTimeout(() => terminar(Error('La descarga sigue en curso')), 30000);
    function terminar(fallo) {
      clearTimeout(limite);
      servicio.removeEventListener('statechange', cambio);
      if (fallo) reject(fallo);
      else resolve();
    }
    function cambio() {
      if (servicio.state === 'redundant') terminar(Error('La descarga quedó incompleta'));
      else if (servicio.state === 'activated' || (modo && servicio.state === 'installed')) terminar();
    }
    servicio.addEventListener('statechange', cambio);
    cambio();
  });
}

function activarEnEspera(registro, servicio, tipo) {
  if (registro.waiting !== servicio) return Promise.reject(Error('Cambió la actualización disponible'));
  return new Promise((resolve, reject) => {
    const contenedor = navigator.serviceWorker;
    const limite = setTimeout(() => terminar(Error('No se pudo activar la actualización')), 15000);
    function terminar(fallo) {
      clearTimeout(limite);
      contenedor.removeEventListener('controllerchange', cambio);
      if (fallo) reject(fallo);
      else resolve();
    }
    function cambio() {
      if (contenedor.controller === servicio) terminar();
    }
    contenedor.addEventListener('controllerchange', cambio);
    try { servicio.postMessage({ type: tipo }); }
    catch (error) { terminar(error); }
  });
}

async function oferta(registro, mensaje) {
  if (mensaje) {
    const servicio = registro.waiting;
    return registro.active && servicio ? {
      clave: servicio,
      instalar: () => activarEnEspera(registro, servicio, mensaje),
    } : null;
  }
  const servicio = registro.active;
  if (!servicio) return null;
  const datos = await consultar(servicio, { tipo: 'consultar-version' });
  if (!datos) throw Error('El servicio de actualización no responde');
  return datos.version ? {
    clave: datos.version,
    async instalar() {
      if (registro.active !== servicio) throw Error('Cambió la actualización disponible');
      const respuesta = await consultar(servicio, { tipo: 'instalar-version', version: datos.version });
      if (!respuesta?.ok) throw Error('El servicio no pudo aplicar la actualización');
    },
  } : null;
}

async function comprobar(opciones) {
  const registro = opciones.registro ?? await navigator.serviceWorker?.getRegistration();
  if (!registro || registro.scope !== new URL('./', location.href).href) throw Error('Servicio de la aplicación no disponible');
  const preparada = await oferta(registro, opciones.mensaje).catch(() => null);
  if (preparada) return preparada;
  await registro.update();
  const descargando = registro.installing || registro.waiting;
  if (descargando) await esperarDescarga(descargando, opciones.mensaje);
  if (!registro.active) throw Error('Servicio de la aplicación no disponible');
  return oferta(registro, opciones.mensaje);
}

/** @param {Opciones} opciones @param {()=>void} [alCerrar] @param {Oferta} [preparada] */
export function abrirActualizaciones(opciones, alCerrar, preparada) {
  if (document.getElementById('actualizar-app')) return () => {};
  const vista = dialogo(opciones, alCerrar);
  const activa = () => vista.panel.isConnected && vista.panel.open;
  function ofrecer(actualizacion) {
    if (!activa()) return;
    if (!actualizacion) { vista.pintar('actual'); return; }
    async function instalar() {
      if (opciones.ocupada?.()) {
        vista.pintar('disponible', instalar, 'Detén el audio antes de actualizar la aplicación.');
        return;
      }
      vista.pintar('instalando');
      try {
        await actualizacion.instalar();
        location.reload();
      } catch {
        if (activa()) vista.pintar('falloInstalacion', buscar);
      }
    }
    vista.pintar('disponible', instalar);
  }
  function buscar() {
    vista.pintar('buscando');
    comprobar(opciones).then(ofrecer, () => { if (activa()) vista.pintar('fallo', buscar); });
  }
  if (preparada) ofrecer(preparada);
  else buscar();
  return vista.quitar;
}

/** @param {ServiceWorkerRegistration} registro @param {Opciones} opciones */
export function vigilarActualizaciones(registro, opciones) {
  if (!registro) return () => {};
  const servicio = navigator.serviceWorker;
  const eventos = ['pointerdown', 'keydown', 'input'];
  let cerrada = false;
  let interaccion = false;
  let ofrecida;
  let descartar;
  const actividad = () => { interaccion = true; };
  const ocupada = () => cerrada || document.hidden || interaccion || opciones.ocupada?.() ||
    document.activeElement?.matches('input, textarea, [contenteditable=true]') ||
    document.querySelector('dialog[open], [data-en-uso]');

  async function comprobarPendiente() {
    if (ocupada()) return;
    const candidata = await oferta(registro, opciones.mensaje).catch(() => null);
    if (!candidata || candidata.clave === ofrecida || ocupada()) return;
    ofrecida = candidata.clave;
    descartar = abrirActualizaciones({ ...opciones, registro }, undefined, candidata);
  }
  const alDescargar = () => {
    const descargando = registro.installing;
    if (descargando) void esperarDescarga(descargando, opciones.mensaje).then(comprobarPendiente, () => {});
  };
  const buscar = () => {
    if (document.hidden || cerrada) return;
    void comprobarPendiente();
    if (navigator.onLine && !registro.installing) registro.update().catch(() => {});
  };
  const volver = () => {
    if (document.hidden) return;
    interaccion = false;
    buscar();
  };
  registro.addEventListener('updatefound', alDescargar);
  servicio.addEventListener('controllerchange', comprobarPendiente);
  document.addEventListener('visibilitychange', volver);
  window.addEventListener('online', buscar);
  eventos.forEach(tipo => window.addEventListener(tipo, actividad, true));
  alDescargar();
  buscar();
  return () => {
    cerrada = true;
    descartar?.();
    registro.removeEventListener('updatefound', alDescargar);
    servicio.removeEventListener('controllerchange', comprobarPendiente);
    document.removeEventListener('visibilitychange', volver);
    window.removeEventListener('online', buscar);
    eventos.forEach(tipo => window.removeEventListener(tipo, actividad, true));
  };
}
