import { Network, Plus, RotateCcw, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import Ficha from './components/Ficha.tsx';
import Formulario from './components/Formulario.tsx';
import Lista from './components/Lista.tsx';
import Organigrama from './components/Organigrama.tsx';
import type { Persona } from './types/persona.ts';
import { nuevoId } from './utils/personas.ts';
import { cargarPersonas, guardarPersonas, restablecerEjemplo } from './utils/storage.ts';

type Vista = 'lista' | 'organigrama';
type Edicion = { persona: Persona; esNueva: boolean } | null;

/** AAAA-MM-DD con la hora de la compu (toISOString usaría UTC y de noche daría mañana). */
function hoyLocal(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function personaVacia(personas: Persona[]): Persona {
  return {
    id: nuevoId(personas),
    nombre: '',
    cargo: '',
    telefono: '',
    correo: '',
    ministerio: '',
    responsableId: null,
    lugar: '',
    tipo: 'Voluntario',
    estado: 'Activo',
    fechaIngreso: hoyLocal(),
    dias: [],
    horario: '',
    habilidades: [],
    emergenciaNombre: '',
    emergenciaTelefono: '',
  };
}

export default function App() {
  const [personas, setPersonas] = useState<Persona[]>(cargarPersonas);
  const [vista, setVista] = useState<Vista>('lista');
  const [abiertaId, setAbiertaId] = useState<string | null>(null);
  const [edicion, setEdicion] = useState<Edicion>(null);

  useEffect(() => guardarPersonas(personas), [personas]);

  const abierta = personas.find((p) => p.id === abiertaId) ?? null;

  const guardar = (p: Persona) => {
    setPersonas((lista) => (lista.some((x) => x.id === p.id) ? lista.map((x) => (x.id === p.id ? p : x)) : [...lista, p]));
    setEdicion(null);
    setAbiertaId(p.id);
  };

  const restablecer = () => {
    if (confirm('¿Borrar los cambios y volver a las 20 personas de ejemplo?')) {
      setPersonas(restablecerEjemplo());
      setAbiertaId(null);
    }
  };

  const pestana = (v: Vista, icono: ReactNode, texto: string) => (
    <button
      onClick={() => setVista(v)}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 font-medium ${
        vista === v ? 'bg-white text-indigo-800 shadow-sm' : 'text-indigo-100 hover:bg-indigo-600'
      }`}
    >
      {icono} {texto}
    </button>
  );

  return (
    <div className="min-h-screen">
      <div className="bg-amber-100 px-4 py-1.5 text-center text-sm text-amber-900">
        Prototipo para demostración · todas las personas son inventadas
      </div>
      <header className="bg-indigo-700 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-4">
          <div className="mr-auto">
            <h1 className="text-xl font-bold">Registro de colaboradores</h1>
            <p className="text-sm text-indigo-200">Quién trabaja con el padre, en qué y bajo quién</p>
          </div>
          <button
            onClick={() => setEdicion({ persona: personaVacia(personas), esNueva: true })}
            className="flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 font-medium text-indigo-950 hover:bg-amber-300"
          >
            <Plus size={18} /> Agregar persona
          </button>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-2 px-4 pb-3">
          {pestana('lista', <Users size={18} />, 'Lista')}
          {pestana('organigrama', <Network size={18} />, 'Organigrama')}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {vista === 'lista' ? (
          <Lista personas={personas} onAbrir={setAbiertaId} />
        ) : (
          <Organigrama personas={personas} onAbrir={setAbiertaId} />
        )}
        <div className="mt-8 text-center">
          <button onClick={restablecer} className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-800">
            <RotateCcw size={14} /> Volver a los datos de ejemplo
          </button>
        </div>
      </main>

      {abierta && !edicion && (
        <Ficha
          persona={abierta}
          personas={personas}
          onAbrir={setAbiertaId}
          onEditar={() => setEdicion({ persona: abierta, esNueva: false })}
          onCerrar={() => setAbiertaId(null)}
        />
      )}
      {edicion && (
        <Formulario
          inicial={edicion.persona}
          esNueva={edicion.esNueva}
          personas={personas}
          onGuardar={guardar}
          onCerrar={() => setEdicion(null)}
        />
      )}
    </div>
  );
}
