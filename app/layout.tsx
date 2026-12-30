import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/dm-sans'
import './globals.css'
import { profile } from '@/lib/content'

const title = `${profile.name} | ${profile.focus}`
const { description } = profile
const images = [{ url: '/share.png', alt: title, width: 1200, height: 630 }]

export const metadata: Metadata = {
  metadataBase: new URL('https://bhaveshc.com'),
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: 'website', url: '/', siteName: profile.name, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export const viewport: Viewport = { themeColor: '#080810', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`
            .art-controls,.menu-toggle,.controls,.email button,.brief button,.explanation fieldset {display:none!important}
            @media (max-width:700px) { .sculpture { display:none } .hero-copy { padding-bottom:80px } }
          `}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  )
}
