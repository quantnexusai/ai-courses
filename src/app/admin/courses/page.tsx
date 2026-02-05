'use client'

import { useState } from 'react'
import { demoCourses } from '@/lib/demo-data'
import { Check, X, Star } from 'lucide-react'

export default function AdminCoursesPage() {
  const [tab, setTab] = useState<'pending' | 'all'>('pending')
  const pending = demoCourses.filter(c => c.status === 'pending')
  const list = tab === 'pending' ? pending : demoCourses

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Courses</h1>
      <p className="font-body text-ink-400 mb-8">Review and manage all courses on the platform</p>

      <div className="flex gap-4 mb-6 border-b border-canvas-300 pb-4">
        <button onClick={() => setTab('pending')} className={`font-body text-sm font-medium pb-2 transition-colors ${tab === 'pending' ? 'text-catalyst-600 border-b-2 border-catalyst-600 -mb-[18px]' : 'text-ink-400 hover:text-ink-600'}`}>
          Pending Review ({pending.length})
        </button>
        <button onClick={() => setTab('all')} className={`font-body text-sm font-medium pb-2 transition-colors ${tab === 'all' ? 'text-catalyst-600 border-b-2 border-catalyst-600 -mb-[18px]' : 'text-ink-400 hover:text-ink-600'}`}>
          All Courses
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-canvas-300">
                <th className="data-label text-left py-3 px-3">Course</th>
                <th className="data-label text-left py-3 px-3">Instructor</th>
                <th className="data-label text-left py-3 px-3">Price</th>
                <th className="data-label text-left py-3 px-3">Rating</th>
                <th className="data-label text-left py-3 px-3">Students</th>
                <th className="data-label text-left py-3 px-3">Status</th>
                {tab === 'pending' && <th className="data-label text-left py-3 px-3">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {list.map(course => (
                <tr key={course.id} className="border-b border-canvas-200 hover:bg-canvas-100 transition-colors">
                  <td className="py-3 px-3">
                    <div>
                      <span className="font-body text-sm font-medium text-ink-800">{course.name}</span>
                      <p className="font-body text-xs text-ink-400">{course.category?.name}</p>
                    </div>
                  </td>
                  <td className="py-3 px-3"><span className="font-body text-sm text-ink-500">{course.creator?.full_name}</span></td>
                  <td className="py-3 px-3"><span className="font-display text-base text-ink-800">{course.is_free ? 'Free' : `$${course.price}`}</span></td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 star-filled fill-current" />
                      <span className="font-body text-sm text-ink-600">{course.rating || '—'}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3"><span className="font-body text-sm text-ink-600">{course.enrollment_count.toLocaleString()}</span></td>
                  <td className="py-3 px-3">
                    <span className={`badge ${course.status === 'verified' ? 'badge-verified' : course.status === 'pending' ? 'badge-pending' : 'badge-draft'}`}>
                      {course.status}
                    </span>
                  </td>
                  {tab === 'pending' && (
                    <td className="py-3 px-3">
                      <div className="flex gap-1">
                        <button className="p-1.5 border border-canvas-300 rounded-sm text-foundation-600 hover:bg-foundation-50 transition-all" title="Approve"><Check className="w-3 h-3" /></button>
                        <button className="p-1.5 border border-canvas-300 rounded-sm text-catalyst-600 hover:bg-catalyst-50 transition-all" title="Reject"><X className="w-3 h-3" /></button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
