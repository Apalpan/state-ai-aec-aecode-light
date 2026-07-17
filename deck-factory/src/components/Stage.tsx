import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { genplus, accentGlow } from '../theme/genplus'
import { rampIn, fadeOut } from './anim'

/**
 * Stage — marco base de toda escena GEN+.
 * Fondo oscuro técnico + grilla + aura de acento + eyebrow + pie de fuente.
 * Aplica fade-out global en la cola para transiciones limpias entre slides.
 */
export const Stage: React.FC<{
  accent?: string
  eyebrow?: string
  source?: string
  children: React.ReactNode
  /** desactiva el fade-out de cola (para escenas que cortan en seco) */
  hardCut?: boolean
}> = ({ accent, eyebrow, source, children, hardCut }) => {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const opacity = hardCut ? 1 : fadeOut(frame, durationInFrames, 14)
  const glow = accentGlow(accent)

  return (
    <AbsoluteFill
      style={{
        backgroundColor: genplus.color.bg,
        color: genplus.color.ink,
        fontFamily: genplus.font.text,
        opacity,
      }}
    >
      {/* Aura de acento */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(1200px 700px at 78% 18%, ${glow}, transparent 60%), radial-gradient(900px 900px at 8% 92%, ${genplus.glow.blue}, transparent 55%)`,
        }}
      />
      {/* Grilla técnica */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${genplus.color.grid} 1px, transparent 1px), linear-gradient(90deg, ${genplus.color.grid} 1px, transparent 1px)`,
          backgroundSize: '96px 96px',
          maskImage:
            'radial-gradient(120% 120% at 50% 30%, #000 40%, transparent 100%)',
        }}
      />
      {/* Viñeta */}
      <AbsoluteFill
        style={{
          boxShadow: 'inset 0 0 400px rgba(0,0,0,0.6)',
        }}
      />

      {/* Contenido */}
      <AbsoluteFill
        style={{
          padding: genplus.space(14),
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {eyebrow ? <Eyebrow accent={accent}>{eyebrow}</Eyebrow> : null}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {children}
        </div>
        {source ? <SourceLine>{source}</SourceLine> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

export const Eyebrow: React.FC<{ accent?: string; children: React.ReactNode }> = ({
  accent,
  children,
}) => {
  const frame = useCurrentFrame()
  const p = rampIn(frame, { delay: 2, duration: 16 })
  const color =
    (accent && (genplus.accents as Record<string, string>)[accent]) || genplus.color.green
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: genplus.space(1.5),
        opacity: p,
        transform: `translateY(${(1 - p) * 8}px)`,
      }}
    >
      <span
        style={{
          width: 34,
          height: 3,
          borderRadius: 3,
          backgroundColor: color,
          boxShadow: `0 0 20px ${color}`,
        }}
      />
      <span
        style={{
          fontFamily: genplus.font.mono,
          fontSize: genplus.type.eyebrow,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: genplus.color.inkSoft,
        }}
      >
        {children}
      </span>
    </div>
  )
}

const SourceLine: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame()
  const p = rampIn(frame, { delay: 18, duration: 20 })
  return (
    <div
      style={{
        opacity: p * 0.7,
        fontFamily: genplus.font.mono,
        fontSize: genplus.type.eyebrow - 4,
        letterSpacing: '0.06em',
        color: genplus.color.muted,
      }}
    >
      Fuente · {children}
    </div>
  )
}
