/* El mapa usa los resultados de la vista, incluidos los filtros ya aplicados. */
const MapaIglesias = (() => {
  let carga;

  function biblioteca() {
    if (window.L) return Promise.resolve(window.L);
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

  async function monta(dialogo, canvas, estado, iglesias, ubicacion, selecciona) {
    try {
      const L = await biblioteca();
      if (!dialogo.open) return;
      const mapa = L.map(canvas, { zoomControl: false, attributionControl: false, scrollWheelZoom: false,
        zoomAnimation: !matchMedia('(prefers-reduced-motion: reduce)').matches });
      L.control.zoom({ zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
      L.control.attribution({ prefix: false }).addTo(mapa);
      const base = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, keepBuffer: 2,
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">colaboradores de OpenStreetMap</a>',
      }).addTo(mapa);
      base.on('tileerror', () => { estado.textContent = 'El fondo del mapa no ha cargado. Puedes abrir las fichas desde los pines.'; });
      base.on('tileload', () => { if (!base.isLoading()) estado.textContent = ''; });
      const icono = L.divIcon({ className: 'pin-iglesia', html: '<span aria-hidden="true"></span>',
        iconSize: [27, 35], iconAnchor: [13, 30], tooltipAnchor: [0, -30] });
      const puntos = [];
      for (const iglesia of iglesias) {
        const posicion = [iglesia.la, iglesia.lo];
        puntos.push(posicion);
        const etiqueta = document.createElement('span');
        etiqueta.textContent = iglesia.n;
        const pin = L.marker(posicion, { icon: icono, title: iglesia.n, alt: iglesia.n, keyboard: true });
        pin.on('add', () => pin.getElement()?.setAttribute('aria-label', iglesia.n));
        pin.addTo(mapa);
        pin.bindTooltip(etiqueta, { direction: 'top', permanent: true, className: 'etiqueta-iglesia', opacity: 1 });
        pin.on('click', () => selecciona(iglesia.id));
      }
      if (ubicacion) {
        L.circleMarker([ubicacion.la, ubicacion.lo], { radius: 7, color: '#fff',
          weight: 2, fillColor: '#006ac6', fillOpacity: 1, interactive: false }).addTo(mapa);
      }
      const encuadra = () => mapa.invalidateSize({ pan: false }).fitBounds(puntos, { padding: [34, 42], maxZoom: 16 });
      encuadra();
      const cambio = new ResizeObserver(() => mapa.invalidateSize({ pan: false }));
      cambio.observe(canvas);
      dialogo.addEventListener('close', () => { cambio.disconnect(); mapa.remove(); }, { once: true });
    } catch {
      if (dialogo.open) estado.textContent = 'No se ha podido abrir el mapa. Las iglesias siguen en el listado.';
    }
  }

  return { monta };
})();
