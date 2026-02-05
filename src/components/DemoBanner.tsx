'use client'

import { BookOpen } from 'lucide-react'

export default function DemoBanner() {
  return (
    <div className="bg-ink-900 text-canvas-200 py-2 px-6 text-center">
      <p className="font-body text-xs flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 bg-foundation-500 rounded-full animate-pulse-soft" />
        <BookOpen className="w-3 h-3" />
        Local preview mode — sample data shown. Deploy with API keys for full functionality.
      </p>
    </div>
  )
}
