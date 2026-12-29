'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { layoutDiagram, type DiagramSpec, type Layout, type Orientation, type PlacedNode } from '@/lib/diagram'

interface FlowDiagramProps {
  spec: DiagramSpec
  /** e.g. "FIG. 01 — HOW I WORK" */
  caption: string
  /** Node ids to auto-highlight in turn while the user isn't interacting */
  cycle?: string[]
  /** Text shown in the inspector when nothing is selected */
  idleHint?: string
  /** Animate immediately on mount instead of waiting to scroll into view */
  eager?: boolean
  className?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

export default function FlowDiagram({
  spec,
  caption,
  cycle,
  idleHint = 'Hover or tap a component to inspect it',
  eager = false,
  className = '',
}: FlowDiagramProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion() ?? false
  const started = eager || inView

  const [hovered, setHovered] = useState<string | null>(null)
  const [cycleIndex, setCycleIndex] = useState(-1)
  const [flowing, setFlowing] = useState(false)

  const horizontal = useMemo(() => layoutDiagram(spec, 'horizontal'), [spec])
  const vertical = useMemo(() => layoutDiagram(spec, 'vertical'), [spec])

  const drawTime = 0.5 + spec.edges.length * 0.12 + 0.6

  // Start packets once the edges have drawn in.
  useEffect(() => {
    if (!started || reduce) return
    const t = setTimeout(() => setFlowing(true), drawTime * 1000)
    return () => clearTimeout(t)
  }, [started, reduce, drawTime])

  // Auto-cycle through key nodes while idle.
  useEffect(() => {
    if (!flowing || !cycle?.length || hovered) return
    const t = setInterval(() => setCycleIndex((i) => (i + 1) % cycle.length), 2600)
    return () => clearInterval(t)
  }, [flowing, cycle, hovered])

  const activeId = hovered ?? (cycle && cycleIndex >= 0 ? cycle[cycleIndex] : null)
  const active = spec.nodes.find((n) => n.id === activeId) ?? null

  const shared = { started, reduce, flowing, activeId, setHovered }

  return (
    <figure ref={ref} className={`crop border border-ink/15 bg-bg ${className}`}>
      <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5">
        <figcaption className="label">{caption}</figcaption>
        <span className="label flex items-center gap-2" aria-hidden="true">
          <span className={`h-1.5 w-1.5 rounded-full ${flowing ? 'bg-signal animate-pulse-dot' : 'bg-ink/30'}`} />
          {flowing ? 'Live' : reduce ? 'Static' : 'Init'}
        </span>
      </div>

      <div className="px-2 py-4 sm:px-4">
        <div className="hidden md:block">
          <DiagramSvg layout={horizontal} orientation="horizontal" {...shared} />
        </div>
        <div className="md:hidden">
          <DiagramSvg layout={vertical} orientation="vertical" {...shared} />
        </div>
      </div>

      <div className="min-h-[5.5rem] border-t border-ink/10 px-4 py-3" aria-live="polite">
        {active ? (
          <>
            <p className="label !text-signal-text">
              {active.sub ? `${active.sub} · ` : ''}
              {active.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed muted">{active.note ?? kindNote(active.kind)}</p>
          </>
        ) : (
          <p className="label">{idleHint}</p>
        )}
      </div>
    </figure>
  )
}

function kindNote(kind: PlacedNode['kind']) {
  switch (kind) {
    case 'input':
      return 'Input to the system.'
    case 'output':
      return 'What the system delivers.'
    default:
      return 'Component in the pipeline.'
  }
}

interface SvgProps {
  layout: Layout
  orientation: Orientation
  started: boolean
  reduce: boolean
  flowing: boolean
  activeId: string | null
  setHovered: (id: string | null) => void
}

function DiagramSvg({ layout, orientation, started, reduce, flowing, activeId, setHovered }: SvgProps) {
  const { width, height, nodes, edges, groups } = layout
  const show = started || reduce

  const activeEdges = new Set(
    edges.filter((e) => activeId && (e.from === activeId || e.to === activeId)).map((e) => e.id),
  )

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="mx-auto block h-auto w-full"
      style={{ maxWidth: width * (orientation === 'vertical' ? 1 : 1.25) }}
      role="img"
      aria-label={`Diagram: ${nodes.map((n) => n.label).join(', ')}`}
    >
      {/* Groups (e.g. Docker boundary) */}
      {groups.map((g) => (
        <motion.g
          key={g.label}
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : {}}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.2 }}
        >
          <rect
            x={g.x}
            y={g.y}
            width={g.w}
            height={g.h}
            fill="none"
            stroke="rgb(var(--ink) / 0.35)"
            strokeDasharray="4 4"
            rx={2}
          />
          <text x={g.x + 10} y={g.y + g.h - 9} className="fill-ink/60 font-mono" fontSize={9} letterSpacing="0.14em">
            {g.label}
          </text>
        </motion.g>
      ))}

      {/* Edges */}
      {edges.map((e, i) => {
        const hot = activeEdges.has(e.id)
        const stroke = hot ? 'rgb(var(--signal))' : 'rgb(var(--ink) / 0.4)'
        const delay = reduce ? 0 : 0.5 + i * 0.12
        return (
          <g key={e.id}>
            {e.loop ? (
              <motion.path
                d={e.d}
                fill="none"
                stroke={stroke}
                strokeWidth={1.25}
                strokeDasharray="3 5"
                initial={{ opacity: 0 }}
                animate={show ? { opacity: 1 } : {}}
                transition={{ duration: reduce ? 0 : 0.6, delay }}
                style={{ transition: 'stroke 0.3s' }}
              />
            ) : (
              <motion.path
                d={e.d}
                fill="none"
                stroke={stroke}
                strokeWidth={1.25}
                initial={reduce ? false : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : {}}
                transition={{ duration: reduce ? 0 : 0.6, delay, ease: EASE }}
                style={{ transition: 'stroke 0.3s' }}
              />
            )}
            {e.label && e.labelX !== undefined && e.labelY !== undefined && (
              <motion.text
                x={e.labelX}
                y={e.labelY}
                textAnchor="middle"
                className="fill-ink/55 font-mono"
                fontSize={9}
                letterSpacing="0.14em"
                initial={{ opacity: 0 }}
                animate={show ? { opacity: 1 } : {}}
                transition={{ duration: reduce ? 0 : 0.5, delay: delay + 0.3 }}
                transform={orientation === 'vertical' ? `rotate(90 ${e.labelX} ${e.labelY})` : undefined}
              >
                {e.label}
              </motion.text>
            )}
            {flowing && <Packets d={e.d} length={e.length} index={i} both={e.both} loop={e.loop} />}
          </g>
        )
      })}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <Node
          key={n.id}
          node={n}
          index={i}
          show={show}
          reduce={reduce}
          active={n.id === activeId}
          dimmed={!!activeId && n.id !== activeId}
          onEnter={() => setHovered(n.id)}
          onLeave={() => setHovered(null)}
        />
      ))}
    </svg>
  )
}

