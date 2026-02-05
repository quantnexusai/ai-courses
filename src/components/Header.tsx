'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import AuthModal from './AuthModal'
import { Menu, X, BookOpen, Search } from 'lucide-react'

export default function Header() {
  const { user, profile, signOut } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  const dashboardLink = profile?.role === 'admin' ? '/admin' : profile?.role === 'instructor' ? '/instructor' : '/dashboard'

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-canvas-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-foundation-600 rounded-sm flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl text-ink-900">AI Courses</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/courses" className="nav-link flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5" />
              Explore
            </Link>
            <Link href="/about" className="nav-link">About</Link>
            {user ? (
              <>
                <Link href={dashboardLink} className="nav-link">Dashboard</Link>
                <Link href="/profile" className="nav-link">Profile</Link>
                <button onClick={signOut} className="nav-link">Sign Out</button>
              </>
            ) : (
              <>
                <button onClick={() => setAuthOpen(true)} className="nav-link">Sign In</button>
                <Link href="/login" className="btn-primary text-sm py-2 px-5">Get Started</Link>
              </>
            )}
          </nav>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2">
            {mobileOpen ? <X className="w-5 h-5 text-ink-700" /> : <Menu className="w-5 h-5 text-ink-700" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-canvas-300 px-6 py-4 space-y-3">
            <Link href="/courses" className="block nav-link py-2" onClick={() => setMobileOpen(false)}>Explore Courses</Link>
            <Link href="/about" className="block nav-link py-2" onClick={() => setMobileOpen(false)}>About</Link>
            {user ? (
              <>
                <Link href={dashboardLink} className="block nav-link py-2" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <Link href="/profile" className="block nav-link py-2" onClick={() => setMobileOpen(false)}>Profile</Link>
                <button onClick={() => { signOut(); setMobileOpen(false) }} className="block nav-link py-2">Sign Out</button>
              </>
            ) : (
              <>
                <button onClick={() => { setAuthOpen(true); setMobileOpen(false) }} className="block nav-link py-2">Sign In</button>
                <Link href="/login" className="btn-primary block text-center mt-2" onClick={() => setMobileOpen(false)}>Get Started</Link>
              </>
            )}
          </div>
        )}
      </header>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
