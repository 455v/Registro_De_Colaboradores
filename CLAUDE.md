# Proyecto Del Padre

## Qué es
Registro de las personas que trabajan con un padre (párroco): cargo, ministerio, quién las
coordina y datos de contacto, con lista filtrable y organigrama. Etapa: prototipo para la
demo de la prueba de concepto; guarda todo en el navegador (`localStorage`), sin servidor,
y solo con personas inventadas.

## Cómo se corre
- Instalar dependencias: `npm install`
- Correr las pruebas: `npm test`
- Revisar tipos: `npm run lint`
- Levantar el proyecto: `npm run dev` (http://localhost:3000)
- Compilar: `npm run build` (genera `dist/`)

## Reglas del código
- TypeScript y React con componentes de función. Estilos con clases de Tailwind; íconos de
  `lucide-react`. Nombres de variables y textos en español.
- Pantallas en `src/components/`, tipos y listas fijas (ministerios, lugares, días) en
  `src/types/persona.ts`, datos de ejemplo en `src/data/ejemplo.ts`.
- La lógica sin pantalla (filtrar, organigrama, validar) va en `src/utils/personas.ts` y
  lleva pruebas en `personas.test.ts`. Las 3 preguntas de la demo tienen su prueba: no la
  rompas sin avisar.
- Leer y guardar en `localStorage` solo a través de `src/utils/storage.ts`. Si cambia la
  forma de `Persona`, sube la versión de la llave.
- Nada de datos reales de personas en el código, las pruebas ni las tareas: es información
  personal protegida (LFPDPPP) y la pertenencia a una iglesia es dato sensible.
- Nunca escribas el contenido de un `.env` ni llaves de API en el código o en las tareas.

## Con quién trabajas
Víctor está aprendiendo a desarrollar. Explícale lo que haces y por qué, en español
y en términos sencillos. Él aprueba cada plan, revisa cada cambio e integra.

## Cómo trabajamos las tareas (MikiTasks)
- Las tareas viven en MikiTasks, en el área `io88qk3w5`. Usa el MCP `mikitasks`.
  Si no responde, avisa y no trabajes de memoria.
- Antes de tocar nada, lee la tarea completa con sus comentarios. No la trabajes si no
  está aceptada, si le falta la descripción o los criterios de aceptación, o si tiene
  dudas o bloqueos abiertos: di qué falta.
- Al empezar, pásala a `in_progress`.
- Investiga el código y presenta el plan en pocas líneas. Espera un "dale" antes de
  editar. Si te preguntan algo, contesta y espera.
- Trabaja en una rama `ID_DE_LA_TAREA-descripcion-corta`. Nunca hagas merge, push a
  la rama principal ni deploy.
- Haz solo lo que pide la tarea. Si encuentras otro problema, propón una tarea nueva;
  no lo arregles de paso.
- Si una decisión cambia lo que pide la tarea, actualiza la descripción o los
  criterios. No la dejes solo en un comentario.
- Si algo falla, demuestra la causa raíz antes de proponer el arreglo.
- Antes de decir que algo funciona, corre la prueba o el comando que lo demuestra y
  cita la salida. Si no pudiste comprobar algo, dilo.
- Cuando Víctor diga que ya lo integró, cierra la tarea en `done` con su resultado:
  qué cambió, cómo se comprobó y qué quedó fuera.
- Al crear o actualizar tareas, manda un solo campo de texto largo por llamada
  (descripción, criterios o resultado) y relee la respuesta.
- Las ideas que nadie decidió hacer van al scratchpad del área, no al board.
- Si algo de este archivo está mal, falta o confunde, dilo para corregirlo.