function Packets({ d, length, index, both, loop }: { d: string; length: number; index: number; both?: boolean; loop?: boolean }) {
  const dur = Math.max(1.4, length / (loop ? 70 : 95))
  const begin = `${(index * 0.37) % dur}s`
  const opacity = (
    <animate
      attributeName="opacity"
      values="0;1;1;0"
      keyTimes="0;0.12;0.88;1"
      dur={`${dur}s`}
      begin={begin}
      repeatCount="indefinite"
    />
  )
  return (
    <>
      <circle r={loop ? 2.5 : 3.5} fill="rgb(var(--signal))" opacity={0}>
        <animateMotion path={d} dur={`${dur}s`} begin={begin} repeatCount="indefinite" />
        {opacity}
      </circle>
      {both && (
        <circle r={3.5} fill="rgb(var(--signal))" opacity={0}>
          <animateMotion
            path={d}
            dur={`${dur}s`}
            begin={`${(index * 0.37 + dur / 2) % dur}s`}
            repeatCount="indefinite"
            keyPoints="1;0"
            keyTimes="0;1"
            calcMode="linear"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.12;0.88;1"
            dur={`${dur}s`}
            begin={`${(index * 0.37 + dur / 2) % dur}s`}
            repeatCount="indefinite"
          />
        </circle>
      )}
    </>
  )
}

interface NodeProps {
  node: PlacedNode
  index: number
  show: boolean
  reduce: boolean
  active: boolean
  dimmed: boolean
  onEnter: () => void
  onLeave: () => void
}

function Node({ node, index, show, reduce, active, dimmed, onEnter, onLeave }: NodeProps) {
  const { x, y, w, h, kind = 'step' } = node
  const isOutput = kind === 'output'
  const isInput = kind === 'input'
  const isSatellite = kind === 'satellite'

  const fill = isOutput ? 'rgb(var(--signal))' : active ? 'rgb(var(--signal) / 0.1)' : 'rgb(var(--bg))'
  const stroke = active || isOutput ? 'rgb(var(--signal))' : isSatellite ? 'rgb(var(--ink) / 0.3)' : 'rgb(var(--ink) / 0.55)'
  const labelFill = isOutput ? '#17191E' : 'rgb(var(--ink))'
  const subFill = isOutput ? 'rgba(23,25,30,0.7)' : active ? 'rgb(var(--signal-text))' : 'rgb(var(--ink) / 0.55)'

  return (
    <motion.g
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={show ? { opacity: dimmed ? 0.55 : 1, y: 0 } : {}}
      transition={{ duration: reduce ? 0 : 0.45, delay: show && !reduce ? Math.min(index * 0.06, 0.5) : 0, ease: EASE }}
      tabIndex={0}
      role="button"
      aria-label={`${node.label}${node.note ? ': ' + node.note : ''}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={onEnter}
      className="cursor-pointer outline-none"
      style={{ transition: 'opacity 0.3s' }}
    >
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={2}
        fill={fill}
        stroke={stroke}
        strokeWidth={active ? 1.5 : 1}
        strokeDasharray={isInput ? '4 3' : undefined}
        style={{ transition: 'fill 0.3s, stroke 0.3s' }}
      />
      {/* Port ticks on the corners — technical-drawing detail */}
      {!isOutput && (
        <>
          <rect x={x - w / 2 - 1.5} y={y - h / 2 - 1.5} width={3} height={3} fill={stroke} />
          <rect x={x + w / 2 - 1.5} y={y + h / 2 - 1.5} width={3} height={3} fill={stroke} />
        </>
      )}
      {node.sub && (
        <text
          x={x}
          y={y - 6}
          textAnchor="middle"
          className="font-mono"
          fontSize={8.5}
          letterSpacing="0.14em"
          fill={subFill}
        >
          {node.sub}
        </text>
      )}
      <text
        x={x}
        y={node.sub ? y + 11 : y + 4.5}
        textAnchor="middle"
        className="font-sans"
        fontSize={13}
        fontWeight={600}
        fill={labelFill}
      >
        {node.label}
      </text>
    </motion.g>
  )
}
