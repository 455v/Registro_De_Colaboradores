import { Church } from 'lucide-react';
import { useMemo } from 'react';
import { NOMBRE_PADRE, type Persona } from '../types/persona.ts';
import { armarOrganigrama, type Nodo } from '../utils/personas.ts';
import { EtiquetaEstado, Iniciales } from './ui.tsx';

interface Props {
  personas: Persona[];
  onAbrir: (id: string) => void;
}

function Rama({ nodo, onAbrir }: { nodo: Nodo; onAbrir: (id: string) => void }) {
  const p = nodo.persona;
  return (
    <li className="relative pl-6 before:absolute before:left-0 before:top-0 before:h-full before:border-l before:border-stone-300 last:before:h-6 after:absolute after:left-0 after:top-6 after:w-5 after:border-t after:border-stone-300">
      <button
        onClick={() => onAbrir(p.id)}
        className={`my-1 flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-left shadow-sm hover:border-indigo-400 ${
          p.estado !== 'Activo' ? 'opacity-60' : ''
        }`}
      >
        <Iniciales nombre={p.nombre} chico />
        <span>
          <span className="block font-medium text-stone-800">{p.nombre}</span>
          <span className="block text-xs text-stone-500">
            {p.cargo} · {p.lugar}
          </span>
        </span>
        {p.estado !== 'Activo' && <EtiquetaEstado estado={p.estado} />}
        {nodo.hijos.length > 0 && (
          <span className="ml-1 rounded-full bg-indigo-100 px-2 text-xs text-indigo-800" title="Personas a su cargo">
            {nodo.hijos.length}
          </span>
        )}
      </button>
      {nodo.hijos.length > 0 && (
        <ul>
          {nodo.hijos.map((h) => (
            <Rama key={h.persona.id} nodo={h} onAbrir={onAbrir} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Organigrama({ personas, onAbrir }: Props) {
  const raices = useMemo(() => armarOrganigrama(personas), [personas]);
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <p className="mb-4 text-sm text-stone-500">Toca a una persona para ver su ficha. El número indica cuántas personas tiene a su cargo.</p>
      <div className="mb-1 inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white">
        <Church size={18} /> {NOMBRE_PADRE} <span className="font-normal text-indigo-200">· Párroco</span>
      </div>
      <ul className="ml-4">
        {raices.map((n) => (
          <Rama key={n.persona.id} nodo={n} onAbrir={onAbrir} />
        ))}
      </ul>
    </section>
  );
}
