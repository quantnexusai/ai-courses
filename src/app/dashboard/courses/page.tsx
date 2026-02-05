'use client'

import Link from 'next/link'
import { demoEnrollments } from '@/lib/demo-data'
import { BookOpen, ArrowRight } from 'lucide-react'

export default function MyCoursesPage() {
  const enrollments = demoEnrollments

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">My Courses</h1>
      <p className="font-body text-ink-400 mb-8">Track your progress across all enrolled courses</p>

      {enrollments.length > 0 ? (
        <div className="space-y-4">
          {enrollments.map(enrollment => (
            <Link href={`/courses/${enrollment.course_id}/learn`} key={enrollment.id}>
              <div className="card flex gap-5 hover:border-catalyst-400 group">
                <div className="w-32 h-20 bg-parchment-100 rounded-sm flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-parchment-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-ink-900 mb-1">{enrollment.course?.name}</h3>
                  <p className="font-body text-xs text-ink-400 mb-3">{enrollment.course?.creator?.full_name} · {enrollment.course?.duration_total} · {enrollment.course?.lesson_count} lessons</p>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 max-w-xs">
                      <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${enrollment.progress}%` }} />
                      </div>
                    </div>
                    <span className="font-body text-sm font-medium text-ink-600">{enrollment.progress}%</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <ArrowRight className="w-5 h-5 text-ink-300 group-hover:text-catalyst-500 transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="parchment-card text-center py-16">
          <BookOpen className="w-10 h-10 text-parchment-500 mx-auto mb-4" />
          <h3 className="font-display text-xl text-ink-900 mb-2">No courses yet</h3>
          <p className="font-body text-sm text-ink-500 mb-6">Begin your journey by exploring the course catalog.</p>
          <Link href="/courses" className="btn-primary inline-block">Explore Courses</Link>
        </div>
      )}
    </div>
  )
}
