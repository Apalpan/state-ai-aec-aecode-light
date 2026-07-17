import React from 'react'
import { AbsoluteFill, Sequence } from 'remotion'
import type { Deck as DeckType } from './deck/schema'
import { timeline } from './deck/schema'
import { SceneRouter } from './scenes'
import { genplus } from './theme/genplus'

const ACT_LABEL: Record<string, string> = {
  pain: 'Dolor',
  evidence: 'Evidencia',
  tension: 'Tensión',
  paradigm: 'Paradigma',
  system: 'Sistema GEN+',
  demo: 'Demo',
  impact: 'Impacto',
  decision: 'Decisión',
}

/**
 * Deck — compone el deck.json completo como una secuencia de escenas.
 * Cada slide es un <Sequence>; encima va un overlay persistente con el
 * indicador de acto narrativo + barra de progreso (la firma "sistema").
 */
export const Deck: React.FC<{ deck: DeckType }> = ({ deck }) => {
  const { entries, totalFrames } = timeline(deck)
  return (
    <AbsoluteFill style={{ backgroundColor: genplus.color.bg }}>
      {entries.map((e) => (
        <Sequence key={e.slide.id} from={e.from} durationInFrames={e.durationInFrames} name={`${e.index + 1} · ${e.slide.id}`}>
          <SceneRouter slide={e.slide} />
        </Sequence>
      ))}
      <ProgressOverlay deck={deck} totalFrames={totalFrames} />
    </AbsoluteFill>
  )
}

const ProgressOverlay: React.FC<{ deck: DeckType; totalFrames: number }> = ({ deck }) => {
  const { entries } = timeline(deck)
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {entries.map((e) => (
        <Sequence key={e.slide.id} from={e.from} durationInFrames={e.durationInFrames}>
          <ActBadge act={e.slide.act} index={e.index} total={entries.length} accent={e.slide.accent} />
        </Sequence>
      ))}
    </AbsoluteFill>
  )
}

const ActBadge: React.FC<{ act: string; index: number; total: number; accent?: string }> = ({
  act,
  index,
  total,
  accent,
}) => {
  const color =
    (accent && (genplus.accents as Record<string, string>)[accent]) || genplus.color.green
  return (
    <div
      style={{
        position: 'absolute',
        left: genplus.space(14),
        bottom: genplus.space(7),
        display: 'flex',
        alignItems: 'center',
        gap: genplus.space(2),
        fontFamily: genplus.font.mono,
        fontSize: 22,
        color: genplus.color.muted,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
      }}
    >
      <span style={{ color, fontWeight: genplus.weight.bold }}>{ACT_LABEL[act] ?? act}</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
      {/* barra de progreso del deck */}
      <span style={{ position: 'absolute', right: genplus.space(0), bottom: -genplus.space(3), width: 1520, height: 3, background: genplus.color.border, borderRadius: 3, left: 0 }}>
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: 3,
            width: `${((index + 1) / total) * 100}%`,
            background: color,
            borderRadius: 3,
            boxShadow: `0 0 12px ${color}`,
          }}
        />
      </span>
    </div>
  )
}
