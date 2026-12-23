# Registro de colaboradores (prototipo)

Prototipo para enseñarle al padre cómo se vería un registro de las personas que trabajan
con él: quién es, qué hace, en qué ministerio y lugar, y quién la coordina.

> Todas las personas son inventadas. Los cambios se guardan solo en tu navegador.

## Cómo correrlo

```bash
npm install
npm run dev      # abre http://localhost:3000
npm test         # pruebas de la lógica (filtros, organigrama, validación)
```

## Qué tiene

- **Lista** con buscador (nombre, cargo, habilidad) y filtros por ministerio, lugar,
  estado, día de servicio y "entró este año".
- **Ficha** de cada persona con todos sus datos, su cadena de mando y a quién coordina.
- **Organigrama** desde el padre hacia abajo.
- **Agregar y editar** personas. Abajo de la página hay un botón para volver a los datos
  de ejemplo.

## Guion para la demo

1. *¿Quién da catequesis los sábados?* → Lista, ministerio "Catequesis" y día "Sáb".
2. *¿A quién coordina Juan?* → Organigrama, o la ficha de Juan Pérez.
3. *¿Quién entró este año?* → Lista, casilla "Entró este año".
