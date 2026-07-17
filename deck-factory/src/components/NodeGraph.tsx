import React from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'
import { genplus } from '../theme/genplus'
import type { GraphEdge, GraphNode } from '../deck/schema'
import { rampIn, riseSpring, stagger } from './anim'

/**
 * NodeGraph — el diagrama firma de GEN+: agentes/datos/modelos como nodos,
 * con flujo animado a lo largo de las aristas (paquetes de datos que viajan).
 * Se dibuja sobre un lienzo de 1520×720 dentro del Stage.
 */
const W = 1520
const H = 720

const kindColor = (kind?: string): string => {
  switch (kind) {
    case 'bim':
      return genplus.color.blue
    case 'agent':
      return genplus.color.green
    case 'model':
      return genplus.color.indigo
    case 'data':
      return genplus.color.teal
    case 'output':
      return genplus.color.green
    default:
      return genplus.color.inkSoft
  }
}

export const NodeGraph: React.FC<{ nodes: GraphNode[]; edges: GraphEdge[] }> = ({
  nodes,
  edges,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const pos = (n: GraphNode) => ({ x: n.x * W, y: n.y * H })
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: '100%', height: 'auto', overflow: 'visible', marginTop: genplus.space(4) }}
    >
      <defs>
        <marker id="gp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={genplus.color.borderStrong} />
        </marker>
      </defs>

      {/* Aristas */}
      {edges.map((e, i) => {
        const a = byId[e.from]
        const b = byId[e.to]
        if (!a || !b) return null
        const pa = pos(a)
        const pb = pos(b)
        const draw = rampIn(frame, { delay: stagger(i, 5, 18), duration: 24 })
        // paquete de datos que viaja
        const t = e.animated ? ((frame * 0.012 + i * 0.13) % 1) : -1
        const px = pa.x + (pb.x - pa.x) * t
        const py = pa.y + (pb.y - pa.y) * t
        return (
          <g key={i}>
            <line
              x1={pa.x}
              y1={pa.y}
              x2={pa.x + (pb.x - pa.x) * draw}
              y2={pa.y + (pb.y - pa.y) * draw}
              stroke={genplus.color.borderStrong}
              strokeWidth={2}
              strokeDasharray="2 8"
              strokeLinecap="round"
              markerEnd={draw > 0.98 ? 'url(#gp-arrow)' : undefined}
            />
            {t >= 0 && draw > 0.9 ? (
              <circle cx={px} cy={py} r={6} fill={genplus.color.green}>
              </circle>
            ) : null}
            {e.label && draw > 0.95 ? (
              <text
                x={(pa.x + pb.x) / 2}
                y={(pa.y + pb.y) / 2 - 12}
                fill={genplus.color.muted}
                fontFamily={genplus.font.mono}
                fontSize={18}
                textAnchor="middle"
                opacity={0.8}
              >
                {e.label}
              </text>
            ) : null}
            {/* halo tenue del paquete */}
            {t >= 0 && draw > 0.9 ? (
              <circle cx={px} cy={py} r={16} fill={genplus.color.green} opacity={0.18} />
            ) : null}
          </g>
        )
      })}

      {/* Nodos */}
      {nodes.map((n, i) => {
        const p = pos(n)
        const reveal = riseSpring(frame, fps, stagger(i, 6, 6))
        const color =
          (n.accent && (genplus.accents as Record<string, string>)[n.accent]) || kindColor(n.kind)
        const rw = 210
        const rh = 96
        return (
          <g key={n.id} transform={`translate(${p.x}, ${p.y})`} opacity={reveal}>
            <rect
              x={-rw / 2}
              y={-rh / 2}
              width={rw}
              height={rh}
              rx={18}
              fill={genplus.color.surface}
              stroke={color}
              strokeWidth={2}
              style={{ filter: `drop-shadow(0 0 22px ${color}44)` }}
            />
            <circle cx={-rw / 2 + 24} cy={0} r={7} fill={color} />
            <text
              x={-rw / 2 + 44}
              y={7}
              fill={genplus.color.ink}
              fontFamily={genplus.font.display}
              fontWeight={genplus.weight.semibold}
              fontSize={24}
            >
              {n.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
