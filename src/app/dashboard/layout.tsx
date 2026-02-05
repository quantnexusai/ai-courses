'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import Sidebar from '@/components/dashboard/Sidebar'
import { useAuth } from '@/lib/auth-context'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isDemo } = useAuth()

  return (
    <>
      {isDemo && <DemoBanner />}
      <Header />
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 pt-20 pb-12 px-8 bg-canvas-100">
          {children}
        </main>
      </div>
      <Footer />
    </>
  )
}
