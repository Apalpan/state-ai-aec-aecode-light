import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Player, PlayerRef, CallbackListener } from '@remotion/player'
import { Deck } from '../Deck'
import deckData from '../deck/deck.json'
import type { Deck as DeckType } from '../deck/schema'
import { timeline } from '../deck/schema'
import { genplus } from '../theme/genplus'
import { loadGenPlusFonts } from '../fonts'

loadGenPlusFonts()

const deck = deckData as DeckType

/**
 * Presenter — reproductor HTML interactivo del deck.
 * · Navegación por teclado: ← → · Espacio · Home/End · P (notas) · F (fullscreen)
 * · Vista de presentador: nota + próxima escena.
 * · Los cortes de slide son "snaps" a los frames de inicio de cada Sequence.
 */
export const Presenter: React.FC = () => {
  const ref = useRef<PlayerRef>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const { entries, totalFrames, fps } = useMemo(() => timeline(deck), [])
  const [index, setIndex] = useState(0)
  const [notes, setNotes] = useState(false)

  const goto = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(entries.length - 1, i))
      setIndex(clamped)
      ref.current?.seekTo(entries[clamped].from)
      ref.current?.pause()
    },
    [entries]
  )

  // Sincroniza el índice con el frame actual mientras reproduce.
  useEffect(() => {
    const player = ref.current
    if (!player) return
    const onFrame: CallbackListener<'frameupdate'> = (e) => {
      const f = e.detail.frame
      const cur = entries.findIndex((en) => f >= en.from && f < en.from + en.durationInFrames)
      if (cur >= 0) setIndex(cur)
    }
    player.addEventListener('frameupdate', onFrame)
    return () => player.removeEventListener('frameupdate', onFrame)
  }, [entries])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          goto(index + 1)
          break
        case 'ArrowLeft':
          e.preventDefault()
          goto(index - 1)
          break
        case 'Home':
          goto(0)
          break
        case 'End':
          goto(entries.length - 1)
          break
        case 'p':
        case 'P':
          setNotes((n) => !n)
          break
        case 'f':
        case 'F':
          if (!document.fullscreenElement) wrap.current?.requestFullscreen()
          else document.exitFullscreen()
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, goto, entries.length])

  const cur = entries[index]?.slide
  const next = entries[index + 1]?.slide

  return (
    <div style={{ minHeight: '100vh', background: genplus.color.bgDeep, color: genplus.color.ink, fontFamily: genplus.font.text }}>
      <div ref={wrap} style={{ position: 'relative', width: '100%', maxWidth: 1600, margin: '0 auto', padding: 24 }}>
        <Player
          ref={ref}
          component={Deck as React.FC<Record<string, unknown>>}
          inputProps={{ deck }}
          durationInFrames={totalFrames}
          fps={fps}
          compositionWidth={deck.meta.width ?? genplus.canvas.width}
          compositionHeight={deck.meta.height ?? genplus.canvas.height}
          style={{ width: '100%', borderRadius: 16, overflow: 'hidden', boxShadow: '0 40px 120px -40px rgba(0,0,0,0.8)' }}
          controls
          spaceKeyToPlayOrPause={false}
        />

        {/* Regleta de navegación por slides */}
        <div style={{ display: 'flex', gap: 6, marginTop: 16, flexWrap: 'wrap' }}>
          {entries.map((e, i) => (
            <button
              key={e.slide.id}
              onClick={() => goto(i)}
              title={`${i + 1} · ${e.slide.id}`}
              style={{
                flex: 1,
                minWidth: 8,
                height: 8,
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
                background: i === index ? genplus.color.green : genplus.color.border,
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: genplus.font.mono, fontSize: 13, color: genplus.color.muted, letterSpacing: '0.08em' }}>
          <span>
            {String(index + 1).padStart(2, '0')} / {entries.length} · {cur?.act?.toUpperCase()}
          </span>
          <span>← → espacio · P notas · F fullscreen</span>
        </div>

        {notes ? (
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <NoteCard label="Nota del presentador" body={cur?.notes ?? '—'} accent={genplus.color.green} />
            <NoteCard label={`Siguiente · ${next?.act ?? 'fin'}`} body={next?.title ?? 'Fin del deck'} accent={genplus.color.blue} />
          </div>
        ) : null}
      </div>
    </div>
  )
}

const NoteCard: React.FC<{ label: string; body: string; accent: string }> = ({ label, body, accent }) => (
  <div style={{ background: genplus.color.surface, border: `1px solid ${genplus.color.border}`, borderLeft: `3px solid ${accent}`, borderRadius: 12, padding: 18 }}>
    <div style={{ fontFamily: genplus.font.mono, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>{label}</div>
    <div style={{ fontSize: 18, lineHeight: 1.5, color: genplus.color.inkSoft }}>{body}</div>
  </div>
)
