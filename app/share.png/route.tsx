import { ImageResponse } from 'next/og'
import { profile } from '@/lib/content'

export const dynamic = 'force-static'
const size = { width: 1200, height: 630 }

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        backgroundColor: '#090912',
        color: '#f8f8ff',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 70,
        }}
      >
        <div style={{ fontSize: 36 }}>{profile.name}</div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 93,
            lineHeight: 1.04,
            letterSpacing: -5,
            fontWeight: 700,
          }}
        >
          <div>From first call</div>
          <div style={{ color: '#c9b0ff' }}>to production.</div>
        </div>
        <div style={{ fontSize: 32, color: '#d8d4ec' }}>{profile.focus}</div>
      </div>
      <svg
        width="520"
        height="560"
        viewBox="0 0 520 560"
        style={{ position: 'absolute', right: 10, top: 35 }}
      >
        <defs>
          <linearGradient id="ink" x1="0" y1="0" x2="1" y2=".6">
            <stop stopColor="#84c6ff" />
            <stop offset=".48" stopColor="#966aff" />
            <stop offset="1" stopColor="#ff8acd" />
          </linearGradient>
        </defs>
        {Array.from({ length: 82 }, (_, i) => (
          <ellipse
            key={i}
            cx="260"
            cy="280"
            rx={230 - i * 0.7}
            ry={76 + i * 0.7}
            fill="none"
            stroke="url(#ink)"
            transform={`rotate(${i * 1.45 - 82} 260 280)`}
          />
        ))}
      </svg>
    </div>,
    size,
  )
}
