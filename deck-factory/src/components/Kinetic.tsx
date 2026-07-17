import React from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'
import { genplus } from '../theme/genplus'
import { riseSpring, riseY, stagger } from './anim'

/**
 * KineticTitle — revela un título grande palabra por palabra con spring.
 * Es la firma tipográfica del sistema: grande, con peso, con ritmo.
 */
export const KineticTitle: React.FC<{
  text: string
  size?: number
  accent?: string
  delay?: number
  maxWidth?: number
  align?: 'left' | 'center'
}> = ({ text, size = genplus.type.h2, accent, delay = 6, maxWidth = 1400, align = 'left' }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const words = text.split(' ')
  const accentColor =
    (accent && (genplus.accents as Record<string, string>)[accent]) || genplus.color.ink

  return (
    <h1
      style={{
        margin: 0,
        maxWidth,
        fontFamily: genplus.font.display,
        fontWeight: genplus.weight.bold,
        fontSize: size,
        lineHeight: 1.04,
        letterSpacing: '-0.02em',
        color: genplus.color.ink,
        textAlign: align,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.24em',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
      }}
    >
      {words.map((w, i) => {
        const p = riseSpring(frame, fps, stagger(i, 3, delay))
        // Resalta la última cláusula tras un guión largo con el color de acento.
        const emphasized = text.includes('—') && text.indexOf(w) > text.indexOf('—')
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              transform: `translateY(${riseY(p, 44)}px)`,
              color: emphasized ? accentColor : undefined,
            }}
          >
            {w}
          </span>
        )
      })}
    </h1>
  )
}

/** Párrafo de apoyo con reveal suave. */
export const Lead: React.FC<{
  children: React.ReactNode
  delay?: number
  maxWidth?: number
}> = ({ children, delay = 16, maxWidth = 1000 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = riseSpring(frame, fps, delay)
  return (
    <p
      style={{
        margin: `${genplus.space(4)}px 0 0`,
        maxWidth,
        fontFamily: genplus.font.text,
        fontWeight: genplus.weight.regular,
        fontSize: genplus.type.lead,
        lineHeight: 1.4,
        color: genplus.color.inkSoft,
        opacity: p,
        transform: `translateY(${riseY(p, 24)}px)`,
      }}
    >
      {children}
    </p>
  )
}
