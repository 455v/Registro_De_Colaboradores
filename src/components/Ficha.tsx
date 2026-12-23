import { ChevronRight, Pencil } from 'lucide-react';
import type { ReactNode } from 'react';
import { NOMBRE_PADRE, type Persona } from '../types/persona.ts';
import { cadenaDeMando, coordinados } from '../utils/personas.ts';
import { EtiquetaEstado, Iniciales, Modal } from './ui.tsx';

interface Props {
  persona: Persona;
  personas: Persona[];
  onAbrir: (id: string) => void;
  onEditar: () => void;
  onCerrar: () => void;
}

function Dato({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-stone-400">{etiqueta}</dt>
      <dd className="text-stone-800">{children || '—'}</dd>
    </div>
  );
}

function fechaLarga(iso: string) {
  const [a, m, d] = iso.split('-').map(Number);
  if (!a) return '';
  return new Date(a, m - 1, d).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Ficha({ persona: p, personas, onAbrir, onEditar, onCerrar }: Props) {
  const cadena = cadenaDeMando(personas, p.id).reverse();
  const aSuCargo = coordinados(personas, p.id);
  const enlace = (x: Persona) => (
    <button key={x.id} onClick={() => onAbrir(x.id)} className="text-indigo-700 hover:underline">
      {x.nombre}
    </button>
  );

  return (
    <Modal titulo="Ficha de la persona" onCerrar={onCerrar}>
      <div className="mb-5 flex items-center gap-4">
        <Iniciales nombre={p.nombre} />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-stone-800">{p.nombre}</h3>
          <p className="text-stone-600">
            {p.cargo} · {p.ministerio}
          </p>
        </div>
        <EtiquetaEstado estado={p.estado} />
      </div>

      <div className="mb-5 rounded-lg bg-indigo-50 p-3 text-sm">
        <div className="mb-1 font-medium text-indigo-900">Cadena de mando</div>
        <div className="flex flex-wrap items-center gap-1 text-stone-700">
          <span>{NOMBRE_PADRE}</span>
          {cadena.map((x) => (
            <span key={x.id} className="flex items-center gap-1">
              <ChevronRight size={14} className="text-stone-400" />
              {enlace(x)}
            </span>
          ))}
          <ChevronRight size={14} className="text-stone-400" />
          <span className="font-medium">{p.nombre}</span>
        </div>
        {aSuCargo.length > 0 && (
          <div className="mt-2">
            <span className="font-medium text-indigo-900">Coordina a ({aSuCargo.length}): </span>
            {aSuCargo.map((x, i) => (
              <span key={x.id}>
                {i > 0 && ', '}
                {enlace(x)}
              </span>
            ))}
          </div>
        )}
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Dato etiqueta="Teléfono">{p.telefono}</Dato>
        <Dato etiqueta="Correo">{p.correo}</Dato>
        <Dato etiqueta="Lugar">{p.lugar}</Dato>
        <Dato etiqueta="Tipo">{p.tipo}</Dato>
        <Dato etiqueta="Fecha de ingreso">{fechaLarga(p.fechaIngreso)}</Dato>
        <Dato etiqueta="Días de servicio">{p.dias.join(', ')}</Dato>
        <Dato etiqueta="Horario">{p.horario}</Dato>
        <Dato etiqueta="Habilidades">
          {p.habilidades.length > 0 && (
            <span className="flex flex-wrap gap-1">
              {p.habilidades.map((h) => (
                <span key={h} className="rounded bg-stone-100 px-2 py-0.5 text-sm">
                  {h}
                </span>
              ))}
            </span>
          )}
        </Dato>
        <Dato etiqueta="Contacto de emergencia">
          {p.emergenciaNombre && `${p.emergenciaNombre}${p.emergenciaTelefono ? ` · ${p.emergenciaTelefono}` : ''}`}
        </Dato>
      </dl>

      <div className="mt-6 flex justify-end">
        <button
          onClick={onEditar}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          <Pencil size={16} /> Editar
        </button>
      </div>
    </Modal>
  );
}
