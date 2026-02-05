'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { demoEnrollments, demoCourses, getDemoClaudeResponse } from '@/lib/demo-data'
import { BookOpen, Award, TrendingUp, Brain, Send, Loader2, ArrowRight } from 'lucide-react'

export default function DashboardPage() {
  const { profile } = useAuth()
  const [aiQuery, setAiQuery] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [aiLoading, setAiLoading] = useState(false)

  const enrollments = demoEnrollments
  const createdCourses = demoCourses.filter(c => c.creator_id === profile?.id)
  const totalStudents = createdCourses.reduce((acc, c) => acc + c.enrollment_count, 0)

  const handleAiQuery = async () => {
    if (!aiQuery.trim()) return
    setAiLoading(true)
    try {
      const res = await fetch('/api/claude', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: aiQuery, context: `User: ${profile?.full_name}, Role: ${profile?.role}, Enrolled courses: ${enrollments.length}` }) })
      const data = await res.json()
      setAiResponse(data.response)
    } catch {
      setAiResponse(getDemoClaudeResponse(aiQuery))
    }
    setAiLoading(false)
    setAiQuery('')
  }

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Welcome back, {profile?.first_name}</h1>
      <p className="font-body text-ink-400 mb-8">Continue your journey at the Lyceum</p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-foundation-600" />
            <span className="data-label">Enrolled</span>
          </div>
          <p className="font-display text-3xl text-ink-900">{enrollments.length}</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-catalyst-500" />
            <span className="data-label">Avg Progress</span>
          </div>
          <p className="font-display text-3xl text-ink-900">{enrollments.length > 0 ? Math.round(enrollments.reduce((a, e) => a + e.progress, 0) / enrollments.length) : 0}%</p>
        </div>
        {profile?.role === 'instructor' && (
          <>
            <div className="stat-card">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-parchment-600" />
                <span className="data-label">Courses Created</span>
              </div>
              <p className="font-display text-3xl text-ink-900">{createdCourses.length}</p>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-foundation-600" />
                <span className="data-label">Total Students</span>
              </div>
              <p className="font-display text-3xl text-ink-900">{totalStudents.toLocaleString()}</p>
            </div>
          </>
        )}
      </div>

      {/* Continue Learning — Athenaeum film-strip */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-section text-ink-900">Continue Learning</h2>
          <Link href="/dashboard/courses" className="font-body text-sm text-catalyst-600 hover:text-catalyst-700 flex items-center gap-1 transition-colors">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {enrollments.length > 0 ? (
          <div className="film-strip gap-5 pb-2">
            {enrollments.map(enrollment => (
              <Link href={`/courses/${enrollment.course_id}/learn`} key={enrollment.id} className="w-[300px]">
                <div className="course-card group">
                  <div className="h-32 bg-parchment-100 flex items-center justify-center relative">
                    <span className="font-display text-sm text-ink-700 px-4 text-center">{enrollment.course?.name}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-body text-sm font-medium text-ink-800 mb-2">{enrollment.course?.name}</h3>
                    <div className="progress-bar mb-2">
                      <div className="progress-bar-fill" style={{ width: `${enrollment.progress}%` }} />
                    </div>
                    <span className="font-body text-xs text-ink-400">{enrollment.progress}% complete</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="parchment-card text-center py-10">
            <BookOpen className="w-8 h-8 text-parchment-500 mx-auto mb-3" />
            <p className="font-body text-sm text-ink-500 mb-4">You haven&apos;t enrolled in any courses yet.</p>
            <Link href="/courses" className="btn-primary inline-block">Explore Courses</Link>
          </div>
        )}
      </div>

      {/* AI Learning Assistant */}
      <div className="parchment-card">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-foundation-600" />
          <h2 className="font-display text-section text-ink-900">AI Learning Assistant</h2>
        </div>
        <p className="font-body text-sm text-ink-500 mb-5">Ask Claude for personalized course recommendations and learning guidance.</p>

        {aiResponse && (
          <div className="bg-white border border-parchment-300 rounded-sm p-5 mb-5">
            <div className="prose prose-sm max-w-none font-body text-ink-700 leading-relaxed whitespace-pre-line">{aiResponse}</div>
          </div>
        )}

        <div className="flex gap-3">
          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAiQuery()}
            placeholder="Ask for learning recommendations..."
            className="input flex-1"
          />
          <button onClick={handleAiQuery} disabled={aiLoading} className="btn-foundation flex items-center gap-2">
            {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Ask
          </button>
        </div>
      </div>
    </div>
  )
}
