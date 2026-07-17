import React from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'
import { genplus } from '../theme/genplus'
import type { Metric } from '../deck/schema'
import { rampIn, riseSpring, riseY } from './anim'

/** Un contador animado con count-up + reveal. */
export const MetricCounter: React.FC<{ metric: Metric; delay?: number }> = ({
  metric,
  delay = 0,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const reveal = riseSpring(frame, fps, delay)
  const count = rampIn(frame, { delay: delay + 4, duration: 40 })
  const color =
    (metric.accent && (genplus.accents as Record<string, string>)[metric.accent]) ||
    genplus.color.green
  const shown = (metric.value * count).toFixed(metric.decimals ?? 0)

  return (
    <div
      style={{
        opacity: reveal,
        transform: `translateY(${riseY(reveal, 30)}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: genplus.space(2),
      }}
    >
      <div
        style={{
          fontFamily: genplus.font.display,
          fontWeight: genplus.weight.bold,
          fontSize: genplus.type.display,
          lineHeight: 0.9,
          letterSpacing: '-0.03em',
          color,
          textShadow: `0 0 60px ${color}55`,
          display: 'flex',
          alignItems: 'baseline',
        }}
      >
        {metric.prefix ? (
          <span style={{ fontSize: '0.5em', marginRight: '0.05em' }}>{metric.prefix}</span>
        ) : null}
        {shown}
        {metric.suffix ? (
          <span style={{ fontSize: '0.5em', marginLeft: '0.04em' }}>{metric.suffix}</span>
        ) : null}
      </div>
      <div
        style={{
          fontFamily: genplus.font.text,
          fontSize: genplus.type.body,
          lineHeight: 1.3,
          color: genplus.color.inkSoft,
          maxWidth: 460,
        }}
      >
        {metric.label}
      </div>
    </div>
  )
}

export const MetricWall: React.FC<{ metrics: Metric[] }> = ({ metrics }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${Math.min(metrics.length, 3)}, 1fr)`,
      gap: genplus.space(8),
      marginTop: genplus.space(6),
    }}
  >
    {metrics.map((m, i) => (
      <MetricCounter key={i} metric={m} delay={10 + i * 8} />
    ))}
  </div>
)
