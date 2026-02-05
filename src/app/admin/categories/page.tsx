'use client'

import { demoCategories, demoSubCategories } from '@/lib/demo-data'
import { Tag, ChevronRight } from 'lucide-react'

export default function AdminCategoriesPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Categories</h1>
      <p className="font-body text-ink-400 mb-8">Manage course categories and subcategories</p>

      <div className="space-y-4">
        {demoCategories.map(cat => {
          const subs = demoSubCategories.filter(s => s.category_id === cat.id)
          return (
            <div key={cat.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-foundation-100 rounded-sm flex items-center justify-center">
                    <Tag className="w-5 h-5 text-foundation-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-ink-900">{cat.name}</h3>
                    <p className="font-body text-xs text-ink-400">{cat.course_count} courses</p>
                  </div>
                </div>
              </div>
              {subs.length > 0 && (
                <div className="pl-6 space-y-2">
                  {subs.map(sub => (
                    <div key={sub.id} className="flex items-center justify-between py-2 px-3 bg-canvas-100 rounded-sm">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-ink-300" />
                        <span className="font-body text-sm text-ink-700">{sub.name}</span>
                      </div>
                      <span className="font-body text-xs text-ink-400">{sub.course_count} courses</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
