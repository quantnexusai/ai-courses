'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { demoCourses } from '@/lib/demo-data'
import { Play, ChevronDown, ChevronUp, CheckCircle, BookOpen, ArrowLeft, MessageSquare } from 'lucide-react'

export default function CourseLearnPage() {
  const { id } = useParams()
  const course = demoCourses.find(c => c.id === id)
  const [activeLesson, setActiveLesson] = useState(course?.sections?.[0]?.lessons?.[0] || null)
  const [expandedSections, setExpandedSections] = useState<string[]>(course?.sections?.map(s => s.id) || [])
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [notes, setNotes] = useState('')

  if (!course) {
    return (
      <div className="min-h-screen bg-canvas-200 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-ink-900 mb-4">Course Not Found</h1>
          <Link href="/courses" className="btn-primary">Browse Courses</Link>
        </div>
      </div>
    )
  }

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => prev.includes(sectionId) ? prev.filter(s => s !== sectionId) : [...prev, sectionId])
  }

  const toggleComplete = (lessonId: string) => {
    setCompletedLessons(prev => prev.includes(lessonId) ? prev.filter(l => l !== lessonId) : [...prev, lessonId])
  }

  const totalLessons = course.sections?.reduce((acc, s) => acc + (s.lessons?.length || 0), 0) || 0
  const progress = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0

  return (
    <div className="min-h-screen bg-canvas-200 flex flex-col">
      {/* Top bar */}
      <div className="bg-ink-900 h-14 flex items-center px-6 border-b border-ink-800">
        <Link href={`/courses/${course.id}`} className="flex items-center gap-2 text-ink-400 hover:text-canvas-200 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="font-body text-sm">{course.name}</span>
        </Link>
        <div className="flex-1 mx-8">
          <div className="progress-bar max-w-md mx-auto">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <span className="font-body text-xs text-ink-400">{progress}% complete</span>
      </div>

      {/* Split-screen workspace: Focus + Marginalia */}
      <div className="flex-1 flex">
        {/* Focus — left side, clean canvas */}
        <div className="flex-1 bg-canvas-200">
          <div className="max-w-4xl mx-auto py-10 px-8">
            {activeLesson ? (
              <>
                {/* Video placeholder */}
                <div className="bg-ink-900 aspect-video rounded-sm flex items-center justify-center mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-7 h-7 text-white ml-1" />
                    </div>
                    <p className="font-body text-sm text-ink-400">Video content — connect your video source to stream</p>
                  </div>
                </div>

                {/* Lesson info */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-2xl text-ink-900">{activeLesson.name}</h2>
                  <button
                    onClick={() => toggleComplete(activeLesson.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-body transition-all ${
                      completedLessons.includes(activeLesson.id)
                        ? 'bg-foundation-100 text-foundation-700'
                        : 'bg-canvas-300 text-ink-600 hover:bg-canvas-400'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {completedLessons.includes(activeLesson.id) ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>
                {activeLesson.description && (
                  <p className="font-body text-ink-500 leading-relaxed">{activeLesson.description}</p>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <BookOpen className="w-12 h-12 text-ink-300 mx-auto mb-4" />
                <h2 className="font-display text-2xl text-ink-900 mb-2">Welcome to {course.name}</h2>
                <p className="font-body text-ink-500">Select a lesson from the curriculum to begin.</p>
              </div>
            )}
          </div>
        </div>

        {/* Marginalia — right sidebar, parchment */}
        <div className="w-80 bg-parchment-50 border-l border-parchment-300 overflow-y-auto flex flex-col">
          {/* Curriculum */}
          <div className="flex-1 py-4">
            <h3 className="font-body text-xs font-semibold uppercase tracking-widest text-parchment-600 px-4 mb-3">Curriculum</h3>
            {course.sections?.map(section => (
              <div key={section.id}>
                <button onClick={() => toggleSection(section.id)} className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-parchment-100 transition-colors">
                  <span className="font-body text-sm font-medium text-ink-700 text-left">{section.name}</span>
                  {expandedSections.includes(section.id) ? <ChevronUp className="w-3.5 h-3.5 text-ink-400" /> : <ChevronDown className="w-3.5 h-3.5 text-ink-400" />}
                </button>
                {expandedSections.includes(section.id) && section.lessons?.map(lesson => (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLesson(lesson)}
                    className={`w-full flex items-center gap-2.5 px-6 py-2 text-left transition-colors ${
                      activeLesson?.id === lesson.id ? 'bg-parchment-200' : 'hover:bg-parchment-100'
                    }`}
                  >
                    {completedLessons.includes(lesson.id) ? (
                      <CheckCircle className="w-3.5 h-3.5 text-foundation-600 flex-shrink-0" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-ink-400 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <span className="font-body text-xs text-ink-600 block truncate">{lesson.name}</span>
                      <span className="font-body text-[10px] text-ink-400">{lesson.duration_text}</span>
                    </div>
                  </button>
                ))}
              </div>
            ))}

            {(!course.sections || course.sections.length === 0) && (
              <p className="px-4 font-body text-xs text-ink-400">Curriculum coming soon</p>
            )}
          </div>

          {/* Notes — marginalia */}
          <div className="border-t border-parchment-300 p-4">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-3.5 h-3.5 text-parchment-600" />
              <span className="font-body text-xs font-semibold uppercase tracking-widest text-parchment-600">Notes</span>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Take notes in the margins..."
              className="w-full h-28 bg-parchment-100 border border-parchment-300 rounded-sm p-3 font-body text-sm text-ink-700 placeholder-parchment-500 resize-none focus:outline-none focus:border-foundation-500"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
