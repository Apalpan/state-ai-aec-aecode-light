/**
 * GEN+ Deck Factory — Design tokens
 * ---------------------------------
 * Dirección visual: ingeniería · IA · futuro · precisión · sistema.
 * Fondo oscuro premium, alto contraste, verde/azul energético controlado.
 *
 * Estos tokens son la ÚNICA fuente de verdad de color/tipografía/ritmo.
 * Toda escena y componente los consume — nunca hardcodear hex sueltos.
 */

export const genplus = {
  /** Lienzo base de render (16:9 cinematográfico). */
  canvas: {
    width: 1920,
    height: 1080,
    fps: 30,
  },

  color: {
    // Fondos (oscuro técnico, con profundidad)
    bg: '#05080F',
    bgDeep: '#02040A',
    surface: '#0B1120',
    surface2: '#111A2E',
    panel: 'rgba(12, 20, 38, 0.72)',
    // Líneas / grilla técnica
    grid: 'rgba(120, 160, 255, 0.08)',
    border: 'rgba(150, 180, 255, 0.14)',
    borderStrong: 'rgba(150, 180, 255, 0.28)',
    // Tinta
    ink: '#EAF1FF',
    inkSoft: '#B7C6E6',
    muted: '#6E80A6',
    faint: '#3E4C6B',
    // Acentos de marca (energético controlado)
    green: '#3BE28B',
    greenDeep: '#12B36B',
    teal: '#26D6D0',
    blue: '#4C7DFF',
    blueDeep: '#2B5BFF',
    indigo: '#7C7EDF',
    // Alertas / tensión narrativa
    amber: '#FFB454',
    risk: '#FF5E7A',
  },

  /** Rampa de acentos indexable por nombre desde deck.json (slide.accent). */
  accents: {
    green: '#3BE28B',
    teal: '#26D6D0',
    blue: '#4C7DFF',
    indigo: '#7C7EDF',
    amber: '#FFB454',
    risk: '#FF5E7A',
  },

  /** Glows radiales para el "aura" técnica del fondo. */
  glow: {
    green: 'rgba(59, 226, 139, 0.20)',
    blue: 'rgba(76, 125, 255, 0.22)',
    teal: 'rgba(38, 214, 208, 0.18)',
    risk: 'rgba(255, 94, 122, 0.18)',
  },

  font: {
    display: "'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif",
    text: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace",
  },

  /** Escala tipográfica en px sobre el lienzo 1920×1080 (grande, cinematográfica). */
  type: {
    eyebrow: 26,
    kicker: 34,
    body: 40,
    lead: 52,
    h3: 72,
    h2: 104,
    h1: 148,
    display: 200,
  },

  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  space: (n: number) => n * 8,

  radius: {
    sm: 12,
    md: 20,
    lg: 32,
    pill: 999,
  },

  /** Curvas de easing cinematográficas (para interpolate/spring). */
  ease: {
    // cubic-bezier equivalentes; para spring usar los configs de abajo.
    out: [0.22, 1, 0.36, 1] as [number, number, number, number],
    inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  },

  spring: {
    /** Entrada suave y premium (sin rebote agresivo). */
    gentle: { damping: 200, stiffness: 120, mass: 0.9 },
    /** Reveal con carácter. */
    snappy: { damping: 26, stiffness: 220, mass: 0.7 },
  },
} as const

export type Accent = keyof typeof genplus.accents

export const accentColor = (a?: string): string =>
  (a && (genplus.accents as Record<string, string>)[a]) || genplus.color.blue

export const accentGlow = (a?: string): string =>
  (a && (genplus.glow as Record<string, string>)[a]) || genplus.glow.blue
