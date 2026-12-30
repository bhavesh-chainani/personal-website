/**
 * Grid-based diagram specs + layout engine.
 *
 * Nodes are placed on a grid: `c` is the flow (main) axis, `r` the cross axis.
 * Horizontal layout maps c → x, r → y. Vertical (mobile) transposes: c → y, r → x.
 * One spec therefore renders well on both desktop and phone.
 */

export type NodeKind = 'step' | 'satellite' | 'input' | 'output'

export interface DiagramNode {
  id: string
  label: string
  sub?: string
  note?: string
  c: number
  r: number
  kind?: NodeKind
}

export interface DiagramEdge {
  from: string
  to: string
  /** Packets travel both directions */
  both?: boolean
  /** Feedback loop routed around the outside of the diagram */
  loop?: boolean
  label?: string
}

export interface DiagramGroup {
  label: string
  ids: string[]
}

export interface DiagramSpec {
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  groups?: DiagramGroup[]
}

export type Orientation = 'horizontal' | 'vertical'

export interface PlacedNode extends DiagramNode {
  x: number
  y: number
  w: number
  h: number
}

export interface PlacedEdge extends DiagramEdge {
  id: string
  d: string
  length: number
  labelX?: number
  labelY?: number
}

export interface PlacedGroup extends DiagramGroup {
  x: number
  y: number
  w: number
  h: number
}

export interface Layout {
  width: number
  height: number
  nodes: PlacedNode[]
  edges: PlacedEdge[]
  groups: PlacedGroup[]
}

const METRICS = {
  horizontal: { mainStep: 156, crossStep: 92, w: 128, h: 50 },
  vertical: { mainStep: 86, crossStep: 122, w: 114, h: 50 },
} as const

const PAD_BY = { horizontal: 28, vertical: 16 } as const
const GROUP_PAD = 16
const LOOP_GAP = 30
const RADIUS = 10

type Pt = { x: number; y: number }

/** Orthogonal path with rounded elbows. `firstAxis` is the direction of the first segment. */
function elbow(s: Pt, e: Pt, firstAxis: 'x' | 'y'): { d: string; length: number } {
  const length = Math.abs(e.x - s.x) + Math.abs(e.y - s.y)
  if (s.x === e.x || s.y === e.y) {
    return { d: `M${s.x} ${s.y} L${e.x} ${e.y}`, length }
  }
  const dx = Math.sign(e.x - s.x)
  const dy = Math.sign(e.y - s.y)
  if (firstAxis === 'x') {
    const mx = (s.x + e.x) / 2
    const r = Math.min(RADIUS, Math.abs(e.y - s.y) / 2, Math.abs(mx - s.x))
    return {
      d: `M${s.x} ${s.y} L${mx - r * dx} ${s.y} Q${mx} ${s.y} ${mx} ${s.y + r * dy} L${mx} ${e.y - r * dy} Q${mx} ${e.y} ${mx + r * dx} ${e.y} L${e.x} ${e.y}`,
      length,
    }
  }
  const my = (s.y + e.y) / 2
  const r = Math.min(RADIUS, Math.abs(e.x - s.x) / 2, Math.abs(my - s.y))
  return {
    d: `M${s.x} ${s.y} L${s.x} ${my - r * dy} Q${s.x} ${my} ${s.x + r * dx} ${my} L${e.x - r * dx} ${my} Q${e.x} ${my} ${e.x} ${my + r * dy} L${e.x} ${e.y}`,
    length,
  }
}

