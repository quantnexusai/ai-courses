'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { isDemoMode } from '@/lib/demo-data'
import { Loader2, Lock, BookOpen } from 'lucide-react'

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirmPassword) { setError('Passwords do not match'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    setError('')
    if (isDemoMode()) { await new Promise(r => setTimeout(r, 1000)); setSuccess(true); setLoading(false); return }
    const { error } = await supabase.auth.updateUser({ password })
    if (error) setError(error.message)
    else setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-canvas-200 flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <div className="w-14 h-14 mx-auto mb-6 bg-foundation-100 rounded-sm flex items-center justify-center"><Lock className="w-6 h-6 text-foundation-700" /></div>
          <h1 className="font-display text-3xl text-ink-900 mb-3">Password Updated</h1>
          <p className="font-body text-sm text-ink-500 mb-8">Your password has been successfully reset.</p>
          <button onClick={() => router.push('/login')} className="btn-primary">Go to Sign In</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-canvas-200 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2.5 mb-10">
          <div className="w-8 h-8 bg-foundation-600 rounded-sm flex items-center justify-center"><BookOpen className="w-4 h-4 text-white" /></div>
          <span className="font-display text-xl text-ink-900">AI Courses</span>
        </Link>
        <h1 className="font-display text-hero-sm text-ink-900 mb-2">Reset Password</h1>
        <p className="font-body text-sm text-ink-400 mb-8">Enter your new password below</p>
        {error && <div className="bg-catalyst-50 border border-catalyst-200 px-4 py-3 mb-6 rounded-sm"><p className="font-body text-sm text-catalyst-700">{error}</p></div>}
        <form onSubmit={handleReset} className="space-y-4">
          <div><label className="data-label mb-1.5 block">New Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" required minLength={6} /></div>
          <div><label className="data-label mb-1.5 block">Confirm Password</label><input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input" placeholder="••••••••" required minLength={6} /></div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            Update Password
          </button>
        </form>
        <div className="mt-8 text-center"><Link href="/login" className="font-body text-sm text-ink-400 hover:text-foundation-600 transition-colors">Back to Sign In</Link></div>
      </div>
    </div>
  )
}
