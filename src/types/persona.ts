export const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] as const;
export type Dia = (typeof DIAS)[number];

export const TIPOS = ['Voluntario', 'Empleado', 'Servicio social'] as const;
export type Tipo = (typeof TIPOS)[number];

export const ESTADOS = ['Activo', 'Inactivo', 'Baja'] as const;
export type Estado = (typeof ESTADOS)[number];

export const MINISTERIOS = [
  'Administración',
  'Cáritas',
  'Catequesis',
  'Coro',
  'Liturgia',
  'Mantenimiento',
] as const;

export const LUGARES = ['Parroquia San José', 'Capilla Santa Rita', 'Capilla del Carmen'] as const;

/** El padre no es un registro: es la raíz del organigrama. */
export const NOMBRE_PADRE = 'P. Miguel Ángel Torres';

export interface Persona {
  id: string;
  nombre: string;
  cargo: string;
  telefono: string;
  correo: string;
  ministerio: string;
  /** Quién la coordina. `null` = reporta directo al padre. */
  responsableId: string | null;
  lugar: string;
  tipo: Tipo;
  estado: Estado;
  /** Formato AAAA-MM-DD */
  fechaIngreso: string;
  dias: Dia[];
  horario: string;
  habilidades: string[];
  emergenciaNombre: string;
  emergenciaTelefono: string;
}
