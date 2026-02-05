'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Loader2, BookOpen, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const router = useRouter()
  const { signIn, signUp, resetPassword } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    if (mode === 'signin') {
      const { error } = await signIn(email, password)
      if (error) setError(error.message)
      else router.push('/dashboard')
    } else {
      const { error } = await signUp(email, password, firstName, lastName)
      if (error) setError(error.message)
      else { setMessage('Check your email to confirm your account'); setMode('signin') }
    }
    setLoading(false)
  }

  const handleForgotPassword = async () => {
    if (!email) { setError('Enter your email address first'); return }
    setLoading(true)
    const { error } = await resetPassword(email)
    if (error) setError(error.message)
    else setMessage('Password reset link sent to your email')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-canvas-200 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-ink-900 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-foundation-500 rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-catalyst-500 rounded-full" />
        </div>
        <div className="relative z-10 px-16 max-w-lg">
          <Link href="/" className="flex items-center gap-2.5 mb-12">
            <div className="w-10 h-10 bg-foundation-600 rounded-sm flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-2xl text-canvas-200">AI Courses</span>
          </Link>
          <h2 className="font-display text-4xl text-canvas-200 leading-tight mb-6">
            The Modern<br />Lyceum
          </h2>
          <p className="font-body text-ink-400 leading-relaxed">
            Where every interaction is designed to make the act of learning
            feel like a quiet, deliberate investment in the self.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-10">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-foundation-600 rounded-sm flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-xl text-ink-900">AI Courses</span>
            </Link>
          </div>

          <h1 className="font-display text-hero-sm text-ink-900 mb-2">
            {mode === 'signin' ? 'Welcome Back' : 'Join the Lyceum'}
          </h1>
          <p className="font-body text-sm text-ink-400 mb-8">
            {mode === 'signin' ? 'Sign in to continue learning' : 'Create your account to begin'}
          </p>

          {error && <div className="bg-catalyst-50 border border-catalyst-200 px-4 py-3 mb-6 rounded-sm"><p className="font-body text-sm text-catalyst-700">{error}</p></div>}
          {message && <div className="bg-foundation-50 border border-foundation-200 px-4 py-3 mb-6 rounded-sm"><p className="font-body text-sm text-foundation-700">{message}</p></div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="grid grid-cols-2 gap-3">
                <div><label className="data-label mb-1.5 block">First Name</label><input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input" required /></div>
                <div><label className="data-label mb-1.5 block">Last Name</label><input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="input" required /></div>
              </div>
            )}
            <div><label className="data-label mb-1.5 block">Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" required /></div>
            <div><label className="data-label mb-1.5 block">Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" required minLength={6} /></div>
            {mode === 'signin' && (
              <div className="text-right"><button type="button" onClick={handleForgotPassword} className="font-body text-xs text-ink-400 hover:text-foundation-600 transition-colors">Forgot password?</button></div>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-canvas-300 text-center">
            <p className="font-body text-sm text-ink-400">
              {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setMessage('') }} className="text-foundation-600 hover:text-foundation-700 font-medium transition-colors">
                {mode === 'signin' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
