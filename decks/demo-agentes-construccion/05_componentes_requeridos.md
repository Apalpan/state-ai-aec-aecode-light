# 05 · Componentes requeridos — Agentes de IA en la construcción

> Ejemplo trabajado de la salida del agente `component-spec`.

## Ya soportado (motor actual)
- `cover` ✅ · `statement` ✅ · `metricWall`/`evidence` ✅ · `comparison` ✅
- `nodeGraph` ✅ · `flow` ✅ · `quote` ✅ · `demoFrame` ✅ · `decision` ✅
- Primitivos: `Stage`, `KineticTitle`/`Lead`, `MetricWall`, `NodeGraph`,
  `FlowRail`/`BulletList` ✅
- Overlay de acto + barra de progreso ✅

## Faltante
Ninguno bloqueante para este deck. El demo se renderiza completo con el motor
actual.

### Mejoras opcionales (backlog)
### BIMWireframe — primitivo
- Propósito: fondo/acento con un modelo BIM en wireframe animado para reforzar
  el acto "Sistema".
- Props: `{ density?, rotate?, accent? }`
- Animación: rotación lenta + líneas que se dibujan.
- Archivo destino: `deck-factory/src/components/BIMWireframe.tsx`
- Estado: [ ] por construir (no requerido para el demo)

### BarChart — primitivo SVG
- Propósito: comparativas cuantitativas que hoy resolvemos con `metricWall`.
- Props: `{ series[], max?, accent? }`
- Estado: [ ] por construir
