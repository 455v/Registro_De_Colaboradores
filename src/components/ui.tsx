import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import type { Estado } from '../types/persona.ts';

const COLOR_ESTADO: Record<Estado, string> = {
  Activo: 'bg-emerald-100 text-emerald-800',
  Inactivo: 'bg-amber-100 text-amber-800',
  Baja: 'bg-stone-200 text-stone-600',
};

export function EtiquetaEstado({ estado }: { estado: Estado }) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${COLOR_ESTADO[estado]}`}>{estado}</span>
  );
}

export function Iniciales({ nombre, chico = false }: { nombre: string; chico?: boolean }) {
  const ini = nombre
    .replace(/^P\.\s*/, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join('');
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-800 ${
        chico ? 'h-7 w-7 text-xs' : 'h-12 w-12 text-base'
      }`}
    >
      {ini}
    </span>
  );
}

export function Modal({ titulo, onCerrar, children }: { titulo: string; onCerrar: () => void; children: ReactNode }) {
  useEffect(() => {
    const alPresionar = (e: KeyboardEvent) => e.key === 'Escape' && onCerrar();
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [onCerrar]);

  return (
    <div className="fixed inset-0 z-20 flex items-start justify-center overflow-y-auto bg-black/40 p-4" onClick={onCerrar}>
      <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
          <h2 className="text-lg font-semibold text-stone-800">{titulo}</h2>
          <button onClick={onCerrar} className="rounded p-1 text-stone-500 hover:bg-stone-100" aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
