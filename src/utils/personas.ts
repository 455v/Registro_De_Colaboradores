// Lógica sin pantalla: filtrar, armar el organigrama y validar.
// Todo lo de aquí tiene pruebas en personas.test.ts.
import type { Dia, Persona } from '../types/persona.ts';

export interface Filtros {
  texto: string;
  ministerio: string; // '' = todos
  lugar: string;
  estado: string;
  dia: Dia | '';
  soloIngresoEsteAnio: boolean;
}

export const FILTROS_VACIOS: Filtros = {
  texto: '',
  ministerio: '',
  lugar: '',
  estado: '',
  dia: '',
  soloIngresoEsteAnio: false,
};

/** Minúsculas y sin acentos, para que "jose" encuentre "José". */
export function normalizar(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function filtrarPersonas(personas: Persona[], f: Filtros, anioActual = new Date().getFullYear()): Persona[] {
  const texto = normalizar(f.texto);
  return personas.filter((p) => {
    if (f.ministerio && p.ministerio !== f.ministerio) return false;
    if (f.lugar && p.lugar !== f.lugar) return false;
    if (f.estado && p.estado !== f.estado) return false;
    if (f.dia && !p.dias.includes(f.dia)) return false;
    if (f.soloIngresoEsteAnio && !p.fechaIngreso.startsWith(String(anioActual))) return false;
    if (texto) {
      const dondeBuscar = normalizar([p.nombre, p.cargo, ...p.habilidades].join(' '));
      if (!dondeBuscar.includes(texto)) return false;
    }
    return true;
  });
}

/** Las personas que coordina directamente `id` (`null` = las que reportan al padre). */
export function coordinados(personas: Persona[], id: string | null): Persona[] {
  return personas
    .filter((p) => p.responsableId === id)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

/** Los ids de todos los que están debajo de `id`, a cualquier nivel. */
export function descendientes(personas: Persona[], id: string): Set<string> {
  const resultado = new Set<string>();
  const pendientes = [id];
  while (pendientes.length) {
    const actual = pendientes.pop()!;
    for (const p of personas) {
      if (p.responsableId === actual && !resultado.has(p.id)) {
        resultado.add(p.id);
        pendientes.push(p.id);
      }
    }
  }
  return resultado;
}

/** De la persona hacia arriba: su responsable, el responsable de este, etc. No incluye al padre. */
export function cadenaDeMando(personas: Persona[], id: string): Persona[] {
  const porId = new Map(personas.map((p) => [p.id, p]));
  const cadena: Persona[] = [];
  const vistos = new Set<string>([id]);
  let actual = porId.get(id)?.responsableId ?? null;
  while (actual && !vistos.has(actual)) {
    const jefe = porId.get(actual);
    if (!jefe) break;
    cadena.push(jefe);
    vistos.add(actual);
    actual = jefe.responsableId;
  }
  return cadena;
}

export interface Nodo {
  persona: Persona;
  hijos: Nodo[];
}

/** El organigrama: los que reportan al padre, y debajo de cada uno los que coordina. */
export function armarOrganigrama(personas: Persona[]): Nodo[] {
  const ids = new Set(personas.map((p) => p.id));
  const armar = (p: Persona, camino: Set<string>): Nodo => ({
    persona: p,
    hijos: coordinados(personas, p.id)
      .filter((h) => !camino.has(h.id))
      .map((h) => armar(h, new Set([...camino, h.id]))),
  });
  // Si el responsable ya no existe, la persona se cuelga directo del padre.
  const raices = personas
    .filter((p) => p.responsableId === null || !ids.has(p.responsableId))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  return raices.map((p) => armar(p, new Set([p.id])));
}

/** Errores del formulario, por campo. Vacío = se puede guardar. */
export function validarPersona(p: Persona, todas: Persona[]): Partial<Record<keyof Persona, string>> {
  const errores: Partial<Record<keyof Persona, string>> = {};
  if (!p.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';
  if (!p.cargo.trim()) errores.cargo = 'El cargo es obligatorio.';
  if (!p.ministerio) errores.ministerio = 'Elige un ministerio.';
  if (!p.lugar) errores.lugar = 'Elige un lugar.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.fechaIngreso)) errores.fechaIngreso = 'Pon la fecha de ingreso.';
  if (p.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.correo)) errores.correo = 'El correo no parece válido.';
  if (p.responsableId) {
    if (p.responsableId === p.id) errores.responsableId = 'Una persona no puede coordinarse a sí misma.';
    else if (descendientes(todas, p.id).has(p.responsableId))
      errores.responsableId = 'Esa persona está a su cargo: se haría un círculo.';
  }
  return errores;
}

export function nuevoId(personas: Persona[]): string {
  let n = personas.length + 1;
  const ids = new Set(personas.map((p) => p.id));
  while (ids.has(`p${String(n).padStart(2, '0')}`)) n++;
  return `p${String(n).padStart(2, '0')}`;
}
