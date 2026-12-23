// Única puerta a localStorage. Si cambia la forma de Persona, sube la versión de la llave.
import { PERSONAS_EJEMPLO } from '../data/ejemplo.ts';
import type { Persona } from '../types/persona.ts';

const LLAVE = 'proyecto-del-padre.personas.v1';

export function cargarPersonas(): Persona[] {
  try {
    const guardado = localStorage.getItem(LLAVE);
    if (guardado) {
      const datos = JSON.parse(guardado);
      if (Array.isArray(datos)) return datos as Persona[];
    }
  } catch {
    // Datos dañados: se vuelve a los de ejemplo.
  }
  return structuredClone(PERSONAS_EJEMPLO);
}

export function guardarPersonas(personas: Persona[]): void {
  localStorage.setItem(LLAVE, JSON.stringify(personas));
}

export function restablecerEjemplo(): Persona[] {
  localStorage.removeItem(LLAVE);
  return structuredClone(PERSONAS_EJEMPLO);
}
