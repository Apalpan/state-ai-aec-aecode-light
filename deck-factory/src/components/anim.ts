/**
 * Helpers de animación reutilizables sobre la API de Remotion.
 * Mantienen el "sabor" GEN+ consistente: entradas suaves, sin rebote barato.
 */
import { interpolate, spring } from 'remotion'
import { genplus } from '../theme/genplus'

/** Rampa 0→1 con easing GEN+, con delay y duración en frames. */
export function rampIn(
  frame: number,
  { delay = 0, duration = 20 }: { delay?: number; duration?: number } = {}
): number {
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: (t) => cubicBezier(genplus.ease.out, t),
  })
}

/** Spring premium (gentle) normalizado 0→1. */
export function riseSpring(
  frame: number,
  fps: number,
  delay = 0,
  config = genplus.spring.gentle
): number {
  return spring({ frame: frame - delay, fps, config })
}

/** Traslada un progreso 0→1 a un desplazamiento en Y (px) que decae a 0. */
export const riseY = (p: number, from = 40): number => (1 - p) * from

/** Salida por fade en los últimos `tail` frames de una escena. */
export function fadeOut(frame: number, total: number, tail = 16): number {
  return interpolate(frame, [total - tail, total], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
}

/** Aproximación de cubic-bezier(x1,y1,x2,y2) evaluada como easing en t. */
export function cubicBezier(
  [, y1, , y2]: [number, number, number, number],
  t: number
): number {
  // Curva y(t) aproximada con Bézier cúbica (control x ignorado para easing suave).
  const u = 1 - t
  return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t
}

/** Stagger: delay incremental por índice. */
export const stagger = (index: number, step = 6, base = 0): number =>
  base + index * step
