'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { demoCourses, getDemoClaudeResponse } from '@/lib/demo-data'
import { BookOpen, Users, Star, DollarSign, Brain, Send, Loader2 } from 'lucide-react'

export default function InstructorDashboardPage() {
  const { profile } = useAuth()
  const myCourses = demoCourses.filter(c => c.creator_id === profile?.id)
  const totalStudents = myCourses.reduce((a, c) => a + c.enrollment_count, 0)
  const avgRating = myCourses.filter(c => c.rating > 0).reduce((a, c) => a + c.rating, 0) / (myCourses.filter(c => c.rating > 0).length || 1)
  const totalRevenue = myCourses.reduce((a, c) => a + (c.is_free ? 0 : c.price * c.enrollment_count * 0.85), 0)

  const [aiQuery, setAiQuery] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [aiLoading, setAiLoading] = useState(false)

  const handleAiQuery = async () => {
    if (!aiQuery.trim()) return
    setAiLoading(true)
    try {
      const res = await fetch('/api/claude', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: aiQuery, context: `Instructor: ${profile?.full_name}, Courses: ${myCourses.length}, Total students: ${totalStudents}` }) })
      const data = await res.json()
      setAiResponse(data.response)
    } catch {
      setAiResponse(getDemoClaudeResponse('instructor analytics'))
    }
    setAiLoading(false)
    setAiQuery('')
  }

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Instructor Dashboard</h1>
      <p className="font-body text-ink-400 mb-8">Monitor your courses and student engagement</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><BookOpen className="w-4 h-4 text-foundation-600" /><span className="data-label">Courses</span></div>
          <p className="font-display text-3xl text-ink-900">{myCourses.length}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><Users className="w-4 h-4 text-catalyst-500" /><span className="data-label">Students</span></div>
          <p className="font-display text-3xl text-ink-900">{totalStudents.toLocaleString()}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><Star className="w-4 h-4 text-catalyst-500" /><span className="data-label">Avg Rating</span></div>
          <p className="font-display text-3xl text-ink-900">{avgRating.toFixed(1)}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2"><DollarSign className="w-4 h-4 text-foundation-600" /><span className="data-label">Revenue</span></div>
          <p className="font-display text-3xl text-ink-900">${Math.round(totalRevenue).toLocaleString()}</p>
        </div>
      </div>

      {/* Course performance table */}
      <div className="card mb-10">
        <h2 className="font-display text-section text-ink-900 mb-5">Course Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-canvas-300">
                <th className="data-label text-left py-3 px-3">Course</th>
                <th className="data-label text-left py-3 px-3">Status</th>
                <th className="data-label text-left py-3 px-3">Students</th>
                <th className="data-label text-left py-3 px-3">Rating</th>
                <th className="data-label text-left py-3 px-3">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {myCourses.map(course => (
                <tr key={course.id} className="border-b border-canvas-200 hover:bg-canvas-100 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-body text-sm font-medium text-ink-800">{course.name}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`badge ${course.status === 'verified' ? 'badge-verified' : course.status === 'pending' ? 'badge-pending' : 'badge-draft'}`}>
                      {course.status}
                    </span>
                  </td>
                  <td className="py-3 px-3"><span className="font-body text-sm text-ink-600">{course.enrollment_count.toLocaleString()}</span></td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 star-filled fill-current" />
                      <span className="font-body text-sm text-ink-600">{course.rating || '—'}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-body text-sm text-foundation-700">
                      {course.is_free ? 'Free' : `$${Math.round(course.price * course.enrollment_count * 0.85).toLocaleString()}`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Instructor Assistant */}
      <div className="parchment-card">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-foundation-600" />
          <h2 className="font-display text-section text-ink-900">AI Instructor Assistant</h2>
        </div>
        {aiResponse && (
          <div className="bg-white border border-parchment-300 rounded-sm p-5 mb-5">
            <div className="prose prose-sm max-w-none font-body text-ink-700 leading-relaxed whitespace-pre-line">{aiResponse}</div>
          </div>
        )}
        <div className="flex gap-3">
          <input type="text" value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAiQuery()} placeholder="Ask about course performance, student engagement..." className="input flex-1" />
          <button onClick={handleAiQuery} disabled={aiLoading} className="btn-foundation flex items-center gap-2">
            {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}