export function layoutDiagram(spec: DiagramSpec, orientation: Orientation): Layout {
  const m = METRICS[orientation]
  const PAD = PAD_BY[orientation]
  const horizontal = orientation === 'horizontal'
  const hasLoop = spec.edges.some((e) => e.loop)

  const cs = spec.nodes.map((n) => n.c)
  const rs = spec.nodes.map((n) => n.r)
  const minC = Math.min(...cs)
  const maxC = Math.max(...cs)
  const minR = Math.min(...rs)
  const maxR = Math.max(...rs)
  const hasGroups = (spec.groups?.length ?? 0) > 0
  const extra = hasGroups ? GROUP_PAD + 14 : 0

  const mainSize = (maxC - minC) * m.mainStep + (horizontal ? m.w : m.h)
  const crossSize = (maxR - minR) * m.crossStep + (horizontal ? m.h : m.w)
  const loopSpace = hasLoop ? LOOP_GAP + 8 : 0

  const width = (horizontal ? mainSize : crossSize + loopSpace) + PAD * 2 + extra * 2
  const height = (horizontal ? crossSize + loopSpace : mainSize) + PAD * 2 + extra * 2

  const nodes: PlacedNode[] = spec.nodes.map((n) => {
    const main = (n.c - minC) * m.mainStep
    const cross = (n.r - minR) * m.crossStep
    const x = PAD + extra + (horizontal ? main + m.w / 2 : cross + m.w / 2)
    const y = PAD + extra + (horizontal ? cross + m.h / 2 : main + m.h / 2)
    return { ...n, x, y, w: m.w, h: m.h }
  })

  const byId = new Map(nodes.map((n) => [n.id, n]))

  const edges: PlacedEdge[] = spec.edges.map((edge, i) => {
    const a = byId.get(edge.from)!
    const b = byId.get(edge.to)!
    const id = `e${i}-${edge.from}-${edge.to}`

    if (edge.loop) {
      // Route around the far cross side (below in horizontal, right in vertical).
      if (horizontal) {
        const yOut = Math.max(...nodes.map((n) => n.y + n.h / 2)) + LOOP_GAP
        const s = { x: a.x, y: a.y + a.h / 2 }
        const e = { x: b.x, y: b.y + b.h / 2 }
        const r = RADIUS
        const dx = Math.sign(e.x - s.x)
        const d = `M${s.x} ${s.y} L${s.x} ${yOut - r} Q${s.x} ${yOut} ${s.x + r * dx} ${yOut} L${e.x - r * dx} ${yOut} Q${e.x} ${yOut} ${e.x} ${yOut - r} L${e.x} ${e.y}`
        const length = Math.abs(yOut - s.y) * 2 + Math.abs(e.x - s.x)
        return { ...edge, id, d, length, labelX: (s.x + e.x) / 2, labelY: yOut - 7 }
      }
      const xOut = Math.max(...nodes.map((n) => n.x + n.w / 2)) + LOOP_GAP
      const s = { x: a.x + a.w / 2, y: a.y }
      const e = { x: b.x + b.w / 2, y: b.y }
      const r = RADIUS
      const dy = Math.sign(e.y - s.y)
      const d = `M${s.x} ${s.y} L${xOut - r} ${s.y} Q${xOut} ${s.y} ${xOut} ${s.y + r * dy} L${xOut} ${e.y - r * dy} Q${xOut} ${e.y} ${xOut - r} ${e.y} L${e.x} ${e.y}`
      const length = Math.abs(xOut - s.x) * 2 + Math.abs(e.y - s.y)
      return { ...edge, id, d, length, labelX: xOut + 6, labelY: (s.y + e.y) / 2 }
    }

    // Connect along the main axis when columns differ, otherwise along the cross axis.
    const alongMain = a.c !== b.c
    const axis: 'x' | 'y' = alongMain === horizontal ? 'x' : 'y'

    let s: Pt
    let e: Pt
    if (axis === 'x') {
      const dir = Math.sign(b.x - a.x) || 1
      s = { x: a.x + (a.w / 2) * dir, y: a.y }
      e = { x: b.x - (b.w / 2) * dir, y: b.y }
    } else {
      const dir = Math.sign(b.y - a.y) || 1
      s = { x: a.x, y: a.y + (a.h / 2) * dir }
      e = { x: b.x, y: b.y - (b.h / 2) * dir }
    }
    const { d, length } = elbow(s, e, axis)
    return { ...edge, id, d, length }
  })

  const groups: PlacedGroup[] = (spec.groups ?? []).map((g) => {
    const members = g.ids.map((id) => byId.get(id)!).filter(Boolean)
    const x0 = Math.min(...members.map((n) => n.x - n.w / 2)) - GROUP_PAD
    const y0 = Math.min(...members.map((n) => n.y - n.h / 2)) - GROUP_PAD
    const x1 = Math.max(...members.map((n) => n.x + n.w / 2)) + GROUP_PAD
    // Extra room at the bottom for the group label (keeps it clear of incoming edges).
    const y1 = Math.max(...members.map((n) => n.y + n.h / 2)) + GROUP_PAD + 14
    return { ...g, x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
  })

  return { width, height, nodes, edges, groups }
}
