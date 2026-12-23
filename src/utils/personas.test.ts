import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PERSONAS_EJEMPLO } from '../data/ejemplo.ts';
import {
  armarOrganigrama,
  cadenaDeMando,
  coordinados,
  descendientes,
  filtrarPersonas,
  FILTROS_VACIOS,
  normalizar,
  nuevoId,
  validarPersona,
} from './personas.ts';

const nombres = (ps: { nombre: string }[]) => ps.map((p) => p.nombre).sort();

describe('datos de ejemplo', () => {
  it('trae 20 personas con ids únicos y responsables que existen', () => {
    assert.equal(PERSONAS_EJEMPLO.length, 20);
    const ids = new Set(PERSONAS_EJEMPLO.map((p) => p.id));
    assert.equal(ids.size, 20);
    for (const p of PERSONAS_EJEMPLO) {
      if (p.responsableId) assert.ok(ids.has(p.responsableId), `${p.nombre} tiene un responsable que no existe`);
      assert.deepEqual(validarPersona(p, PERSONAS_EJEMPLO), {}, `${p.nombre} no pasa la validación`);
    }
  });
});

describe('las 3 preguntas de la demo', () => {
  it('¿quién da catequesis los sábados?', () => {
    const r = filtrarPersonas(PERSONAS_EJEMPLO, { ...FILTROS_VACIOS, ministerio: 'Catequesis', dia: 'Sáb' });
    assert.deepEqual(nombres(r), ['Ana Sofía Martínez', 'Juan Pérez Ramírez', 'Luis Fernando Gómez']);
  });

  it('¿a quién coordina Juan?', () => {
    assert.deepEqual(nombres(coordinados(PERSONAS_EJEMPLO, 'p01')), [
      'Ana Sofía Martínez',
      'Carmen Ruiz Ortega',
      'Diego Morales',
      'Luis Fernando Gómez',
    ]);
  });

  it('¿quién entró este año? (2026)', () => {
    const r = filtrarPersonas(PERSONAS_EJEMPLO, { ...FILTROS_VACIOS, soloIngresoEsteAnio: true }, 2026);
    assert.deepEqual(nombres(r), ['Ana Sofía Martínez', 'Diego Morales', 'Fernando Aguilar', 'Sofía Jiménez']);
  });
});

describe('filtrarPersonas', () => {
  it('sin filtros regresa a todos', () => {
    assert.equal(filtrarPersonas(PERSONAS_EJEMPLO, FILTROS_VACIOS).length, 20);
  });

  it('busca sin importar acentos ni mayúsculas, también en cargo y habilidades', () => {
    assert.deepEqual(nombres(filtrarPersonas(PERSONAS_EJEMPLO, { ...FILTROS_VACIOS, texto: 'SOFIA' })), [
      'Ana Sofía Martínez',
      'Sofía Jiménez',
    ]);
    assert.deepEqual(nombres(filtrarPersonas(PERSONAS_EJEMPLO, { ...FILTROS_VACIOS, texto: 'organista' })), ['Sofía Jiménez']);
    assert.equal(filtrarPersonas(PERSONAS_EJEMPLO, { ...FILTROS_VACIOS, texto: 'guitarra' }).length, 3);
  });

  it('combina filtros: lugar y estado', () => {
    const r = filtrarPersonas(PERSONAS_EJEMPLO, { ...FILTROS_VACIOS, lugar: 'Capilla Santa Rita', estado: 'Baja' });
    assert.deepEqual(nombres(r), ['Héctor Medina']);
  });

  it('normalizar quita acentos', () => {
    assert.equal(normalizar('  Héctor MÉDINA '), 'hector medina');
  });
});

describe('organigrama', () => {
  it('debajo del padre están los 5 coordinadores', () => {
    const raices = armarOrganigrama(PERSONAS_EJEMPLO);
    assert.deepEqual(nombres(raices.map((n) => n.persona)), [
      'Guadalupe Hernández',
      'Juan Pérez Ramírez',
      'Lucía Romero',
      'María Elena López',
      'Roberto Sánchez Díaz',
    ]);
    const total = (ns: ReturnType<typeof armarOrganigrama>): number => ns.reduce((s, n) => s + 1 + total(n.hijos), 0);
    assert.equal(total(raices), 20, 'todas las personas aparecen una vez');
  });

  it('si el responsable ya no existe, la persona queda directo bajo el padre', () => {
    const sinJuan = PERSONAS_EJEMPLO.filter((p) => p.id !== 'p01');
    const raices = armarOrganigrama(sinJuan).map((n) => n.persona.nombre);
    assert.ok(raices.includes('Ana Sofía Martínez'));
  });

  it('cadenaDeMando sube hasta el coordinador', () => {
    assert.deepEqual(cadenaDeMando(PERSONAS_EJEMPLO, 'p05').map((p) => p.id), ['p01']);
    assert.deepEqual(cadenaDeMando(PERSONAS_EJEMPLO, 'p01'), []);
  });

  it('descendientes encuentra todos los niveles', () => {
    const conNieto = [
      ...PERSONAS_EJEMPLO,
      { ...PERSONAS_EJEMPLO[4], id: 'p99', nombre: 'Nieta', responsableId: 'p05' },
    ];
    assert.deepEqual([...descendientes(conNieto, 'p01')].sort(), ['p05', 'p06', 'p07', 'p08', 'p99']);
  });
});

describe('validarPersona', () => {
  const juan = PERSONAS_EJEMPLO[0];

  it('pide nombre, cargo y fecha', () => {
    const e = validarPersona({ ...juan, nombre: ' ', cargo: '', fechaIngreso: '' }, PERSONAS_EJEMPLO);
    assert.ok(e.nombre && e.cargo && e.fechaIngreso);
  });

  it('no deja que alguien se coordine a sí mismo', () => {
    assert.ok(validarPersona({ ...juan, responsableId: 'p01' }, PERSONAS_EJEMPLO).responsableId);
  });

  it('no deja hacer círculos (Juan bajo Ana, que está bajo Juan)', () => {
    assert.ok(validarPersona({ ...juan, responsableId: 'p05' }, PERSONAS_EJEMPLO).responsableId);
  });

  it('nuevoId no repite', () => {
    const id = nuevoId(PERSONAS_EJEMPLO);
    assert.ok(!PERSONAS_EJEMPLO.some((p) => p.id === id));
  });
});
