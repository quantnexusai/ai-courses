'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import { useAuth } from '@/lib/auth-context'
import { LayoutDashboard, Users, BookOpen, Tag, Settings } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isDemo } = useAuth()
  const pathname = usePathname()

  const links = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/courses', label: 'Courses', icon: BookOpen },
    { href: '/admin/categories', label: 'Categories', icon: Tag },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <>
      {isDemo && <DemoBanner />}
      <Header />
      <div className="flex min-h-screen">
        <aside className="w-60 bg-white border-r border-canvas-300 min-h-screen pt-20 pb-8 flex flex-col">
          <div className="px-5 mb-4">
            <span className="data-label text-catalyst-600">Admin Panel</span>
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
        </aside>
        <main className="flex-1 pt-20 pb-12 px-8 bg-canvas-100">
          {children}
        </main>
      </div>
      <Footer />
    </>
  )
}
