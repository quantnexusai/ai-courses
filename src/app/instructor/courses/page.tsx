'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { demoCourses } from '@/lib/demo-data'
import { PlusCircle, Star, Users, Edit } from 'lucide-react'

export default function InstructorCoursesPage() {
  const { profile } = useAuth()
  const myCourses = demoCourses.filter(c => c.creator_id === profile?.id)

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-hero-sm text-ink-900 mb-1">My Courses</h1>
          <p className="font-body text-ink-400">Manage your published and draft courses</p>
        </div>
        <Link href="/instructor/create" className="btn-primary flex items-center gap-2">
          <PlusCircle className="w-4 h-4" />
          Create Course
        </Link>
      </div>

      <div className="space-y-4">
        {myCourses.map(course => (
          <div key={course.id} className="card flex gap-5">
            <div className="w-40 h-24 bg-parchment-100 rounded-sm flex items-center justify-center flex-shrink-0">
              <span className="font-display text-sm text-ink-600 px-3 text-center">{course.name}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg text-ink-900 mb-1">{course.name}</h3>
                  <p className="font-body text-sm text-ink-500 mb-3">{course.headline}</p>
                </div>
                <span className={`badge ${course.status === 'verified' ? 'badge-verified' : course.status === 'pending' ? 'badge-pending' : 'badge-draft'}`}>
                  {course.status}
                </span>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-body text-sm text-ink-500 flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.enrollment_count.toLocaleString()} students</span>
                {course.rating > 0 && (
                  <span className="font-body text-sm text-ink-500 flex items-center gap-1"><Star className="w-3.5 h-3.5 text-catalyst-500 fill-current" />{course.rating}</span>
                )}
                <span className="font-display text-base text-ink-800">{course.is_free ? 'Free' : `$${course.price}`}</span>
              </div>
            </div>
            <div className="flex items-center">
              <button className="p-2 border border-canvas-300 rounded-sm text-ink-500 hover:text-catalyst-600 hover:border-catalyst-400 transition-all">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
