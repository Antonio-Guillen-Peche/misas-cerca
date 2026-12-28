/* El mapa usa los resultados de la vista, incluidos los filtros ya aplicados. */
const MapaIglesias = (() => {
  let carga;
  const recursos = document.currentScript?.dataset || {};
  const encuadres = new Map();
  const zoomInicial = 16;
  const seTocan = (a, b) => a.left < b.right + 4 && a.right + 4 > b.left && a.top < b.bottom + 3 && a.bottom + 3 > b.top;

  function biblioteca() {
    if (!carga) {
      const enlace = document.createElement('link'), script = document.createElement('script');
      enlace.rel = 'stylesheet';
      enlace.href = recursos.leafletCss || 'vendor/leaflet/leaflet.css';
      enlace.integrity = recursos.leafletCssSri || '';
      script.src = recursos.leafletJs || 'vendor/leaflet/leaflet.js';
      script.integrity = recursos.leafletJsSri || '';
      const monta = (el) => new Promise((ok, error) => {
        el.onload = ok;
        el.onerror = error;
        document.head.append(el);
      });
      carga = Promise.all([monta(enlace), monta(script)]).then(() => window.L).catch(e => {
        enlace.remove(); script.remove();
        carga = null;
        throw e;
      });
    }
    return carga;
  }

  function monta(vista, selecciona) {
    let L, mapa, icono, base, cambio, datos, clave, centroAnterior, miPin, resaltada;
    let activo = true, ajustando = false, movido = false, cuadro = 0, esperaTeselas = 0;
    const registros = new Map(), q = s => vista.querySelector(s);
    const canvas = q('[data-lienzo]'), estado = q('[data-teselas-mapa]'), zoom = q('.mapa-zoom');
    const cerca = q('[data-acerca-mapa]'), lejos = q('[data-aleja-mapa]');
    const centrar = q('[data-centrar-mapa]'), reintentar = q('[data-reintentar-mapa]');

    function aviso(texto, puedeReintentar = false) {
      if (estado.textContent !== texto) estado.textContent = texto;
      estado.hidden = !texto;
      reintentar.hidden = !puedeReintentar;
      recolocaNombres();
    }

    function ordenaNombres() {
      cuadro = 0;
      if (!mapa || !canvas.isConnected) return;
      const limite = canvas.getBoundingClientRect();
      const cajas = [...vista.querySelectorAll('.mapa-zoom, .mapa-resumen, .mapa-acciones')]
        .map(nodo => nodo.getBoundingClientRect()).filter(caja => caja.width && caja.height);
      const pines = [...registros.values()];
      if (resaltada && registros.has(resaltada.p.id)) {
        pines.splice(pines.indexOf(resaltada), 1);
        pines.unshift(resaltada);
      }
      for (const registro of pines) {
        const etiqueta = registro.pin.getTooltip().getElement();
        if (!etiqueta) continue;
        const borde = etiqueta.getBoundingClientRect();
        const visible = registro === resaltada || (borde.left >= limite.left + 4 && borde.right <= limite.right - 4 &&
          borde.top >= limite.top + 4 && borde.bottom <= limite.bottom && !cajas.some(caja => seTocan(caja, borde)));
        etiqueta.classList.toggle('etiqueta-oculta', !visible);
        if (visible) cajas.push(borde);
      }
    }
    const recolocaNombres = () => { if (activo && !cuadro) cuadro = requestAnimationFrame(ordenaNombres); };

    function creaPin(p) {
      const nombre = document.createElement('span');
      nombre.textContent = p.n;
      const pin = L.marker([p.la, p.lo], { icon: icono, keyboard: true });
      const registro = { p, nombre, pin };
      const resalta = () => { resaltada = registro; recolocaNombres(); };
      const apaga = () => { if (resaltada === registro) { resaltada = null; recolocaNombres(); } };
      pin.bindTooltip(nombre, { direction: 'top', permanent: true, className: 'etiqueta-iglesia', opacity: 1 });
      pin.on('add', () => {
        const nodo = pin.getElement();
        nodo.setAttribute('aria-label', registro.p.n);
        nodo.setAttribute('aria-haspopup', 'dialog');
        nodo.addEventListener('focus', resalta);
        nodo.addEventListener('blur', apaga);
        nodo.addEventListener('keydown', e => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          e.stopPropagation();
          selecciona(registro.p);
        });
      });
      pin.on('mouseover', resalta).on('mouseout', apaga).on('click', () => selecciona(registro.p)).addTo(mapa);
      return registro;
    }

    function guardaEncuadre() {
      if (!movido || clave === undefined) return;
      if (encuadres.size >= 8) encuadres.delete(encuadres.keys().next().value);
      encuadres.set(clave, { centro: mapa.getCenter(), zoom: mapa.getZoom() });
    }

    function encuadra({ recordado, ajustarIglesias = false } = {}) {
      const { puntos, centro } = datos;
      ajustando = true;
      if (recordado) mapa.setView(recordado.centro, recordado.zoom, { animate: false });
      else if (puntos.length && (ajustarIglesias || !centro)) {
        const { x, y } = mapa.getSize(), margen = Math.min(98, x * .26);
        mapa.fitBounds(puntos.map(({ la, lo }) => [la, lo]), {
          paddingTopLeft: [margen, Math.min(96, y * .3)], paddingBottomRight: [margen, Math.min(72, y * .24)],
          maxZoom: zoomInicial, animate: false,
        });
      } else if (centro) mapa.setView([centro.la, centro.lo], zoomInicial, { animate: false });
      else mapa.setView([18, 0], 2, { animate: false });
      ajustando = false;
    }

    function dibuja() {
      const { puntos, centro, ubicacion } = datos;
      const ids = new Set(puntos.map(p => p.id));
      const zonaNueva = clave !== datos.clave;
      const cambioCentro = centro?.la !== centroAnterior?.la || centro?.lo !== centroAnterior?.lo;
      centroAnterior = centro;
      let cambioPuntos = puntos.length !== registros.size;
      for (const [id, registro] of registros) {
        if (ids.has(id)) continue;
        if (resaltada === registro) resaltada = null;
        registro.pin.remove();
        registros.delete(id);
        cambioPuntos = true;
      }
      for (const p of puntos) {
        const registro = registros.get(p.id);
        if (!registro) {
          registros.set(p.id, creaPin(p));
          cambioPuntos = true;
          continue;
        }
        if (p.la !== registro.p.la || p.lo !== registro.p.lo) {
          registro.pin.setLatLng([p.la, p.lo]);
          cambioPuntos = true;
        }
        if (p.n !== registro.p.n) {
          registro.nombre.textContent = p.n;
          registro.pin.getElement().setAttribute('aria-label', p.n);
          registro.pin.getTooltip().update();
        }
        registro.p = p;
      }
      if (ubicacion && !miPin) {
        miPin = L.circleMarker([ubicacion.la, ubicacion.lo], { radius: 7, color: '#fff',
          weight: 2, fillColor: '#006ac6', fillOpacity: 1, interactive: false }).addTo(mapa);
      } else if (ubicacion) miPin.setLatLng([ubicacion.la, ubicacion.lo]);
      else if (miPin) { miPin.remove(); miPin = null; }
      centrar.hidden = !puntos.length;
      if (zonaNueva) {
        guardaEncuadre();
        clave = datos.clave;
        const recordado = encuadres.get(clave);
        movido = !!recordado;
        encuadra({ recordado });
      } else if (!movido && (cambioCentro || (!centro && cambioPuntos))) encuadra();
      recolocaNombres();
    }

    const hayTeselas = () => !!canvas.querySelector('.leaflet-tile-loaded');
    const sinTeselas = () => aviso('No se ha cargado el fondo del mapa.', true);
    const revisaZoom = () => {
      cerca.disabled = mapa.getZoom() >= mapa.getMaxZoom();
      lejos.disabled = mapa.getZoom() <= mapa.getMinZoom();
    };
    cerca.onclick = () => mapa?.zoomIn();
    lejos.onclick = () => mapa?.zoomOut();
    centrar.onclick = () => { encuadra({ ajustarIglesias: true }); movido = true; recolocaNombres(); };
    reintentar.onclick = () => {
      aviso('Cargando mapa…');
      if (base) base.redraw();
      else prepara();
    };

    async function prepara() {
      try {
        L = await biblioteca();
        if (!activo || !canvas.isConnected) return;
        mapa = L.map(canvas, { minZoom: 2, maxZoom: 19, zoomControl: false, attributionControl: false,
          scrollWheelZoom: false, zoomAnimation: !matchMedia('(prefers-reduced-motion: reduce)').matches });
        L.control.attribution({ prefix: false }).addTo(mapa);
        base = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19, keepBuffer: 2,
          attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        });
        base.on('loading', () => {
          clearTimeout(esperaTeselas);
          esperaTeselas = setTimeout(() => { if (activo && !hayTeselas()) sinTeselas(); }, 9000);
        });
        base.on('tileload', () => { clearTimeout(esperaTeselas); if (estado.textContent) aviso(''); });
        base.on('load', () => { clearTimeout(esperaTeselas); if (!hayTeselas()) sinTeselas(); });
        base.addTo(mapa);
        icono = L.divIcon({ className: 'pin-iglesia', html: '<span aria-hidden="true"></span>',
          iconSize: [44, 44], iconAnchor: [22, 38], tooltipAnchor: [0, -34] });
        mapa.on('moveend zoomend', () => { if (!ajustando) movido = true; recolocaNombres(); });
        mapa.on('zoomend', revisaZoom);
        dibuja();
        revisaZoom();
        zoom.hidden = false;
        cambio = new ResizeObserver(() => {
          ajustando = true;
          mapa.invalidateSize({ animate: false, pan: true });
          ajustando = false;
          recolocaNombres();
        });
        cambio.observe(canvas);
        document.fonts?.ready.then(recolocaNombres);
      } catch {
        mapa?.remove();
        mapa = base = miPin = null;
        clave = centroAnterior = undefined;
        registros.clear();
        resaltada = null;
        zoom.hidden = centrar.hidden = true;
        if (activo) aviso('No se ha podido abrir el mapa.', true);
      }
    }
    prepara();

    return {
      actualiza(nuevos) { datos = nuevos; if (mapa) dibuja(); },
      destruye() {
        activo = false;
        clearTimeout(esperaTeselas);
        if (mapa) guardaEncuadre();
        cancelAnimationFrame(cuadro);
        cambio?.disconnect();
        mapa?.remove();
      },
    };
  }

  return { monta };
})();
