import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas-200 flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="font-display text-hero text-ink-900 mb-4">404</h1>
        <p className="font-body text-ink-500 mb-8">
          This page has wandered beyond the lyceum walls.
        </p>
        <Link href="/" className="btn-primary inline-block">
          Return to the Lyceum
        </Link>
      </div>
    </div>
  )
}
