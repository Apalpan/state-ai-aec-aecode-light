/**
 * GEN+ Deck Factory — deck.json schema
 * ------------------------------------
 * El deck.json es el ÚNICO contrato entre la Fábrica narrativa (agentes Claude)
 * y el Motor visual (Remotion). Los agentes producen este JSON; el motor lo
 * renderiza. Contenido y diseño quedan desacoplados.
 */

import type { Accent } from '../theme/genplus'

/** Los 8 actos obligatorios del storytelling GEN+. */
export type Act =
  | 'pain' // Dolor
  | 'evidence' // Evidencia
  | 'tension' // Tensión
  | 'paradigm' // Nuevo paradigma
  | 'system' // Sistema GEN+
  | 'demo' // Demo
  | 'impact' // Impacto
  | 'decision' // Decisión

/** Tipos de escena disponibles en el motor. Cada uno = un componente en /scenes. */
export type SceneType =
  | 'cover' // Portada / título de apertura
  | 'statement' // Una idea grande, alto contraste
  | 'evidence' // Dato + fuente citada
  | 'metricWall' // Muro de métricas animadas (counters)
  | 'nodeGraph' // Diagrama de nodos/agentes/datos (sistema operativo)
  | 'flow' // Flujo por pasos (pipeline, proceso)
  | 'comparison' // Antes/después · viejo/nuevo paradigma
  | 'quote' // Cita con atribución
  | 'demoFrame' // Marco para embeber demo / captura / video
  | 'impact' // Resultado / outcome grande
  | 'decision' // CTA / llamada a la acción / cierre

export interface Metric {
  value: number
  label: string
  prefix?: string
  suffix?: string
  /** decimales a mostrar en el count-up (default 0) */
  decimals?: number
  accent?: Accent
}

export interface Bullet {
  label: string
  note?: string
  /** icono opcional (nombre de glifo del set GEN+) */
  icon?: string
}

export interface GraphNode {
  id: string
  label: string
  /** posición relativa 0..1 en el lienzo de la escena */
  x: number
  y: number
  kind?: 'input' | 'agent' | 'model' | 'data' | 'output' | 'bim'
  accent?: Accent
}

export interface GraphEdge {
  from: string
  to: string
  label?: string
  /** anima el flujo de datos a lo largo de la arista */
  animated?: boolean
}

export interface FlowStep {
  label: string
  detail?: string
  icon?: string
}

export interface Comparison {
  leftTitle: string
  rightTitle: string
  left: string[]
  right: string[]
}

export interface Slide {
  id: string
  act: Act
  scene: SceneType
  /** duración en segundos de la escena (el motor la traduce a frames) */
  durationInSeconds: number

  eyebrow?: string
  title?: string
  subtitle?: string
  body?: string

  bullets?: Bullet[]
  metrics?: Metric[]
  graph?: { nodes: GraphNode[]; edges: GraphEdge[] }
  flow?: FlowStep[]
  comparison?: Comparison
  quote?: { text: string; source: string }
  media?: { type: 'image' | 'video' | 'iframe'; src: string; caption?: string }

  /** color de acento dominante de la escena */
  accent?: Accent
  /** transición de entrada */
  transition?: 'fade' | 'rise' | 'wipe' | 'cut'
  /** notas del presentador (vista de presentador, no se renderiza en el frame) */
  notes?: string
  /** fuente citada, se muestra como microcopy al pie */
  source?: string
}

export interface DeckMeta {
  title: string
  subtitle?: string
  author?: string
  event?: string
  date?: string
  fps?: number
  width?: number
  height?: number
  /** tema visual; hoy solo 'genplus-dark' */
  theme?: 'genplus-dark'
}

export interface Deck {
  meta: DeckMeta
  slides: Slide[]
}

// ---------------------------------------------------------------------------
// Utilidades de tiempo — el motor las usa para colocar Sequences.
// ---------------------------------------------------------------------------

export const framesFor = (seconds: number, fps: number): number =>
  Math.max(1, Math.round(seconds * fps))

export interface SlideTiming {
  slide: Slide
  index: number
  from: number
  durationInFrames: number
}

/** Convierte un deck en una línea de tiempo de Sequences consecutivas. */
export function timeline(deck: Deck): {
  totalFrames: number
  fps: number
  entries: SlideTiming[]
} {
  const fps = deck.meta.fps ?? 30
  let cursor = 0
  const entries = deck.slides.map((slide, index) => {
    const durationInFrames = framesFor(slide.durationInSeconds, fps)
    const entry: SlideTiming = { slide, index, from: cursor, durationInFrames }
    cursor += durationInFrames
    return entry
  })
  return { totalFrames: Math.max(1, cursor), fps, entries }
}
