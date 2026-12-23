import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DIAS, ESTADOS, LUGARES, MINISTERIOS, NOMBRE_PADRE, type Persona } from '../types/persona.ts';
import { filtrarPersonas, FILTROS_VACIOS, type Filtros } from '../utils/personas.ts';
import { EtiquetaEstado, Iniciales } from './ui.tsx';

interface Props {
  personas: Persona[];
  onAbrir: (id: string) => void;
}

const claseSelect = 'rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-700';

export default function Lista({ personas, onAbrir }: Props) {
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS);
  const resultado = useMemo(
    () => filtrarPersonas(personas, filtros).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
    [personas, filtros],
  );
  const porId = useMemo(() => new Map(personas.map((p) => [p.id, p])), [personas]);
  const cambiar = <K extends keyof Filtros>(k: K, v: Filtros[K]) => setFiltros((f) => ({ ...f, [k]: v }));
  const hayFiltros = JSON.stringify(filtros) !== JSON.stringify(FILTROS_VACIOS);

  return (
    <section>
      <div className="mb-4 space-y-3 rounded-xl bg-white p-4 shadow-sm">
        <label className="flex items-center gap-2 rounded-lg border border-stone-300 px-3 py-2 focus-within:border-indigo-500">
          <Search size={18} className="text-stone-400" />
          <input
            value={filtros.texto}
            onChange={(e) => cambiar('texto', e.target.value)}
            placeholder="Buscar por nombre, cargo o habilidad…"
            className="w-full outline-none"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal size={18} className="text-stone-400" />
          <select className={claseSelect} value={filtros.ministerio} onChange={(e) => cambiar('ministerio', e.target.value)}>
            <option value="">Todos los ministerios</option>
            {MINISTERIOS.map((m) => <option key={m}>{m}</option>)}
          </select>
          <select className={claseSelect} value={filtros.lugar} onChange={(e) => cambiar('lugar', e.target.value)}>
            <option value="">Todos los lugares</option>
            {LUGARES.map((l) => <option key={l}>{l}</option>)}
          </select>
          <select className={claseSelect} value={filtros.estado} onChange={(e) => cambiar('estado', e.target.value)}>
            <option value="">Cualquier estado</option>
            {ESTADOS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select className={claseSelect} value={filtros.dia} onChange={(e) => cambiar('dia', e.target.value as Filtros['dia'])}>
            <option value="">Cualquier día</option>
            {DIAS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <label className="flex items-center gap-2 rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-700">
            <input
              type="checkbox"
              checked={filtros.soloIngresoEsteAnio}
              onChange={(e) => cambiar('soloIngresoEsteAnio', e.target.checked)}
            />
            Entró este año
          </label>
          {hayFiltros && (
            <button onClick={() => setFiltros(FILTROS_VACIOS)} className="text-sm text-indigo-700 hover:underline">
              Quitar filtros
            </button>
          )}
        </div>
      </div>

      <p className="mb-2 text-sm text-stone-500">
        {resultado.length} de {personas.length} personas
      </p>

      {resultado.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-stone-500 shadow-sm">Nadie coincide con esos filtros.</p>
      ) : (
        <ul className="divide-y divide-stone-100 overflow-hidden rounded-xl bg-white shadow-sm">
          {resultado.map((p) => {
            const resp = p.responsableId ? porId.get(p.responsableId)?.nombre : NOMBRE_PADRE;
            return (
              <li key={p.id}>
                <button
                  onClick={() => onAbrir(p.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-indigo-50 ${p.estado !== 'Activo' ? 'opacity-60' : ''}`}
                >
                  <Iniciales nombre={p.nombre} chico />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-stone-800">{p.nombre}</div>
                    <div className="truncate text-sm text-stone-500">
                      {p.cargo} · {p.ministerio} · {p.lugar}
                    </div>
                  </div>
                  <div className="hidden text-right text-sm text-stone-500 sm:block">
                    <div>{p.dias.join(', ')}</div>
                    <div className="text-xs">Responsable: {resp ?? '—'}</div>
                  </div>
                  <EtiquetaEstado estado={p.estado} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
