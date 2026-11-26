import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <main className="missing-page">
      <p className="eyebrow">404 / OFF THE TRAIL</p>
      <h1>Page not found</h1>
      <Link to="/" className="button">
        Back to Far &amp; Field
      </Link>
    </main>
  )
}
