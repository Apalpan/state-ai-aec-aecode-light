import React from 'react'
import { Composition } from 'remotion'
import { Deck } from './Deck'
import deckData from './deck/deck.json'
import type { Deck as DeckType } from './deck/schema'
import { timeline } from './deck/schema'
import { genplus } from './theme/genplus'
import { loadGenPlusFonts } from './fonts'

loadGenPlusFonts()

const deck = deckData as DeckType
const { totalFrames, fps } = timeline(deck)

/**
 * RemotionRoot — registra la composición del deck.
 * La duración total se deriva del deck.json (suma de las escenas), así el
 * contenido controla el tiempo y el motor solo lo obedece.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Deck"
      component={Deck as React.FC<Record<string, unknown>>}
      durationInFrames={totalFrames}
      fps={fps}
      width={deck.meta.width ?? genplus.canvas.width}
      height={deck.meta.height ?? genplus.canvas.height}
      defaultProps={{ deck }}
    />
  )
}
