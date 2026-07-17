import React from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'
import { genplus } from '../theme/genplus'
import type { FlowStep } from '../deck/schema'
import { rampIn, riseSpring, riseY, stagger } from './anim'

/** FlowRail — pasos secuenciales conectados por un riel con progreso animado. */
export const FlowRail: React.FC<{ steps: FlowStep[]; accent?: string }> = ({ steps, accent }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const color =
    (accent && (genplus.accents as Record<string, string>)[accent]) || genplus.color.teal
  const rail = rampIn(frame, { delay: 12, duration: steps.length * 12 })

  return (
    <div style={{ marginTop: genplus.space(8), position: 'relative' }}>
      {/* riel */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: '6%',
          right: '6%',
          height: 3,
          background: genplus.color.border,
          borderRadius: 3,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: '6%',
          width: `${rail * 88}%`,
          height: 3,
          background: color,
          borderRadius: 3,
          boxShadow: `0 0 18px ${color}`,
        }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: genplus.space(4) }}>
        {steps.map((s, i) => {
          const p = riseSpring(frame, fps, stagger(i, 10, 8))
          return (
            <div
              key={i}
              style={{
                opacity: p,
                transform: `translateY(${riseY(p, 26)}px)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: genplus.space(2),
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: genplus.radius.md,
                  background: genplus.color.surface,
                  border: `2px solid ${color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: genplus.font.mono,
                  fontSize: 34,
                  fontWeight: genplus.weight.bold,
                  color,
                  boxShadow: `0 0 30px ${color}33`,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <div
                style={{
                  fontFamily: genplus.font.display,
                  fontSize: genplus.type.h3 * 0.5,
                  fontWeight: genplus.weight.bold,
                  color: genplus.color.ink,
                }}
              >
                {s.label}
              </div>
              {s.detail ? (
                <div
                  style={{
                    fontFamily: genplus.font.text,
                    fontSize: genplus.type.body * 0.72,
                    lineHeight: 1.35,
                    color: genplus.color.muted,
                  }}
                >
                  {s.detail}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Lista de bullets con reveal escalonado y guía a la izquierda. */
export const BulletList: React.FC<{
  items: { label: string; note?: string }[]
  accent?: string
  delay?: number
}> = ({ items, accent, delay = 10 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const color =
    (accent && (genplus.accents as Record<string, string>)[accent]) || genplus.color.green
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: genplus.space(3), marginTop: genplus.space(5) }}>
      {items.map((it, i) => {
        const p = riseSpring(frame, fps, stagger(i, 7, delay))
        return (
          <div
            key={i}
            style={{
              opacity: p,
              transform: `translateX(${(1 - p) * -22}px)`,
              display: 'flex',
              alignItems: 'baseline',
              gap: genplus.space(2.5),
            }}
          >
            <span style={{ color, fontSize: genplus.type.body, lineHeight: 1 }}>▸</span>
            <span
              style={{
                fontFamily: genplus.font.text,
                fontSize: genplus.type.lead * 0.82,
                color: genplus.color.ink,
              }}
            >
              {it.label}
              {it.note ? (
                <span style={{ color: genplus.color.muted, marginLeft: 12, fontFamily: genplus.font.mono, fontSize: '0.7em' }}>
                  · {it.note}
                </span>
              ) : null}
            </span>
          </div>
        )
      })}
    </div>
  )
}
