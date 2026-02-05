'use client'

import { useState } from 'react'
import { adminDemoUsers, demoCourses, getDemoClaudeResponse } from '@/lib/demo-data'
import { Users, BookOpen, DollarSign, AlertCircle, Brain, Send, Loader2 } from 'lucide-react'

export default function AdminDashboardPage() {
  const totalUsers = adminDemoUsers.length
  const totalCourses = demoCourses.length
  const pendingCourses = demoCourses.filter(c => c.status === 'pending').length
  const totalRevenue = demoCourses.reduce((a, c) => a + (c.is_free ? 0 : c.price * c.enrollment_count * 0.15), 0)

  const [aiQuery, setAiQuery] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [aiLoading, setAiLoading] = useState(false)

  const handleAiQuery = async () => {
    if (!aiQuery.trim()) return
    setAiLoading(true)
    try {
      const res = await fetch('/api/claude', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: aiQuery, context: 'Admin dashboard query' }) })
      const data = await res.json()
      setAiResponse(data.response)
    } catch {
      setAiResponse(getDemoClaudeResponse('admin platform'))
    }
    setAiLoading(false)
    setAiQuery('')
  }

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Admin Dashboard</h1>
      <p className="font-body text-ink-400 mb-8">Platform overview and management</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><Users className="w-4 h-4 text-foundation-600" /><span className="data-label">Users</span></div>
          <p className="font-display text-3xl text-ink-900">{totalUsers}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><BookOpen className="w-4 h-4 text-catalyst-500" /><span className="data-label">Courses</span></div>
          <p className="font-display text-3xl text-ink-900">{totalCourses}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><AlertCircle className="w-4 h-4 text-catalyst-600" /><span className="data-label">Pending</span></div>
          <p className="font-display text-3xl text-catalyst-600">{pendingCourses}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><DollarSign className="w-4 h-4 text-foundation-600" /><span className="data-label">Platform Revenue</span></div>
          <p className="font-display text-3xl text-ink-900">${Math.round(totalRevenue).toLocaleString()}</p>
        </div>
      </div>

      {/* Recent users */}
      <div className="card mb-10">
        <h2 className="font-display text-section text-ink-900 mb-5">Recent Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-canvas-300">
                <th className="data-label text-left py-3 px-3">Name</th>
                <th className="data-label text-left py-3 px-3">Email</th>
                <th className="data-label text-left py-3 px-3">Role</th>
                <th className="data-label text-left py-3 px-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {adminDemoUsers.slice(0, 5).map(user => (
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
                  <td className="py-3 px-3"><span className="font-body text-sm text-ink-400">{new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Admin Assistant */}
      <div className="parchment-card">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-foundation-600" />
          <h2 className="font-display text-section text-ink-900">AI Admin Assistant</h2>
        </div>
        {aiResponse && (
          <div className="bg-white border border-parchment-300 rounded-sm p-5 mb-5">
            <div className="prose prose-sm max-w-none font-body text-ink-700 leading-relaxed whitespace-pre-line">{aiResponse}</div>
          </div>
        )}
        <div className="flex gap-3">
          <input type="text" value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAiQuery()} placeholder="Ask about platform health, revenue, users..." className="input flex-1" />
          <button onClick={handleAiQuery} disabled={aiLoading} className="btn-foundation flex items-center gap-2">
            {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}
