import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="center-screen">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <Link href="/" className="pill">
        Back to Bhavesh’s portfolio
      </Link>
    </main>
  )
}
