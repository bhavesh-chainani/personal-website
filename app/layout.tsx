import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/dm-sans'
import './globals.css'

const title = 'Bhavesh Chainani | AI Forward Deployed Engineer'
const description =
  'Singapore-based engineer building AI systems with enterprise teams at PwC’s AI Hub. Explore my work in real-time conversation intelligence, recommendations and generative design.'

export const metadata: Metadata = {
  metadataBase: new URL('https://bhaveshc.com'),
  title,
  description,
  authors: [{ name: 'Bhavesh Chainani' }],
  openGraph: { title, description, type: 'website', url: '/', siteName: 'Bhavesh Chainani' },
}

export const viewport: Viewport = { themeColor: '#080810', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`
        .art-controls,.menu-toggle,.controls,.swatches,.email button {display:none!important}
        @media (max-width:700px) { .sculpture { display:none } .hero-copy { padding-bottom:80px } }
      `}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  )
}
