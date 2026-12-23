import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { DIAS, ESTADOS, LUGARES, MINISTERIOS, NOMBRE_PADRE, TIPOS, type Dia, type Persona } from '../types/persona.ts';
import { descendientes, validarPersona } from '../utils/personas.ts';
import { Modal } from './ui.tsx';

interface Props {
  inicial: Persona;
  esNueva: boolean;
  personas: Persona[];
  onGuardar: (p: Persona) => void;
  onCerrar: () => void;
}

const claseCampo = 'w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-800 focus:border-indigo-500 focus:outline-none';

function Campo({ etiqueta, error, children, ancho = false }: { etiqueta: string; error?: string; children: ReactNode; ancho?: boolean }) {
  return (
    <label className={`block ${ancho ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1 block text-sm font-medium text-stone-600">{etiqueta}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}

export default function Formulario({ inicial, esNueva, personas, onGuardar, onCerrar }: Props) {
  const [p, setP] = useState<Persona>(inicial);
  const [habilidadesTexto, setHabilidadesTexto] = useState(inicial.habilidades.join(', '));
  const [intentoGuardar, setIntentoGuardar] = useState(false);

  const cambiar = <K extends keyof Persona>(k: K, v: Persona[K]) => setP((x) => ({ ...x, [k]: v }));
  const alternarDia = (d: Dia) =>
    cambiar('dias', p.dias.includes(d) ? p.dias.filter((x) => x !== d) : DIAS.filter((x) => x === d || p.dias.includes(x)));

  const final: Persona = {
    ...p,
    habilidades: habilidadesTexto.split(',').map((h) => h.trim()).filter(Boolean),
  };
  const errores = validarPersona(final, personas);
  const hayErrores = Object.keys(errores).length > 0;
  const mostrar = (k: keyof Persona) => (intentoGuardar ? errores[k] : undefined);

  // No se puede elegir como responsable a sí misma ni a alguien que tiene a su cargo.
  const posiblesResponsables = useMemo(() => {
    const prohibidos = descendientes(personas, p.id);
    return personas
      .filter((x) => x.id !== p.id && !prohibidos.has(x.id))
      .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  }, [personas, p.id]);

  const guardar = () => {
    setIntentoGuardar(true);
    if (!hayErrores) onGuardar(final);
  };

  return (
    <Modal titulo={esNueva ? 'Agregar persona' : `Editar: ${inicial.nombre}`} onCerrar={onCerrar}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          guardar();
        }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <Campo etiqueta="Nombre completo *" error={mostrar('nombre')} ancho>
          <input className={claseCampo} value={p.nombre} onChange={(e) => cambiar('nombre', e.target.value)} autoFocus />
        </Campo>
        <Campo etiqueta="Cargo *" error={mostrar('cargo')}>
          <input className={claseCampo} value={p.cargo} onChange={(e) => cambiar('cargo', e.target.value)} placeholder="Ej. Catequista" />
        </Campo>
        <Campo etiqueta="Ministerio o grupo *" error={mostrar('ministerio')}>
          <select className={claseCampo} value={p.ministerio} onChange={(e) => cambiar('ministerio', e.target.value)}>
            <option value="">Elige…</option>
            {MINISTERIOS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Responsable directo" error={mostrar('responsableId')}>
          <select
            className={claseCampo}
            value={p.responsableId ?? ''}
            onChange={(e) => cambiar('responsableId', e.target.value || null)}
          >
            <option value="">{NOMBRE_PADRE} (el padre)</option>
            {posiblesResponsables.map((x) => (
              <option key={x.id} value={x.id}>
                {x.nombre} — {x.cargo}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Lugar *" error={mostrar('lugar')}>
          <select className={claseCampo} value={p.lugar} onChange={(e) => cambiar('lugar', e.target.value)}>
            <option value="">Elige…</option>
            {LUGARES.map((l) => <option key={l}>{l}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Tipo">
          <select className={claseCampo} value={p.tipo} onChange={(e) => cambiar('tipo', e.target.value as Persona['tipo'])}>
            {TIPOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Estado">
          <select className={claseCampo} value={p.estado} onChange={(e) => cambiar('estado', e.target.value as Persona['estado'])}>
            {ESTADOS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Campo>
        <Campo etiqueta="Teléfono">
          <input className={claseCampo} value={p.telefono} onChange={(e) => cambiar('telefono', e.target.value)} />
        </Campo>
        <Campo etiqueta="Correo" error={mostrar('correo')}>
          <input className={claseCampo} type="email" value={p.correo} onChange={(e) => cambiar('correo', e.target.value)} />
        </Campo>
        <Campo etiqueta="Fecha de ingreso *" error={mostrar('fechaIngreso')}>
          <input className={claseCampo} type="date" value={p.fechaIngreso} onChange={(e) => cambiar('fechaIngreso', e.target.value)} />
        </Campo>
        <Campo etiqueta="Horario">
          <input className={claseCampo} value={p.horario} onChange={(e) => cambiar('horario', e.target.value)} placeholder="Ej. 10:00 a 12:00" />
        </Campo>
        <fieldset className="sm:col-span-2">
          <legend className="mb-1 text-sm font-medium text-stone-600">Días de servicio</legend>
          <div className="flex flex-wrap gap-2">
            {DIAS.map((d) => (
              <button
                type="button"
                key={d}
                onClick={() => alternarDia(d)}
                className={`rounded-lg border px-3 py-1.5 text-sm ${
                  p.dias.includes(d) ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-stone-300 text-stone-700 hover:bg-stone-50'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </fieldset>
        <Campo etiqueta="Habilidades (separadas por comas)" ancho>
          <input className={claseCampo} value={habilidadesTexto} onChange={(e) => setHabilidadesTexto(e.target.value)} placeholder="Ej. Guitarra, Cómputo, Manejo" />
        </Campo>
        <Campo etiqueta="Contacto de emergencia (nombre y parentesco)">
          <input className={claseCampo} value={p.emergenciaNombre} onChange={(e) => cambiar('emergenciaNombre', e.target.value)} />
        </Campo>
        <Campo etiqueta="Teléfono de emergencia">
          <input className={claseCampo} value={p.emergenciaTelefono} onChange={(e) => cambiar('emergenciaTelefono', e.target.value)} />
        </Campo>

        <div className="flex items-center justify-end gap-2 sm:col-span-2">
          {intentoGuardar && hayErrores && <span className="mr-auto text-sm text-red-600">Revisa los campos marcados.</span>}
          <button type="button" onClick={onCerrar} className="rounded-lg px-4 py-2 text-stone-600 hover:bg-stone-100">
            Cancelar
          </button>
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
            Guardar
          </button>
        </div>
      </form>
    </Modal>
  );
}
