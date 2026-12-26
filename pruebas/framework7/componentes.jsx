import { Button, List, Segmented } from 'framework7-react';
import { cuando, D, dist } from './estado.js';
import { Icono } from './iconos.jsx';

export function Accion({ href, type, disabled, onClick, ...props }) {
  return <Button href={href} type={href ? undefined : type || 'button'} external={!!href} disabled={disabled}
    aria-disabled={disabled || undefined} onClick={disabled ? undefined : onClick} {...props} />;
}

export function Aviso({ nombre = 'aviso', className = '', children }) {
  return <div className={`aviso-dia ${className}`}><Icono nombre={nombre} /><div>{children}</div></div>;
}

export function Selector({ titulo, opciones, valor, alCambiar, className = '' }) {
  return <Segmented className={`selector ${className}`} role="group" aria-label={titulo}>
    {opciones.map(([id, etiqueta, desactivado]) => <Accion key={id} active={valor === id} aria-pressed={valor === id}
      disabled={desactivado} onClick={() => alCambiar(id)}>{etiqueta}</Accion>)}
  </Segmented>;
}

export function Iglesias({ iglesias, abrir }) {
  return <List className="tarjetas iglesias" aria-label="Iglesias católicas">
    {iglesias.map(p => {
      const notas = [p.k != null && dist(p.k), p.v, p.discrepan && 'Horario por confirmar', !p.discrepan && p.x?.hueco && 'faltan días'].filter(Boolean);
      return <li key={p.id}><Accion className="fila" data-p={p.id} onClick={() => abrir(p)}>
        <span className="rotulo-fila">{p.n}{notas.length > 0 && <small>{notas.join(' · ')}</small>}</span>
        <span className={`hora-iglesia${p.x ? '' : ' sin'}`}>
          {p.x ? <>{p.x.h}<small>{cuando(p.x)}</small></> : D.conHorario(p) ? <>Horario<br />parcial</> : <>Sin horario{p.tel && <><br />Hay teléfono</>}</>}
        </span>
      </Accion></li>;
    })}
  </List>;
}
