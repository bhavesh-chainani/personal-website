// Adapted from bhavesh-chainani/watch-assembler @ 8c192fa, lib/design.ts
import { reliefs } from './surface'
export const parts = ['Case', 'Dial', 'Hands', 'Bezel', 'Strap', 'Movement'] as const
export type Part = (typeof parts)[number]
export const markerInlays: Record<string, string> = {
  Pink: '#ff86be',
  Red: '#fa3a43',
  Orange: '#ff8729',
  Yellow: '#ffe04c',
  Green: '#4ec891',
  Blue: '#4d97fc',
  Purple: '#b484ec',
  White: '#ffffff',
}
export const choices = {
  Case: ['Steel', 'Yellow gold', 'Rose gold', 'Gunmetal', 'Black', 'Bronze'],
  Dial: [
    'Emerald',
    'Midnight',
    'Obsidian',
    'Ivory',
    'Champagne',
    'Ice blue',
    'Burgundy',
    'Salmon',
    'Slate',
    'Lavender',
    'Teal',
    'Copper',
  ],
  Hands: ['Baton', 'Dauphine', 'Sword', 'Pencil', 'Leaf', 'Syringe'],
  Bezel: ['Smooth', 'Fluted', 'Black dive', 'Navy dive', 'Green dive', 'Gold'],
  Strap: [
    'Oyster',
    'Jubilee',
    'Two-tone',
    'Cognac',
    'Espresso',
    'Black leather',
    'Navy leather',
    'Olive',
    'Rubber',
  ],
  Movement: ['NH35', 'NH36', 'NH38'],
  finish: ['Sunburst', ...reliefs, 'Matte', 'Brushed', 'Linen', 'Gradient'],
  indices: ['Baton', 'Roman', 'Arabic', 'Diver', 'None'],
  markers: ['Silver', 'Gold', 'Rose gold', 'Black', ...Object.keys(markerInlays)],
  metal: ['Silver', 'Gold', 'Rose gold', 'Black', 'Blue', 'Red'],
  second: ['Silver', 'Gold', 'Red', 'Orange', 'Blue', 'Black', 'None'],
  date: ['Date', 'No date', 'Day-date'],
}
export const colors = [
  '#096251',
  '#153d76',
  '#24272c',
  '#f4edda',
  '#d7b77b',
  '#93d7eb',
  '#91243d',
  '#e09979',
  '#676f79',
  '#a398cd',
  '#13868b',
  '#aa5325',
]
export type Details = Record<keyof typeof choices, string>
export type DialFit = {
  source: 'Generated' | 'Upload' | 'Listing'
  href?: string
  position: 3 | 6
  window?: { left: number; right: number; top: number; bottom: number }
  review: boolean
  scale: number
  x: number
  y: number
  rotation: number
}
export type Design = Details & {
  fit?: DialFit
  wheel?: 'White' | 'Black'
  color: string
  image?: string
  photo?: boolean
  material?: boolean
  buildable: boolean
}
export const initial: Design = {
  Case: 'Steel',
  Dial: 'Emerald',
  Hands: 'Baton',
  Bezel: 'Smooth',
  Strap: 'Oyster',
  Movement: 'NH35',
  finish: 'Sunburst',
  indices: 'Baton',
  markers: 'Silver',
  metal: 'Silver',
  second: 'Silver',
  date: 'Date',
  color: colors[0],
  buildable: false,
}
export const fields: Record<Part, (keyof Details)[]> = {
  Case: ['Case'],
  Dial: ['Dial', 'finish', 'indices', 'markers', 'date'],
  Hands: ['Hands', 'metal', 'second'],
  Bezel: ['Bezel'],
  Strap: ['Strap'],
  Movement: ['Movement'],
}
export const dates: Record<string, string> = {
  NH35: 'Date',
  NH36: 'Day-date',
  NH38: 'No date',
}
// Dial coordinates in the front-view template, measured from the hand shaft.
export function calendarBox(day: boolean, six = false) {
  return {
    left: six ? 214 : day ? 132 : 207,
    right: six ? 261 : 268,
    top: six ? -30 : -23,
    bottom: six ? 30 : 23,
  }
}
export const calendarFrame = 5
export function movementFor(date: string) {
  return choices.Movement.find((m) => dates[m] === date)
}
export function change(d: Design, patch: Partial<Design>): Design {
  const next = { ...d, ...patch }
  // The movement determines the aperture, including when reopening older designs.
  if (patch.date && !patch.Movement) next.Movement = movementFor(patch.date) ?? d.Movement
  next.date = dates[next.Movement]
  if (patch.Dial || patch.color) {
    const i = choices.Dial.indexOf(next.Dial)
    next.color = patch.color || colors[i] || d.color
    next.Dial = choices.Dial[colors.indexOf(next.color.toLowerCase())] || 'Custom'
    next.image = patch.image
    next.photo = patch.photo
  }
  if (d.photo && !patch.image && fields.Dial.some((k) => next[k] !== d[k])) {
    next.image = undefined
    next.photo = undefined
  }
  if (patch.finish && !patch.image && !d.material) {
    next.image = undefined
    next.photo = undefined
  }
  if (patch.image && !patch.photo) next.photo = undefined
  if (!next.image || patch.image) {
    if (patch.material && next.image) next.material = true
    else delete next.material
  }
  if (!next.photo || (patch.image && !patch.fit)) delete next.fit
  return next
}
export const presets = [
  { name: 'Evergreen', design: initial },
  {
    name: 'Blue hour',
    design: change(initial, {
      Dial: 'Midnight',
      finish: 'Waffle',
      Bezel: 'Fluted',
      Strap: 'Jubilee',
      Hands: 'Dauphine',
    }),
  },
  {
    name: 'Old money',
    design: change(initial, {
      Dial: 'Champagne',
      Case: 'Yellow gold',
      markers: 'Black',
      indices: 'Roman',
      Hands: 'Leaf',
      metal: 'Black',
      second: 'Black',
      Strap: 'Espresso',
    }),
  },
  {
    name: 'Blackwater',
    design: change(initial, {
      Dial: 'Obsidian',
      Bezel: 'Black dive',
      indices: 'Diver',
      Hands: 'Sword',
      second: 'Orange',
      Strap: 'Rubber',
    }),
  },
  {
    name: 'Rosé',
    design: change(initial, {
      Dial: 'Salmon',
      Case: 'Rose gold',
      Hands: 'Pencil',
      metal: 'Rose gold',
      markers: 'Rose gold',
      Strap: 'Cognac',
    }),
  },
  {
    name: 'Arctic',
    design: change(initial, {
      Dial: 'Ice blue',
      finish: 'Horizontal grooves',
      indices: 'Arabic',
      metal: 'Black',
      markers: 'Black',
      second: 'Blue',
      Strap: 'Navy leather',
    }),
  },
]
