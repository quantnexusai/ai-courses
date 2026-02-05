'use client'

import { useState } from 'react'
import { adminDemoUsers } from '@/lib/demo-data'
import { Search } from 'lucide-react'

export default function AdminUsersPage() {
  const [search, setSearch] = useState('')
  const filtered = adminDemoUsers.filter(u =>
    u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Users</h1>
      <p className="font-body text-ink-400 mb-8">Manage platform users and roles</p>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="input pl-10" />
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-canvas-300">
                <th className="data-label text-left py-3 px-3">Name</th>
                <th className="data-label text-left py-3 px-3">Email</th>
                <th className="data-label text-left py-3 px-3">Role</th>
                <th className="data-label text-left py-3 px-3">Stripe</th>
                <th className="data-label text-left py-3 px-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="border-b border-canvas-200 hover:bg-canvas-100 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-parchment-200 rounded-full flex items-center justify-center">
                        <span className="font-body text-[10px] font-semibold text-parchment-700">{user.first_name?.[0]}{user.last_name?.[0]}</span>
                      </div>
                      <span className="font-body text-sm font-medium text-ink-800">{user.full_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3"><span className="font-body text-sm text-ink-500">{user.email}</span></td>
                  <td className="py-3 px-3">
                    <span className={`badge ${user.role === 'admin' ? 'bg-catalyst-100 text-catalyst-700' : user.role === 'instructor' ? 'badge-verified' : 'badge-draft'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`badge ${user.is_stripe_seller ? 'badge-verified' : 'bg-canvas-200 text-ink-400'}`}>
                      {user.is_stripe_seller ? 'Connected' : 'No'}
                    </span>
                  </td>
                  <td className="py-3 px-3"><span className="font-body text-sm text-ink-400">{new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
