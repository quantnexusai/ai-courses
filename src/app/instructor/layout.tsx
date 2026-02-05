'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import { useAuth } from '@/lib/auth-context'
import { LayoutDashboard, BookOpen, PlusCircle, Brain } from 'lucide-react'

export default function InstructorLayout({ children }: { children: React.ReactNode }) {
  const { isDemo } = useAuth()
  const pathname = usePathname()

  const links = [
    { href: '/instructor', label: 'Overview', icon: LayoutDashboard },
    { href: '/instructor/courses', label: 'My Courses', icon: BookOpen },
    { href: '/instructor/create', label: 'Create Course', icon: PlusCircle },
  ]

  return (
    <>
      {isDemo && <DemoBanner />}
      <Header />
      <div className="flex min-h-screen">
        <aside className="w-60 bg-white border-r border-canvas-300 min-h-screen pt-20 pb-8 flex flex-col">
          <div className="px-5 mb-4">
            <span className="data-label text-catalyst-600">Instructor Portal</span>
          </div>
          <nav className="flex-1 px-3 space-y-1">
            {links.map(link => {
              const Icon = link.icon
              const isActive = pathname === link.href
              return (
                <Link key={link.href} href={link.href} className={`sidebar-link ${isActive ? 'active' : ''}`}>
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="mx-4 mt-6 p-4 bg-parchment-100 border border-parchment-300 rounded-sm">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-4 h-4 text-foundation-600" />
              <span className="font-body text-xs font-semibold text-ink-700">Instructor AI</span>
            </div>
            <p className="font-body text-xs text-ink-500 leading-relaxed">
              Get AI-powered insights on your course performance and student engagement.
            </p>
          </div>
        </aside>
        <main className="flex-1 pt-20 pb-12 px-8 bg-canvas-100">
          {children}
        </main>
      </div>
      <Footer />
    </>
  )
}
