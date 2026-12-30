'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Columns, Pause, Play, Undo2, ZoomIn, ZoomOut, Check } from 'lucide-react'
import { change, dates, parts, presets, type Design, type Part } from '@/lib/meridian/design'
import { followClock } from '@/lib/meridian/clock'

const styles = presets.filter(({ name }) => ['Blue hour', 'Blackwater', 'Rosé'].includes(name))
const options: Record<Part, string[]> = {
  Case: ['Steel', 'Rose gold', 'Black'],
  Dial: ['Midnight', 'Salmon', 'Obsidian'],
  Hands: ['Dauphine', 'Sword', 'Pencil'],
  Bezel: ['Fluted', 'Smooth', 'Black dive'],
  Strap: ['Jubilee', 'Cognac', 'Rubber'],
  Movement: ['NH35', 'NH36', 'NH38'],
}

function loadAsset(name: string) {
  const img = new Image()
  img.src = '/meridian/' + name + '.webp'
  return img.decode().then(() => img)
}
async function loadStudio() {
  const [paint, steel, bands] = await Promise.all([
    import('@/lib/meridian/render'),
    loadAsset('steel'),
    loadAsset('bands'),
  ])
  return { paint, steel, bands }
}
type Studio = Awaited<ReturnType<typeof loadStudio>>

function Preview({
  studio,
  design,
  part,
  running,
  onError,
}: {
  studio: Studio
  design: Design
  part?: Part
  running?: boolean
  onError: () => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current?.getContext('2d')
    if (!c) return onError()
    const { paint, steel, bands } = studio
    try {
      if (part) {
        paint.render(c, design, steel, undefined, part, false, bands)
        return
      }
      const base = document.createElement('canvas')
      base.width = c.canvas.width
      base.height = c.canvas.height
      const ctx = base.getContext('2d')
      if (!ctx) return onError()
      let day = ''
      const draw = (now: Date) => {
        if (day !== now.toDateString()) {
          paint.render(ctx, design, steel, undefined, undefined, false, bands, now, true)
          day = now.toDateString()
        }
        paint.tickWatch(c, base, design, false, now)
      }
      if (running) return followClock('sweep', draw)
      draw(new Date())
    } catch {
      onError()
    }
  }, [design, part, studio, running, onError])
  return (
    <canvas
      ref={ref}
      width={part ? 144 : 720}
      height={part ? 144 : 1256}
      aria-hidden={part ? true : undefined}
      role={part ? undefined : 'img'}
      aria-label={part ? undefined : parts.map((p) => design[p] + ' ' + p).join(', ')}
    />
  )
}

