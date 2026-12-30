// Adapted from bhavesh-chainani/watch-assembler @ 8c192fa, lib/surface.ts
// A front-facing relief map in dial space. The transparent shading layer can
// be reused over any lacquer color or an AI-generated material.
type Context = CanvasRenderingContext2D
const size = 1008
const tau = Math.PI * 2
const cache = new Map<string, HTMLCanvasElement>()
const pitches: Record<string, number> = {
  'Fine waffle': 24,
  Waffle: 36,
  'Grande waffle': 56,
}
export const reliefs = [...Object.keys(pitches), 'Horizontal grooves', 'Guilloché']
function saturate(x: number) {
  return Math.min(1, Math.max(0, x))
}
function smooth(x: number) {
  const t = saturate(x)
  return t * t * (3 - 2 * t)
}
function noiseGenerator() {
  let z = 14613
  return () => {
    z = (Math.imul(z, 1664525) + 1013904223) >>> 0
    return z / 4294967296 - 0.5
  }
}
// Rounded square mesas with a narrow channel cut between adjacent bevels.
function waffle(pitch: number) {
  const data = new Float32Array(pitch * pitch)
  for (let y = 0; y < pitch; y++)
    for (let x = 0; x < pitch; x++) {
      const dx = Math.abs((x + 0.5) / pitch - 0.5),
        dy = Math.abs((y + 0.5) / pitch - 0.5)
      const a = Math.max(dx, dy),
        b = Math.min(dx, dy)
      const corner = Math.max(0, b - 0.325)
      const radius = corner > 0 ? 0.325 + Math.hypot(a - 0.325, corner) : a
      const rise = smooth((0.49 - radius) / 0.128)
      const crown = 0.028 * (1 - 4 * (dx * dx + dy * dy))
      data[y * pitch + x] = rise * (1 + crown)
    }
  return data
}
function emboss(finish: string) {
  const pitch = pitches[finish]
  const tile = pitch ? waffle(pitch) : null
  const span = size + 2
  const heights = new Float32Array(span * span)
  for (let j = 0; j < span; j++)
    for (let i = 0; i < span; i++) {
      const x = i - span / 2 + 0.5,
        y = j - span / 2 + 0.5
      let h = 0
      if (tile) {
        const col = (i - 1 + 1.5 * pitch) % pitch,
          row = (j - 1 + 1.5 * pitch) % pitch
        h = tile[row * pitch + col]
      } else if (finish === 'Horizontal grooves') {
        const t = Math.abs(((j + 15) % 32) - 15.5) / 16
        h = smooth((1 - t) * 3.1) - 0.06 * t * t
      } else if (finish === 'Guilloché') {
        const r = Math.hypot(x, y),
          a = Math.atan2(y, x)
        const wave = Math.sin((tau * r) / 89) * 0.7
        const u = Math.sin(a * 36 + wave + r * 0.063)
        const v = Math.sin(a * 36 + wave - r * 0.063)
        h = (1 - Math.max(Math.abs(u), Math.abs(v))) * 0.75 * smooth(r / 130) + 0.19
      }
      heights[j * span + i] = h
    }
  return heights
}
function makeSurface(ctx: Context, finish: string) {
  const canvas =
    typeof document === 'undefined'
      ? new (ctx.canvas.constructor as new (w: number, h: number) => HTMLCanvasElement)(size, size)
      : document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')!,
    img = c.createImageData(size, size),
    pixels = img.data
  const noise = noiseGenerator()
  const relief = reliefs.includes(finish)
  const heights = relief ? emboss(finish) : null
  const span = size + 2
  const depth = (pitches[finish] || 32) * 0.067
  const grain = Float32Array.from({ length: 16384 }, () => noise())
  for (let j = 0; j < size; j++) {
    const y = ((j + 0.5) * 2) / size - 1
    for (let i = 0; i < size; i++) {
      const x = ((i + 0.5) * 2) / size - 1,
        rr = x * x + y * y
      if (rr > 1.01) continue
      // Broad softbox at upper left, narrow reflected strip along the opposite edge.
      const u = 0.82 * x + 0.57 * y,
        v = 0.82 * y - 0.57 * x
      const key = 1 / (1 + 8 * (u + 0.49) ** 2 + 1.1 * v * v)
      const bounce = 1 / (1 + 36 * (u - 0.68) ** 2 + 2 * v * v)
      const fleck = noise() + noise()
      let light = 0.78 + 0.16 * key + 0.06 * bounce - 0.085 * u
      let spec = 0.032 * key + 0.014 * bounce
      if (heights) {
        const k = (j + 1) * span + i + 1,
          h = heights[k]
        const nx = (heights[k - 1] - heights[k + 1]) * depth
        const ny = (heights[k - span] - heights[k + span]) * depth
        const nz = 1 / Math.sqrt(1 + nx * nx + ny * ny)
        const ndl = Math.max(0, (0.76 - 0.4 * nx - 0.51 * ny) * nz)
        const occlusion = 0.51 + 0.49 * h
        const sheen = Math.max(0, (0.965 - 0.15 * nx - 0.215 * ny) * nz)
        const rim = Math.max(0, (0.84 + 0.52 * nx + 0.145 * ny) * nz)
        // Thin engraved tool paths run across the tops of the raised squares.
        const cut = Math.sin(rr * 151 + Math.sqrt(rr) * 849) * 0.025 + grain[j] * 0.024
        light *= (0.36 + 0.84 * ndl) * occlusion * (1 + fleck * 0.092 + cut * h)
        spec =
          occlusion * (0.008 + 0.097 * key + 0.043 * bounce) * (0.4 + 0.6 * nz) +
          Math.pow(sheen, 46) * (0.11 + 0.45 * key + 0.085 * fleck) +
          Math.pow(rim, 36) * (0.035 + 0.24 * bounce)
        const glint = Math.max(0, (-0.62 * nx - 0.78 * ny) * nz)
        const bevel = 4 * h * (1 - h)
        spec +=
          bevel * glint * (0.35 + 0.53 * key + 0.1 * fleck) +
          Math.max(0, ndl - 0.74) * (0.72 + 0.18 * key) +
          cut * 0.5
        light *= 0.84 + 0.16 * key + 0.13 * bounce + 0.1 * Math.sin(4.2 * v + u)
      } else if (finish === 'Sunburst') {
        const angle = Math.atan2(y, x)
        const sector = Math.cos(2 * (angle + 0.74))
        const streak = grain[(Math.floor((angle + Math.PI) * 1180) + 1) % 8192]
        const broad = Math.pow((sector + 1) / 2, 1.4)
        light = 0.65 + 0.36 * broad + 0.13 * key + 0.2 * streak + 0.077 * fleck
        spec = 0.34 * broad ** 3 + 0.085 * key + 0.05 * bounce + 0.12 * streak + 0.032 * fleck
      } else if (finish === 'Brushed' || finish === 'Linen') {
        const linen = finish === 'Linen'
        const line = grain[i] + (linen ? grain[j + size] : 0)
        const grainLight = line * 0.13 + fleck * 0.09
        light += grainLight
        spec += 0.1 * key + 0.05 * bounce + grainLight * 0.45
        if (linen) spec += 0.04 * Math.sin(i * 1.28) * Math.cos(j * 1.28)
      } else {
        light += fleck * 0.082
        spec += fleck * 0.033
        if (finish === 'Gradient') light *= 1 - 0.86 * smooth(rr * 1.25)
      }
      // Convert diffuse attenuation and additive reflection into one reusable RGBA layer.
      spec = saturate(spec)
      const alpha = 1 - saturate(light) * (1 - spec)
      const white = (255 * spec) / Math.max(0.001, alpha)
      const index = 4 * (j * size + i)
      pixels[index] = white * 0.97
      pixels[index + 1] = white * 0.99
      pixels[index + 2] = white
      pixels[index + 3] = alpha * 255
    }
  }
  c.putImageData(img, 0, 0)
  return canvas
}
export function shade(ctx: Context, finish: string) {
  let layer = cache.get(finish)
  if (!layer) {
    layer = makeSurface(ctx, finish)
    if (cache.size >= 4) cache.delete(cache.keys().next().value!)
    cache.set(finish, layer)
  }
  ctx.save()
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(layer, -316, -316, 632, 632)
  ctx.restore()
}
