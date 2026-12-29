import Reveal from './Reveal'

interface SectionHeaderProps {
  num: string
  label: string
  title: React.ReactNode
  aside?: React.ReactNode
}

/** `01 — WORK` mono header with a full-width hairline, then a large title. */
export default function SectionHeader({ num, label, title, aside }: SectionHeaderProps) {
  return (
    <div className="mb-14 lg:mb-20">
      <Reveal className="flex items-center gap-4">
        <span className="label !text-ink">
          {num} <span className="text-signal">—</span> {label}
        </span>
        <span className="h-px flex-1 bg-ink/15" />
      </Reveal>
      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal delay={0.08} className="lg:col-span-8">
          <h2 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            {title}
          </h2>
        </Reveal>
        {aside && (
          <Reveal delay={0.16} className="lg:col-span-4 lg:pb-2">
            <div className="text-base leading-relaxed muted">{aside}</div>
          </Reveal>
        )}
      </div>
    </div>
  )
}