function description(d: Design, part: Part) {
  if (part === 'Movement') return d.Movement + ' · ' + d.date
  if (part === 'Dial') return d.Dial + ' · ' + d.finish
  return d[part]
}
const first = { style: styles[0], design: styles[0].design }
export default function WatchStudio() {
  const root = useRef<HTMLDivElement>(null)
  const [studio, setStudio] = useState<Studio>()
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(true)
  const [history, setHistory] = useState([first])
  const [part, setPart] = useState<Part>('Strap')
  const [compare, setCompare] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [inspect, setInspect] = useState(false)
  const [list, setList] = useState(false)
  const { style, design } = history[history.length - 1]
  const shown = compare ? style.design : design
  const modified = parts.filter((p) => design[p] !== style.design[p])
  const applied = design.Strap === 'Cognac' && design.Movement === 'NH36'
  useEffect(() => {
    const node = root.current!
    let active = true
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(motion.matches)
    sync()
    motion.addEventListener('change', sync)
    const load = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        load.disconnect()
        loadStudio()
          .then((s) => {
            if (active) setStudio(s)
          })
          .catch(() => {
            if (active) setFailed(true)
          })
      },
      { rootMargin: '500px' },
    )
    const clock = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    load.observe(node)
    clock.observe(node)
    return () => {
      active = false
      motion.removeEventListener('change', sync)
      load.disconnect()
      clock.disconnect()
    }
  }, [])
  const fail = useCallback(() => setFailed(true), [])
  function update(next: Design, preset = style) {
    setCompare(false)
    setInspect(false)
    setList(false)
    setHistory((previous) => [...previous.slice(-29), { style: preset, design: next }])
  }
  function edit(value: string) {
    const patch =
      part === 'Dial'
        ? { Dial: value, finish: value === 'Midnight' ? 'Waffle' : 'Sunburst' }
        : { [part]: value }
    update(change(design, patch))
    if (part === 'Strap') setZoom(false)
  }
  return (
    <div className="studio" ref={root}>
      <div className="bench">
        <div className="bench-heading">
          <span>Meridian</span>
          {studio && !failed && (
            <div>
              <button
                aria-label={paused ? 'Start watch' : 'Pause watch'}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
              <button
                aria-label={zoom ? 'Show whole watch' : 'Inspect watch face'}
                aria-pressed={zoom}
                onClick={() => {
                  setInspect(false)
                  setZoom(!zoom)
                }}
              >
                {zoom ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
              </button>
            </div>
          )}
        </div>
        <div
          onAnimationEnd={() => setInspect(false)}
          className={'timepiece' + (zoom ? ' zoom' : inspect ? ' inspect' : '')}
        >
          {studio && !failed ? (
            <Preview studio={studio} design={shown} running={visible && !paused} onError={fail} />
          ) : (
            <img
              loading="lazy"
              width="600"
              height="1047"
              src="/meridian/blue-hour.webp"
              alt="Blue hour watch with a midnight waffle dial and Jubilee bracelet"
            />
          )}
        </div>
        {studio && !failed && (
          <div className="bench-actions">
            <button
              disabled={!modified.length}
              aria-pressed={compare}
              onClick={() => {
                setInspect(false)
                setCompare(!compare)
              }}
            >
              <Columns size={16} />
              {compare ? 'Show my build' : 'Compare original'}
            </button>
            <button
              disabled={history.length < 2}
              onClick={() => {
                setCompare(false)
                setInspect(false)
                setHistory(history.slice(0, -1))
              }}
            >
              <Undo2 size={16} /> Undo
            </button>
          </div>
        )}
      </div>
      {/* Reserve the controls’ actual height so lazy loading never shifts #experience. */}
      <div className="studio-editor">
        <div className="workbench" style={{ visibility: studio && !failed ? 'visible' : 'hidden' }}>
          <div className="preset-row" role="group" aria-label="Starting design">
            {styles.map((s) => (
              <button
                key={s.name}
                aria-pressed={style === s}
                onClick={() => {
                  if (s.design !== design) update(s.design, s)
                  setZoom(false)
                  setCompare(false)
                }}
              >
                {s.name}
              </button>
            ))}
          </div>
          <button
            className="sample"
            disabled={applied}
            onClick={() => {
              update(change(design, { Strap: 'Cognac', Movement: 'NH36' }))
              setPart('Movement')
              setInspect(!matchMedia('(prefers-reduced-motion: reduce)').matches)
              setZoom(false)
            }}
          >
            <span>
              <small>{applied ? 'Sample applied · Cognac + NH36' : 'Try a sample request'}</small>
              “Keep the dial. Give me a leather strap and show the weekday.”
            </span>
            {applied ? <Check size={19} /> : <ArrowRight size={20} />}
          </button>
          <div className="parts" role="group" aria-label="Choose a component">
            {parts.map((p) => (
              <button
                key={p}
                aria-pressed={part === p}
                className={modified.includes(p) ? 'changed' : undefined}
                onClick={() => {
                  setPart(p)
                  setList(false)
                  setCompare(false)
                  if (p === 'Strap') setZoom(false)
                }}
              >
                {studio && !failed ? (
                  <Preview part={p} studio={studio} design={design} onError={fail} />
                ) : (
                  <canvas width={144} height={144} aria-hidden="true" />
                )}
                {p}
              </button>
            ))}
          </div>
          <div className="option-label">
            <strong>{part}</strong>
            <span aria-live="polite">
              {compare ? 'Viewing original' : description(design, part)}
            </span>
          </div>
          <div className="part-options" role="group" aria-label={part + ' options'}>
            {options[part].map((value) => (
              <button
                key={value}
                aria-pressed={design[part] === value}
                onClick={() => {
                  if (design[part] !== value) edit(value)
                  else setCompare(false)
                }}
              >
                {value}
                {part === 'Movement' && <small>{dates[value]}</small>}
              </button>
            ))}
          </div>
          <button
            className="parts-toggle"
            aria-expanded={list}
            aria-controls="parts-list"
            onClick={() => setList(!list)}
          >
            {list ? 'Hide my parts' : 'View my parts'}{' '}
            <span>{modified.length ? modified.length + ' changed' : '6 components'}</span>
          </button>
        </div>
        {(!studio || failed) && (
          <div className="workbench placeholder">
            <h3>Blue hour</h3>
            <p>
              Midnight waffle dial, fluted bezel, Dauphine hands and a Jubilee bracelet on a steel
              case. An NH35 movement drives the date.
            </p>
            {failed && (
              <p role="status">
                Interactive preview unavailable. Explore the full studio on GitHub below.
              </p>
            )}
          </div>
        )}
      </div>
      <div id="parts-list" hidden={!list || failed}>
        {parts.map((p) => (
          <button
            key={p}
            onClick={() => {
              setPart(p)
              setList(false)
              setCompare(false)
              setZoom(false)
              root.current
                ?.querySelectorAll<HTMLButtonElement>('.parts button')
                [parts.indexOf(p)]?.focus()
            }}
          >
            {p}
            <strong>{description(design, p)}</strong>
          </button>
        ))}
        <p>Visual preview only. Check dimensions and fit with the supplier.</p>
      </div>
    </div>
  )
}
