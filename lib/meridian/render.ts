// Adapted from bhavesh-chainani/watch-assembler @ 8c192fa, lib/render.ts
import { shade, reliefs } from './surface'
import { reading, type Reading } from './clock'
import { calendarBox, calendarFrame, choices, markerInlays, type Design, type Part } from './design'
type C = CanvasRenderingContext2D
type Paint = string | CanvasGradient
const pi = Math.PI
const silver = ['#303136', '#d6d9dd', '#fff', '#707279', '#313135', '#a1a4a6', '#faf9f5']
const gold = ['#67401c', '#f7d289', '#fffadc', '#c28b43', '#7b4a17', '#f8d28c', '#fff2c4']
const rose = ['#743d2f', '#eda582', '#ffeeda', '#c97f62', '#733228', '#edb092', '#ffdecd']
const dark = ['#070708', '#343536', '#626469', '#202023', '#030303', '#39383a', '#55585d']
function metal(m: string) {
  if (m === 'Blue')
    return ['#081b44', '#3658ad', '#89bdff', '#1a306b', '#000832', '#3e7ee0', '#84c1ff']
  if (m === 'Red')
    return ['#530000', '#e32a14', '#ffaf90', '#be2205', '#570000', '#ff6445', '#fff1c7']
  return m === 'Silver' || m === 'Steel'
    ? silver
    : m === 'Rose gold'
      ? rose
      : m === 'Black'
        ? dark
        : gold
}
function gradient(g: CanvasGradient, colors: string[]) {
  colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col))
  return g
}
function lin(c: C, x: number, y: number, w: number, h: number, colors: string[]) {
  return gradient(c.createLinearGradient(x, y, x + w, y + h), colors)
}
function disc(c: C, r: number, col: Paint, x = 0, y = 0) {
  c.fillStyle = col
  c.beginPath()
  c.arc(x, y, r, 0, pi * 2)
  c.fill()
}
function poly(c: C, points: number[], col: Paint) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.closePath()
  c.fillStyle = col
  c.fill()
}
function shadow(c: C, alpha = 0.7, blur = 6, y = 4) {
  const scale = Math.abs(Math.hypot(c.getTransform().a, c.getTransform().b))
  c.shadowColor = 'rgba(0,0,0,' + alpha + ')'
  c.shadowBlur = blur * scale
  c.shadowOffsetY = y * scale
  c.shadowOffsetX = scale
}
function texture(c: C, d: Design, art?: CanvasImageSource) {
  c.fillStyle = d.color
  c.fillRect(-318, -318, 636, 636)
  if (art) {
    c.save()
    if (d.fit) {
      c.translate(d.fit.x, d.fit.y)
      c.rotate((d.fit.rotation * pi) / 180)
      c.scale(d.fit.scale, d.fit.scale)
    }
    c.drawImage(art, -316, -316, 632, 632)
    c.restore()
  }
  if (!art || d.material) {
    const raised = reliefs.includes(d.finish)
    c.save()
    if (raised) {
      const chapter = lin(c, -210, -200, 420, 400, [
        '#ffffff39',
        '#03050755',
        '#0001',
        '#ffffff27',
        '#0005',
      ])
      disc(c, 315, chapter)
      c.beginPath()
      c.arc(0, 0, 277, 0, 2 * pi)
      c.clip()
    }
    shade(c, d.finish)
    c.restore()
    if (raised) {
      const inner = c.createRadialGradient(1, 3, 262, 0, 0, 278)
      inner.addColorStop(0, '#0000')
      inner.addColorStop(0.85, '#0003')
      inner.addColorStop(1, '#0009')
      disc(c, 278, inner)
      c.beginPath()
      c.arc(0, 0, 277, 0, 2 * pi)
      c.strokeStyle = lin(c, -160, -190, 320, 380, ['#fff7', '#0009', '#fff5', '#0006'])
      c.lineWidth = 2
      c.stroke()
    }
  }
  const vignette = c.createRadialGradient(0, 0, 0, 0, 0, 315)
  vignette.addColorStop(0, '#0000')
  vignette.addColorStop(0.72, '#0001')
  vignette.addColorStop(0.953, '#0003')
  vignette.addColorStop(1, '#000b')
  disc(c, 316, vignette)
}
function mark(c: C, x: number, w: number, h: number, m: string[], fill: string) {
  const y = -271
  c.save()
  shadow(c, 0.9, 5, 5)
  c.fillStyle = '#121315'
  c.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2)
  c.restore()
  c.fillStyle = lin(c, x - w / 2, 0, w, 0, m)
  c.fillRect(x - w / 2, y, w, h)
  c.fillStyle = lin(c, 0, y, 0, h, [m[2], m[1], m[5], m[0]])
  c.fillRect(x - w / 2 + 3, y + 3, w - 6, h - 6)
  // Chamfered shoulders and a shallow channel for the luminous compound.
  const l = x - w / 2,
    r = x + w / 2,
    b = y + h
  poly(c, [l, y, r, y, r - 4, y + 5, l + 4, y + 5], lin(c, l, y, w, 0, [m[1], m[2], m[5]]))
  poly(c, [l, b, r, b, r - 4, b - 5, l + 4, b - 5], lin(c, l, b, w, 0, [m[3], m[0], m[5]]))
  c.fillStyle = lin(c, 0, y, 0, h, [m[0], m[3], m[5]])
  c.fillRect(l + 4, y + 5, w - 8, h - 10)
  c.fillStyle =
    fill === '#f7f7ea'
      ? lin(c, l + 4, y, w - 8, 0, ['#aaa99d', '#e7e7dc', '#f3f3e9', '#edede1', '#bcbcaa'])
      : fill
  c.fillRect(x - w / 2 + 5, y + 6, w - 10, h - 12)
}
// Fixed 28.5 mm front view. Both apertures share the same outer date disc.
function calendar(c: C, d: Design, night: boolean, time: Reading) {
  if (d.date === 'No date') return
  const day = d.date === 'Day-date'
  const opening = d.fit?.window
  const six = d.fit?.position === 6 && !day
  const black = d.wheel === 'Black'
  const box = opening ?? calendarBox(day, six)
  const x = six ? box.top : box.left,
    y = six ? box.left : box.top
  const w = six ? box.bottom - box.top : box.right - box.left,
    h = six ? box.right - box.left : box.bottom - box.top
  const pad = opening ? 1 : calendarFrame
  c.save()
  if (!opening) {
    shadow(c, 0.68, 3, 2)
    c.fillStyle = lin(c, x, y, w, h, metal(d.markers))
    c.fillRect(x - pad, y - pad, w + 2 * pad, h + 2 * pad)
    c.shadowColor = 'transparent'
  }
  c.beginPath()
  c.rect(x - 1, y - 1, w + 2, h + 2)
  c.clip()
  c.fillStyle = lin(
    c,
    0,
    y,
    0,
    h,
    black
      ? ['#060606', '#26262a', '#19191c', '#09090c']
      : ['#868682', '#f2f1ed', '#fffef8', '#eeede9'],
  )
  c.fillRect(x - 1, y - 1, w + 2, h + 2)
  const split = day ? w * 0.55 : 0
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  if (day) {
    c.fillStyle = black ? '#ffffff28' : '#0002'
    c.fillRect(x + split, y, 1.5, h)
    c.font = '600 ' + Math.min(h * 0.64, split * 0.46) + 'px Arial,sans-serif'
    c.fillStyle = black ? '#faf9f2' : '#18191b'
    c.fillText(time.weekday, x + split / 2, y + h * 0.54, split * 0.9)
  }
  c.fillStyle = black ? '#faf9f2' : '#121315'
  c.font = 'bold ' + Math.min(h * 0.73, (w - split) * 0.66) + 'px Arial,sans-serif'
  c.fillText(time.date, x + (w + split) / 2, y + h * 0.54, (w - split) * 0.85)
  c.strokeStyle = '#0006'
  c.lineWidth = 2
  c.strokeRect(x, y, w, h)
  if (night) {
    c.fillStyle = '#010915df'
    c.fillRect(x - 1, y - 1, w + 2, h + 2)
  }
  c.restore()
}
export function face(
  c: C,
  d: Design,
  night = false,
  art?: CanvasImageSource,
  thumb = false,
  time = reading(new Date()),
) {
  c.save()
  c.beginPath()
  c.arc(0, 0, 315, 0, 2 * pi)
  c.clip()
  texture(c, d, art)
  if (night) disc(c, 316, '#010915df')
  if (art && d.photo) {
    calendar(c, d, night, time)
    c.restore()
    return
  }

  const inlay = markerInlays[d.markers]
  const batonFill = night ? '#96ffdc' : (inlay ?? '#f7f7ea')
  const m = inlay ? silver : metal(d.markers),
    light = parseInt(d.color.slice(3, 5), 16) > 155 && !art
  const ink = night ? '#94ffda' : light ? '#232426' : '#faf8ed'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let i = 0; i < 60; i++) {
    c.save()
    c.rotate((pi * i) / 30)
    c.fillStyle = ink
    c.globalAlpha = i % 5 ? 0.82 : 1
    const w = i % 5 ? 2.3 : 5.5
    c.fillRect(-w / 2, -298, w, i % 5 ? 11 : 17)
    c.restore()
    if (i % 5 || (i === 15 && d.date !== 'No date') || d.indices === 'None') continue
    c.save()
    c.rotate((pi * i) / 30)
    if (d.indices === 'Arabic' || d.indices === 'Roman') {
      c.translate(0, -244)
      if (d.indices === 'Arabic') c.rotate((-pi * i) / 30)
      c.font = d.indices === 'Roman' ? '46px Georgia' : 'bold 49px Arial'
      c.fillStyle = night ? ink : (inlay ?? ink)
      c.fillText(
        d.indices === 'Roman'
          ? ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i / 5]
          : String(i / 5 || 12),
        0,
        0,
      )
    } else if (d.indices === 'Diver') {
      shadow(c)
      disc(c, 23, lin(c, -26, 0, 52, 0, m), 0, -246)
      c.shadowColor = 'transparent'
      disc(c, 17, night ? '#94ffda' : (inlay ?? '#fff8da'), 0, -246)
    } else if (!i) {
      mark(c, -11, 18, 70, m, batonFill)
      mark(c, 11, 18, 70, m, batonFill)
    } else mark(c, 0, i % 15 ? 22 : 29, i % 15 ? 64 : 70, m, batonFill)
    c.restore()
  }
  calendar(c, d, night, time)
  if (thumb) {
    c.fillStyle = '#191a1b'
    disc(c, 8, '#111')
    disc(c, 4, '#eee')
  }
  c.restore()
}
function hands(c: C, d: Design, night: boolean, time: Reading) {
  const m = metal(d.metal)
  for (const hour of [true, false]) {
    c.save()
    c.rotate(hour ? time.hour : time.minute)
    const len = hour ? 192 : 277,
      w = hour ? 18 : 13
    const edge = lin(c, -w, 0, w * 2, 0, [m[0], m[2], m[1], m[6], m[3], m[0], m[6]])
    const points: Record<string, number[]> = {
      Dauphine: [-3, 27, -w * 1.65, -46, 0, -len, w * 1.65, -46, 3, 27],
      Sword: [-9, 19, -w * 1.26, -len * 0.75, 0, -len, w * 1.26, -len * 0.75, 9, 19],
      Baton: [-w, 13, -w * 0.89, -len + 5, 0, -len, w * 0.89, -len + 5, w, 13],
      Pencil: [-w, 20, -w, -len + 25, 0, -len, w, -len + 25, w, 20],
      Leaf: [
        -4,
        27,
        -6,
        -37,
        -w,
        -len * 0.55,
        -w * 0.88,
        -len * 0.7,
        0,
        -len,
        w * 0.88,
        -len * 0.7,
        w,
        -len * 0.55,
        6,
        -37,
        4,
        27,
      ],
      Syringe: [
        -6,
        17,
        -6,
        -32,
        -w,
        -33,
        -w,
        -len + 46,
        -3,
        -len + 46,
        0,
        -len,
        3,
        -len + 46,
        w,
        -len + 46,
        w,
        -33,
        6,
        -32,
        6,
        17,
      ],
    }
    shadow(c, 0.86, 8, 8)
    poly(c, points[d.Hands], edge)
    c.shadowColor = 'transparent'
    c.strokeStyle = m[0]
    c.lineWidth = 1.6
    c.stroke()
    c.save()
    c.clip()
    c.fillStyle = lin(c, -w, -len, w * 2, len, [
      '#0003',
      '#ffffff52',
      '#0000',
      '#0004',
      '#fff4',
      '#0004',
    ])
    c.fillRect(-50, -len, 100, len + 30)
    c.restore()
    if (d.Hands === 'Dauphine' || d.Hands === 'Leaf') {
      poly(
        c,
        [
          0,
          19,
          0,
          -len + 4,
          d.Hands === 'Leaf' ? w * 0.8 : w * 1.5,
          d.Hands === 'Leaf' ? -len * 0.62 : -45,
        ],
        m[3],
      )
    } else {
      const top =
        -len +
        (d.Hands === 'Syringe' ? 53 : d.Hands === 'Sword' ? 45 : d.Hands === 'Pencil' ? 26 : 12)
      const a = d.Hands === 'Sword' ? 5 : w - 6
      poly(
        c,
        [-a, -42, -w + 6, top, w - 6, top, a, -42],
        night
          ? '#96ffdc'
          : lin(c, -a, 0, a * 2, 0, ['#afafa7', '#eae9dd', '#fafaf3', '#e4e4d8', '#cecdc5']),
      )
    }
    c.restore()
  }
  shadow(c, 0.68, 4, 4)
  disc(c, 21, gradient(c.createConicGradient(-0.6, 0, 0), [...m, ...m, m[0]]))
  c.shadowColor = 'transparent'
  if (d.second !== 'None') {
    const s =
      ({ Red: '#ff3325', Orange: '#ff813c', Blue: '#1e8afe' } as Record<string, string>)[
        d.second
      ] || metal(d.second)[1]
    c.save()
    c.rotate(time.second)
    shadow(c, 0.7, 5, 6)
    poly(
      c,
      [-2, -293, 2, -293, 3, 53, 6, 54, 6, 91, -6, 91, -6, 54, -3, 53],
      ['Silver', 'Gold', 'Black'].includes(d.second) ? lin(c, -3, 0, 6, 0, metal(d.second)) : s,
    )
    c.restore()
    disc(c, 14, s)
  }
  disc(c, 10, lin(c, -8, -8, 16, 16, m))
  disc(c, 5, m[0])
  disc(c, 2, m[2], -1, -2)
}
function ring(c: C, d: Design) {
  const b = d.Bezel
  if (b === 'Smooth') return
  c.save()
  c.beginPath()
  c.arc(0, 0, 372, 0, pi * 2)
  c.arc(0, 0, 330, 0, pi * 2, true)
  c.clip()
  if (b.endsWith('dive')) {
    disc(c, 374, b === 'Navy dive' ? '#132948' : b === 'Green dive' ? '#11463d' : '#151517')
    disc(c, 374, lin(c, -270, -270, 540, 540, ['#fff1', '#fff4', '#fff0', '#0005']))
    for (let i = 0; i < 60; i++) {
      c.save()
      c.rotate((i * pi) / 30)
      c.fillStyle = '#fff'
      c.font = 'bold 29px Arial'
      c.textAlign = 'center'
      if (!i) poly(c, [-15, -365, 15, -365, 0, -337], '#fff')
      else if (!(i % 10)) c.fillText(String(i), 0, -340)
      else if (i < 16 || i % 5 === 0) c.fillRect(-2, -365, 4, i % 5 === 0 ? 26 : 13)
      c.restore()
    }
  } else {
    const m = b === 'Gold' ? gold : metal(d.Case)
    disc(c, 374, gradient(c.createConicGradient(0, 0, 0), [...m, ...m, ...m, m[0]]))
    if (b === 'Fluted')
      for (let i = 0; i < 92; i++) {
        const a = (2 * pi * i) / 92
        c.rotate((2 * pi) / 92)
        const shine = Math.cos(a * 3 + 0.7) * 0.5 + Math.sin(a * 6) * 0.32
        poly(
          c,
          [-13, -374, 0, -374, 0, -329, -11, -329],
          lin(c, -12, -374, 12, 45, [m[shine > 0 ? 2 : 3], m[shine > 0 ? 5 : 0], m[2]]),
        )
        poly(
          c,
          [0, -374, 13, -374, 11, -329, 0, -329],
          lin(c, 0, -374, 13, 45, [m[4], m[shine > 0 ? 0 : 6], m[3]]),
        )
      }
  }
  c.restore()
}
function strap(c: C, style: string, atlas?: CanvasImageSource) {
  const type = choices.Strap.indexOf(style)
  if (type === 0) return
  // Each cutout is photographed front-on. Narrow it as the strap turns
  // away from the lugs and foreshorten the links at the very ends.
  const x = [30, 414, 792, 1176, 25, 409, 793, 1176][type - 1]
  const y = type <= 4 ? 15 : 527
  for (const lower of [false, true]) {
    c.save()
    if (lower) c.scale(1, -1)
    const length = lower ? 801 : 715
    c.beginPath()
    c.rect(-208, -825, 416, 530)
    c.moveTo(370, 0)
    c.ellipse(0, 0, 370, 378, 0, 0, pi * 2)
    c.clip('evenodd')
    const taper = type < 3 ? 33 : 17
    c.beginPath()
    c.moveTo(-199, -316)
    c.lineTo(-199, -460)
    c.lineTo(-199 + taper, -length + 16)
    c.quadraticCurveTo(-197 + taper, -length, -182 + taper, -length)
    c.lineTo(182 - taper, -length)
    c.quadraticCurveTo(197 - taper, -length, 199 - taper, -length + 16)
    c.lineTo(199, -460)
    c.lineTo(199, -316)
    c.closePath()
    c.clip()
    if (atlas) {
      const source = (dist: number) => {
        const t = (dist - 316) / (length - 316)
        return (length - 316) * (0.8 * t + 0.16 * t ** 8)
      }
      for (let i = 316; i < length; i += 2) {
        const w = 199 - taper * Math.max(0, (i - 460) / (length - 460))
        const v = source(i)
        c.drawImage(atlas, x, y + v, 330, source(i + 2) - v, -w - 1, -i - 2, 2 * w + 2, 2.3)
      }
    } else {
      c.fillStyle = [
        '#aaa',
        '#b89a67',
        '#96512b',
        '#47261b',
        '#18181b',
        '#142439',
        '#495335',
        '#252528',
      ][type - 1]
      c.fillRect(-200, -820, 400, 520)
    }
    c.fillStyle = lin(c, 0, -length, 0, length - 348, [
      '#020304b0',
      '#0001',
      '#fff1',
      '#0000',
      '#0001',
      '#0008',
    ])
    c.fillRect(-210, -825, 420, 530)
    c.restore()
  }
}
function crystal(c: C) {
  c.save()
  c.beginPath()
  c.arc(0, 0, 315, 0, 2 * pi)
  c.clip()
  const edge = c.createRadialGradient(-3, 6, 265, 0, 0, 316)
  edge.addColorStop(0, '#0000')
  edge.addColorStop(0.62, '#00000013')
  edge.addColorStop(0.96, '#0008')
  edge.addColorStop(1, '#ffffff55')
  disc(c, 316, edge)
  const glass = c.createLinearGradient(-186, -253, 190, 292)
  glass.addColorStop(0, '#daeaff31')
  glass.addColorStop(0.23, '#d9efff08')
  glass.addColorStop(0.37, '#fff0')
  glass.addColorStop(0.84, '#abcbff02')
  glass.addColorStop(1, '#c7e1ff19')
  disc(c, 316, glass)
  c.restore()
}
// The clock can update without recomputing the strap, sunburst, indices or logo.
function overlay(c: C, d: Design, night: boolean, time: Reading) {
  hands(c, d, night, time)
  if (!night) crystal(c)
}
function positionWatch(c: C) {
  if (c.canvas.width === c.canvas.height) {
    const ratio = c.canvas.width / 870
    c.scale(ratio, ratio)
    return
  }
  const scale = c.canvas.height / 1570
  c.scale(scale, scale)
  c.translate(-12, -42)
}
export function tickWatch(c: C, base: CanvasImageSource, d: Design, night: boolean, now: Date) {
  const { width, height } = c.canvas
  c.clearRect(0, 0, width, height)
  c.drawImage(base, 0, 0)
  c.save()
  c.translate(width / 2, height / 2)
  positionWatch(c)
  c.scale(0.982, 1)
  overlay(c, d, night, reading(now))
  c.restore()
}
export function render(
  c: C,
  d: Design,
  img: CanvasImageSource,
  art?: CanvasImageSource,
  part?: Part,
  night = false,
  atlas?: CanvasImageSource,
  now = new Date(),
  baseOnly = false,
) {
  const time = reading(now)
  const w = c.canvas.width,
    h = c.canvas.height
  c.clearRect(0, 0, w, h)
  c.save()
  c.translate(w / 2, h / 2)
  if (part === 'Movement') {
    c.scale(w / 238, w / 238)
    c.translate(-192, 0)
    face(c, d, false, art, false, time)
  } else if (part === 'Dial' || part === 'Hands' || part === 'Bezel') {
    c.scale(w / 770, w / 770)
    if (part === 'Dial') face(c, d, night, art, true, time)
    if (part === 'Hands') {
      c.scale(1.13, 1.13)
      hands(c, d, false, time)
    }
    if (part === 'Bezel') {
      c.lineWidth = 55
      c.strokeStyle = gradient(c.createConicGradient(0, 0, 0), [...silver, ...silver, silver[0]])
      c.beginPath()
      c.arc(0, 0, 350, 0, 2 * pi)
      c.stroke()
      ring(c, d)
    }
  } else {
    if (part) c.scale(w / 990, w / 990)
    else positionWatch(c)
    // The image's optical center is offset from the midpoint of the bracelet.
    if (part === 'Strap') {
      c.scale(1.65, 1.65)
      c.translate(0, 554)
      c.beginPath()
      c.rect(-205, -704, 410, 300)
      c.clip()
    }
    c.save()
    if (part === 'Case' || d.Strap !== 'Oyster') {
      c.beginPath()
      c.rect(-510, -850, 1020, 1700)
      c.rect(-197, -820, 396, 438)
      c.rect(-197, 383, 396, 465)
      c.clip('evenodd')
    }
    if (d.Case !== 'Steel') {
      // Keep the original steel bracelet independent of the case finish.
      if (d.Strap === 'Oyster' && part !== 'Case') {
        c.drawImage(img, -494, -725, 1024, 1536)
        c.beginPath()
        c.rect(-510, -850, 1020, 1700)
        c.rect(-197, -820, 396, 438)
        c.rect(-197, 383, 396, 465)
        c.clip('evenodd')
      }
      c.filter = (
        {
          'Yellow gold': 'sepia(100%) saturate(180%) brightness(92%)',
          'Rose gold': 'sepia(90%) saturate(165%) hue-rotate(335deg) brightness(90%)',
          Black: 'brightness(33%) contrast(140%)',
          Gunmetal: 'brightness(66%)',
          Bronze: 'sepia(95%) saturate(210%) brightness(72%)',
        } as Record<string, string>
      )[d.Case]
    }
    c.drawImage(img, -494, -725, 1024, 1536)
    c.restore()
    if (part !== 'Case') strap(c, d.Strap, atlas)
    c.scale(0.982, 1)
    if (part !== 'Case') ring(c, d)
    if (night) {
      c.globalCompositeOperation = 'source-atop'
      c.fillStyle = '#040917c9'
      c.fillRect(-550, -825, 1100, 1650)
      c.globalCompositeOperation = 'source-over'
    }
    if (!part) {
      face(c, d, night, art, false, time)
      if (!baseOnly) overlay(c, d, night, time)
    }
    if (part === 'Case') {
      c.globalCompositeOperation = 'destination-out'
      disc(c, 315, 'black')
    }
  }
  c.restore()
}
