'use client'

import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen bg-canvas-200 flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-foundation-100 rounded-sm flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-foundation-700" />
        </div>
        <h1 className="font-display text-3xl text-ink-900 mb-3">Email Confirmed</h1>
        <p className="font-body text-sm text-ink-500 mb-8 leading-relaxed">
          Your email has been verified. Welcome to the Lyceum — your journey begins now.
        </p>
        <div className="space-y-3">
          <Link href="/dashboard" className="btn-primary block text-center">Go to Dashboard</Link>
          <Link href="/courses" className="btn-outline block text-center">Explore Courses</Link>
        </div>
      </div>
    </div>
  )
}
