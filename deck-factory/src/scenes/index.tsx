import React from 'react'
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { genplus } from '../theme/genplus'
import type { Slide } from '../deck/schema'
import { Stage } from '../components/Stage'
import { KineticTitle, Lead } from '../components/Kinetic'
import { MetricWall } from '../components/MetricCounter'
import { NodeGraph } from '../components/NodeGraph'
import { FlowRail, BulletList } from '../components/FlowRail'
import { rampIn, riseSpring, riseY } from '../components/anim'

// --- COVER -----------------------------------------------------------------
const Cover: React.FC<{ s: Slide }> = ({ s }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = riseSpring(frame, fps, 8)
  return (
    <Stage accent={s.accent} eyebrow={s.eyebrow}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: genplus.space(3) }}>
        <KineticTitle text={s.title ?? ''} size={genplus.type.h1} accent={s.accent} delay={8} />
        {s.subtitle ? (
          <div
            style={{
              opacity: p,
              transform: `translateY(${riseY(p, 20)}px)`,
              fontFamily: genplus.font.text,
              fontSize: genplus.type.lead,
              color: genplus.color.inkSoft,
            }}
          >
            {s.subtitle}
          </div>
        ) : null}
      </div>
    </Stage>
  )
}

// --- STATEMENT / PARADIGM / IMPACT (misma plantilla, una idea grande) ------
const Statement: React.FC<{ s: Slide }> = ({ s }) => (
  <Stage accent={s.accent} eyebrow={s.eyebrow} source={s.source}>
    <KineticTitle text={s.title ?? ''} size={genplus.type.h2} accent={s.accent} maxWidth={1500} />
    {s.body ? <Lead>{s.body}</Lead> : null}
  </Stage>
)

// --- METRIC WALL -----------------------------------------------------------
const MetricWallScene: React.FC<{ s: Slide }> = ({ s }) => (
  <Stage accent={s.accent} eyebrow={s.eyebrow} source={s.source}>
    <KineticTitle text={s.title ?? ''} size={genplus.type.h3} accent={s.accent} />
    {s.metrics ? <MetricWall metrics={s.metrics} /> : null}
  </Stage>
)

// --- NODE GRAPH ------------------------------------------------------------
const NodeGraphScene: React.FC<{ s: Slide }> = ({ s }) => (
  <Stage accent={s.accent} eyebrow={s.eyebrow} source={s.source}>
    <KineticTitle text={s.title ?? ''} size={genplus.type.h3} accent={s.accent} />
    {s.graph ? <NodeGraph nodes={s.graph.nodes} edges={s.graph.edges} /> : null}
  </Stage>
)

// --- FLOW ------------------------------------------------------------------
const FlowScene: React.FC<{ s: Slide }> = ({ s }) => (
  <Stage accent={s.accent} eyebrow={s.eyebrow} source={s.source}>
    <KineticTitle text={s.title ?? ''} size={genplus.type.h3} accent={s.accent} />
    {s.flow ? <FlowRail steps={s.flow} accent={s.accent} /> : null}
  </Stage>
)

// --- COMPARISON ------------------------------------------------------------
const ComparisonScene: React.FC<{ s: Slide }> = ({ s }) => {
  const c = s.comparison
  return (
    <Stage accent={s.accent} eyebrow={s.eyebrow} source={s.source}>
      <KineticTitle text={s.title ?? ''} size={genplus.type.h3 * 0.92} accent={s.accent} maxWidth={1600} />
      {c ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: genplus.space(8), marginTop: genplus.space(6) }}>
          <Column title={c.leftTitle} items={c.left} tone="muted" delay={12} />
          <Column title={c.rightTitle} items={c.right} tone="accent" accent={s.accent} delay={24} />
        </div>
      ) : null}
    </Stage>
  )
}

const Column: React.FC<{
  title: string
  items: string[]
  tone: 'muted' | 'accent'
  accent?: string
  delay: number
}> = ({ title, items, tone, accent, delay }) => {
  const frame = useCurrentFrame()
  const color =
    tone === 'accent'
      ? (accent && (genplus.accents as Record<string, string>)[accent]) || genplus.color.green
      : genplus.color.muted
  return (
    <div
      style={{
        borderTop: `3px solid ${color}`,
        paddingTop: genplus.space(3),
        opacity: rampIn(frame, { delay, duration: 18 }),
      }}
    >
      <div
        style={{
          fontFamily: genplus.font.mono,
          fontSize: genplus.type.kicker,
          letterSpacing: '0.06em',
          color,
          marginBottom: genplus.space(3),
        }}
      >
        {title}
      </div>
      <BulletList items={items.map((label) => ({ label }))} accent={tone === 'accent' ? accent : undefined} delay={delay + 4} />
    </div>
  )
}

