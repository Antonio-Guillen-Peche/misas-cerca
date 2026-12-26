import { IonIcon, IonItem, IonLabel, IonList } from '@ionic/react';
import {
  arrowBackOutline, arrowForwardOutline, bookmarkOutline, callOutline, calendarOutline,
  chevronForwardOutline, closeOutline, cloudDownloadOutline, informationCircleOutline,
  locationOutline, mapOutline, navigateOutline, openOutline, pencilOutline, refreshOutline,
  searchOutline, settingsOutline, timeOutline, warningOutline, bookOutline,
} from 'ionicons/icons';
import { D, cuando, dist } from './estado.js';

const iconos = {
  cerca: locationOutline, buscar: searchOutline, marca: bookmarkOutline, ajustes: settingsOutline,
  atras: arrowBackOutline, der: chevronForwardOutline, cerrar: closeOutline, info: informationCircleOutline,
  actualizar: refreshOutline, instalar: cloudDownloadOutline, libro: bookOutline, mapa: mapOutline,
  ruta: navigateOutline, tel: callOutline, aviso: warningOutline, lapiz: pencilOutline,
  flecha: arrowForwardOutline, web: openOutline, hora: timeOutline, calendario: calendarOutline,
};

export const Icono = ({ nombre, ...props }) => <IonIcon aria-hidden="true" icon={iconos[nombre]} {...props} />;

export function Simbolo() {
  return <svg className="simbolo" viewBox="-62 -50 124 100" aria-hidden="true">
    <path d="M-36 42V8L0-16 36 8V42ZM-9 42V26a9 9 0 0 1 18 0V42" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0-46V-22M-9-37H9" fill="none" stroke="var(--oro)" strokeWidth="8" strokeLinecap="round" />
  </svg>;
}

export function Aviso({ nombre = 'aviso', children, className = '' }) {
  return <div className={`aviso-dia ${className}`}><Icono nombre={nombre} /><div>{children}</div></div>;
}

export function Iglesias({ iglesias, abrir }) {
  return <IonList className="lista-iglesias" lines="full" aria-label="Iglesias católicas">
    {iglesias.map(p => {
      const notas = [p.k != null && dist(p.k), p.v, p.discrepan && 'Horario por confirmar', !p.discrepan && p.x?.hueco && 'faltan días'].filter(Boolean);
      return <IonItem button detail={false} key={p.id} data-p={p.id} onClick={() => abrir(p)} className="fila">
        <IonLabel className="nombre-iglesia"><h3>{p.n}</h3>{notas.length > 0 && <p>{notas.join(' · ')}</p>}</IonLabel>
        <div className={`hora-iglesia${p.x ? '' : ' sin'}`} slot="end">
          {p.x ? <>{p.x.h}<small>{cuando(p.x)}</small></> : D.conHorario(p) ? <>Horario<br />parcial</> : <>Sin horario{p.tel && <><br />Hay teléfono</>}</>}
        </div>
      </IonItem>;
    })}
  </IonList>;
}
