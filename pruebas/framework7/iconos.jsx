const trazados = {
  cerca: 'M12 22s7-6.500 7-12.500A7 7 0 0 0 5 9.500C5 15.500 12 22 12 22zM14.500 9.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.300-4.300',
  marca: 'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',
  rueda: 'M9 4l1-2h4l1 2 2 1 2-.7 2 2.800-.9 2 1 2 1.400.7v3l-2 .7-1 2 .3 2-3 1.700L15 20l-2 .8-.8 1.200H9l-1-2-2-1-1.600.1L2 16l1-2-1-2V9l2-.7 1-2-.2-2L7 3z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  atras: 'M15 18l-6-6 6-6',
  der: 'M9 18l6-6-6-6',
  cerrar: 'M6 6l12 12M6 18L18 6',
  actualizar: 'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 4a9 9 0 0 1-16 5l-2-3m0 6v-6h6',
  instalar: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  ruta: 'M12 2l10 10-10 10L2 12zM9 14v-2.500h6M13 9l2.500 2.500L13 14',
  tel: 'M21 16.500v3a2 2 0 0 1-2.200 2A18 18 0 0 1 2.500 5.200 2 2 0 0 1 4.500 3h3l1.700 4.500L7.300 9a14 14 0 0 0 7.700 7.700l1.500-1.900z',
  lapiz: 'M4 20h4L20 8l-4-4L4 16zM14 6l4 4',
  aviso: 'M12 3L2 20h20zM12 10v4M12 17v.1',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.1',
  libro: 'M5 19a2 2 0 0 1 2-2h12V3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12M18 17v4',
  mapa: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  flecha: 'M4 12h16m-7-7 7 7-7 7',
};

export function Icono({ nombre }) {
  return <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={trazados[nombre]} /></svg>;
}

export function Simbolo() {
  return <svg className="simbolo" viewBox="-62 -50 124 100" aria-hidden="true">
    <path d="M-36 42V8L0-16 36 8V42ZM-9 42V26a9 9 0 0 1 18 0V42" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0-46V-22M-9-37H9" fill="none" stroke="var(--oro)" strokeWidth="8" strokeLinecap="round" />
  </svg>;
}