// --- QUOTE -----------------------------------------------------------------
const QuoteScene: React.FC<{ s: Slide }> = ({ s }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = riseSpring(frame, fps, 6)
  const color =
    (s.accent && (genplus.accents as Record<string, string>)[s.accent]) || genplus.color.green
  return (
    <Stage accent={s.accent}>
      <div style={{ maxWidth: 1500, opacity: p, transform: `translateY(${riseY(p, 26)}px)` }}>
        <span style={{ color, fontFamily: genplus.font.display, fontSize: 180, lineHeight: 0.4 }}>“</span>
        <p
          style={{
            margin: `${genplus.space(2)}px 0 0`,
            fontFamily: genplus.font.display,
            fontWeight: genplus.weight.medium,
            fontSize: genplus.type.h3,
            lineHeight: 1.18,
            color: genplus.color.ink,
          }}
        >
          {s.quote?.text}
        </p>
        <div
          style={{
            marginTop: genplus.space(4),
            fontFamily: genplus.font.mono,
            fontSize: genplus.type.kicker,
            letterSpacing: '0.1em',
            color,
          }}
        >
          — {s.quote?.source}
        </div>
      </div>
    </Stage>
  )
}

// --- DEMO FRAME ------------------------------------------------------------
const DemoFrame: React.FC<{ s: Slide }> = ({ s }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = riseSpring(frame, fps, 10)
  const color =
    (s.accent && (genplus.accents as Record<string, string>)[s.accent]) || genplus.color.blue
  return (
    <Stage accent={s.accent} eyebrow={s.eyebrow}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: genplus.space(8), alignItems: 'center' }}>
        <div>
          <KineticTitle text={s.title ?? ''} size={genplus.type.h3 * 0.9} accent={s.accent} maxWidth={640} />
          {s.body ? <Lead maxWidth={620}>{s.body}</Lead> : null}
        </div>
        <div
          style={{
            opacity: p,
            transform: `translateY(${riseY(p, 30)}px)`,
            borderRadius: genplus.radius.lg,
            border: `2px solid ${color}`,
            background: genplus.color.surface,
            boxShadow: `0 40px 120px -40px ${color}66`,
            aspectRatio: '16 / 10',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {s.media?.type === 'image' ? (
            <SafeImg src={s.media.src} />
          ) : (
            <div style={{ fontFamily: genplus.font.mono, color: genplus.color.muted, fontSize: genplus.type.body }}>
              {s.media?.caption ?? 'DEMO'}
            </div>
          )}
        </div>
      </div>
    </Stage>
  )
}

/** Img que degrada a placeholder si el asset no existe (evita crash en render). */
const SafeImg: React.FC<{ src: string }> = ({ src }) => {
  const [failed, setFailed] = React.useState(false)
  if (failed) {
    return (
      <div style={{ fontFamily: genplus.font.mono, color: genplus.color.muted, fontSize: genplus.type.kicker, padding: 40, textAlign: 'center' }}>
        [ asset: {src} ]
        <div style={{ fontSize: '0.6em', marginTop: 12 }}>colócalo en public/assets/</div>
      </div>
    )
  }
  return (
    <Img
      src={staticFile(`assets/${src}`)}
      onError={() => setFailed(true)}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  )
}

// --- DECISION / CTA --------------------------------------------------------
const Decision: React.FC<{ s: Slide }> = ({ s }) => (
  <Stage accent={s.accent} eyebrow={s.eyebrow}>
    <KineticTitle text={s.title ?? ''} size={genplus.type.h2 * 0.92} accent={s.accent} maxWidth={1500} />
    {s.bullets ? <BulletList items={s.bullets} accent={s.accent} delay={16} /> : null}
    {s.subtitle ? (
      <div
        style={{
          marginTop: genplus.space(6),
          fontFamily: genplus.font.mono,
          fontSize: genplus.type.lead,
          letterSpacing: '0.04em',
          color:
            (s.accent && (genplus.accents as Record<string, string>)[s.accent]) || genplus.color.green,
        }}
      >
        {s.subtitle}
      </div>
    ) : null}
  </Stage>
)

// --- ROUTER ----------------------------------------------------------------
export const SceneRouter: React.FC<{ slide: Slide }> = ({ slide }) => {
  switch (slide.scene) {
    case 'cover':
      return <Cover s={slide} />
    case 'statement':
    case 'impact':
      return <Statement s={slide} />
    case 'evidence':
    case 'metricWall':
      return <MetricWallScene s={slide} />
    case 'nodeGraph':
      return <NodeGraphScene s={slide} />
    case 'flow':
      return <FlowScene s={slide} />
    case 'comparison':
      return <ComparisonScene s={slide} />
    case 'quote':
      return <QuoteScene s={slide} />
    case 'demoFrame':
      return <DemoFrame s={slide} />
    case 'decision':
      return <Decision s={slide} />
    default:
      return (
        <AbsoluteFill style={{ backgroundColor: genplus.color.bg, color: genplus.color.risk, alignItems: 'center', justifyContent: 'center', fontFamily: genplus.font.mono }}>
          Escena desconocida: {slide.scene}
        </AbsoluteFill>
      )
  }
}
