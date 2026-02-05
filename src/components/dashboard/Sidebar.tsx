'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Heart, MessageSquare, LayoutDashboard, Brain } from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/courses', label: 'My Courses', icon: BookOpen },
    { href: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
    { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  ]

  return (
    <aside className="w-60 bg-white border-r border-canvas-300 min-h-screen pt-20 pb-8 flex flex-col">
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
          <span className="font-body text-xs font-semibold text-ink-700">AI Assistant</span>
        </div>
        <p className="font-body text-xs text-ink-500 leading-relaxed">
          Need guidance on your learning path? Ask Claude for personalized recommendations.
        </p>
      </div>
    </aside>
  )
}
