/* El mapa usa los resultados de la vista, incluidos los filtros ya aplicados. */
const MapaIglesias = (() => {
  let carga;
  const encuadres = new Map();
  const seTocan = (a, b) => a.left < b.right + 4 && a.right + 4 > b.left && a.top < b.bottom + 3 && a.bottom + 3 > b.top;

  function biblioteca() {
    if (!carga) {
      const enlace = document.createElement('link'), script = document.createElement('script');
      enlace.rel = 'stylesheet';
      enlace.href = 'vendor/leaflet/leaflet.css';
      script.src = 'vendor/leaflet/leaflet.js';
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

  function monta(canvas, estado, centrar, selecciona) {
    let L, mapa, icono, zoom, cambio, datos, clave, miPin, resaltada;
    let activo = true, ajustando = false, movido = false, cuadro = 0;
    const registros = new Map(), vista = canvas.parentElement;

    function aviso(texto) {
      if (estado.textContent !== texto) estado.textContent = texto;
      estado.hidden = !texto;
    }

    function ordenaNombres() {
      cuadro = 0;
      if (!mapa || !canvas.isConnected) return;
      const limite = canvas.getBoundingClientRect();
      const cajas = [zoom.getContainer(), ...vista.querySelectorAll('.mapa-resumen, .mapa-acciones')]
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

    function encuadra(recordado) {
      const { puntos, centro } = datos;
      ajustando = true;
      if (recordado) mapa.setView(recordado.centro, recordado.zoom, { animate: false });
      else if (puntos.length) {
        const { x, y } = mapa.getSize(), margen = Math.min(98, x * .26);
        mapa.fitBounds(puntos.map(({ la, lo }) => [la, lo]), {
          paddingTopLeft: [margen, Math.min(96, y * .3)], paddingBottomRight: [margen, Math.min(72, y * .24)],
          maxZoom: 16, animate: false,
        });
      } else if (centro) mapa.setView([centro.la, centro.lo], 13, { animate: false });
      else mapa.setView([18, 0], 2, { animate: false });
      ajustando = false;
    }

    function dibuja() {
      const { puntos, ubicacion } = datos;
      const ids = new Set(puntos.map(p => p.id));
      const zonaNueva = clave !== datos.clave;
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
        encuadra(recordado);
      } else if (cambioPuntos && !movido) encuadra();
      recolocaNombres();
    }

    centrar.onclick = () => { movido = false; encuadres.delete(clave); encuadra(); recolocaNombres(); };
    biblioteca().then(Leaflet => {
      if (!activo || !canvas.isConnected) return;
      L = Leaflet;
      mapa = L.map(canvas, { minZoom: 2, maxZoom: 19, zoomControl: false, attributionControl: false,
        scrollWheelZoom: false, zoomAnimation: !matchMedia('(prefers-reduced-motion: reduce)').matches });
      zoom = L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
      L.control.attribution({ prefix: false }).addTo(mapa);
      const base = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, keepBuffer: 2,
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      });
      let errores = 0, cargadas = 0;
      base.on('loading', () => { errores = 0; cargadas = 0; });
      base.on('tileerror', () => { errores++; });
      base.on('tileload', () => { cargadas++; });
      base.on('load', () => {
        aviso(errores && !cargadas && !canvas.querySelector('.leaflet-tile-loaded') ? 'El fondo del mapa no está disponible.' : '');
      });
      base.addTo(mapa);
      icono = L.divIcon({ className: 'pin-iglesia', html: '<span aria-hidden="true"></span>',
        iconSize: [44, 44], iconAnchor: [22, 38], tooltipAnchor: [0, -34] });
      mapa.on('moveend zoomend', () => { if (!ajustando) movido = true; recolocaNombres(); });
      dibuja();
      cambio = new ResizeObserver(() => {
        ajustando = true;
        mapa.invalidateSize({ animate: false, pan: true });
        ajustando = false;
        recolocaNombres();
      });
      cambio.observe(canvas);
      document.fonts?.ready.then(recolocaNombres);
    }).catch(() => {
      mapa?.remove();
      mapa = null;
      centrar.hidden = true;
      if (activo) aviso('No se ha podido abrir el mapa. Puedes consultar las iglesias en el listado.');
    });

    return {
      actualiza(nuevos) { datos = nuevos; if (mapa) dibuja(); },
      destruye() {
        activo = false;
        if (mapa) guardaEncuadre();
        cancelAnimationFrame(cuadro);
        cambio?.disconnect();
        mapa?.remove();
      },
    };
  }

  return { monta };
})();
