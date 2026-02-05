'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { demoCourses, demoReviews } from '@/lib/demo-data'
import { Star, Play, Clock, BookOpen, Users, Award, ChevronDown, ChevronUp, Check, MessageSquare } from 'lucide-react'

export default function CourseDetailPage() {
  const { id } = useParams()
  const course = demoCourses.find(c => c.id === id)
  const reviews = demoReviews.filter(r => r.course_id === id)
  const [expandedSection, setExpandedSection] = useState<string | null>(course?.sections?.[0]?.id || null)

  if (!course) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-canvas-200 pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-3xl text-ink-900 mb-4">Course Not Found</h1>
            <Link href="/courses" className="btn-primary">Browse Courses</Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200">
        {/* Hero */}
        <div className="bg-ink-900 pt-24 pb-12 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-10">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge-verified">{course.category?.name}</span>
                  <span className="badge bg-ink-800 text-ink-300">{course.level}</span>
                </div>
                <h1 className="font-display text-hero-md text-white mb-3">{course.name}</h1>
                <p className="font-body text-ink-300 text-lg mb-6 leading-relaxed">{course.headline}</p>
                <div className="flex items-center gap-4 flex-wrap mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(course.rating) ? 'text-catalyst-500 fill-current' : 'text-ink-600'}`} />
                    ))}
                    <span className="font-body text-sm text-catalyst-400 ml-1">{course.rating}</span>
                    <span className="font-body text-sm text-ink-500 ml-1">({course.review_count} reviews)</span>
                  </div>
                  <span className="font-body text-sm text-ink-400">{course.enrollment_count.toLocaleString()} students</span>
                </div>
                <p className="font-body text-sm text-ink-400">
                  Created by <span className="text-catalyst-400">{course.creator?.full_name}</span>
                </p>
                <div className="flex items-center gap-4 mt-2 text-ink-500 font-body text-sm">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration_total}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{course.lesson_count} lessons</span>
                  <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" />{course.language}</span>
                </div>
              </div>

              {/* Purchase card */}
              <div className="lg:w-80">
                <div className="bg-white rounded-sm shadow-xl p-6">
                  <div className="h-40 bg-parchment-100 rounded-sm flex items-center justify-center mb-5">
                    <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-md">
                      <Play className="w-6 h-6 text-catalyst-500 ml-1" />
                    </div>
                  </div>
                  <div className="mb-5">
                    <span className="font-display text-3xl text-ink-900">{course.is_free ? 'Free' : `$${course.price}`}</span>
                  </div>
                  <Link href={`/checkout/${course.id}`} className="btn-primary w-full text-center block mb-3">
                    {course.is_free ? 'Enroll Now — Free' : 'Enroll Now'}
                  </Link>
                  <Link href={`/courses/${course.id}/learn`} className="btn-outline w-full text-center block">
                    Preview Course
                  </Link>
                  <p className="font-body text-xs text-ink-400 text-center mt-4">30-day satisfaction guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              {/* What you'll learn */}
              <div className="card">
                <h2 className="font-display text-section text-ink-900 mb-5">What You&apos;ll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.what_you_learn.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-foundation-600 mt-0.5 flex-shrink-0" />
                      <span className="font-body text-sm text-ink-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum */}
              <div>
                <h2 className="font-display text-section text-ink-900 mb-5">Curriculum</h2>
                {course.sections && course.sections.length > 0 ? (
                  <div className="space-y-2">
                    {course.sections.map(section => (
                      <div key={section.id} className="border border-canvas-300 rounded-sm overflow-hidden">
                        <button onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)} className="w-full flex items-center justify-between p-4 bg-canvas-100 hover:bg-canvas-200 transition-colors">
                          <div className="flex items-center gap-3">
                            {expandedSection === section.id ? <ChevronUp className="w-4 h-4 text-ink-500" /> : <ChevronDown className="w-4 h-4 text-ink-500" />}
                            <span className="font-body text-sm font-medium text-ink-800">{section.name}</span>
                          </div>
                          <span className="font-body text-xs text-ink-400">{section.lessons?.length || 0} lessons</span>
                        </button>
                        {expandedSection === section.id && section.lessons && (
                          <div className="divide-y divide-canvas-200">
                            {section.lessons.map(lesson => (
                              <div key={lesson.id} className="flex items-center justify-between px-4 py-3 pl-12">
                                <div className="flex items-center gap-3">
                                  <Play className="w-3.5 h-3.5 text-ink-400" />
                                  <span className="font-body text-sm text-ink-600">{lesson.name}</span>
                                  {lesson.is_preview && <span className="badge bg-foundation-100 text-foundation-700 text-[10px]">Preview</span>}
                                </div>
                                <span className="font-body text-xs text-ink-400">{lesson.duration_text}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="parchment-card text-center py-10">
                    <BookOpen className="w-8 h-8 text-parchment-500 mx-auto mb-3" />
                    <p className="font-body text-sm text-ink-500">Curriculum details coming soon</p>
                  </div>
                )}
              </div>

              {/* Requirements */}
              <div>
                <h2 className="font-display text-section text-ink-900 mb-5">Requirements</h2>
                <ul className="space-y-2">
                  {course.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-catalyst-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="font-body text-sm text-ink-600">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reviews */}
              <div>
                <h2 className="font-display text-section text-ink-900 mb-5">Reviews</h2>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map(review => (
                      <div key={review.id} className="parchment-card">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 bg-parchment-300 rounded-full flex items-center justify-center">
                            <span className="font-body text-xs font-semibold text-parchment-700">{review.user?.first_name?.[0]}{review.user?.last_name?.[0]}</span>
                          </div>
                          <div>
                            <p className="font-body text-sm font-medium text-ink-800">{review.user?.full_name}</p>
                            <div className="flex items-center gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'star-filled fill-current' : 'star-empty'}`} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="font-body text-sm text-ink-600 leading-relaxed">{review.body}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm text-ink-400">No reviews yet. Be the first!</p>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="font-display text-lg text-ink-900 mb-4">About the Instructor</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-parchment-200 rounded-full flex items-center justify-center">
                    <span className="font-body text-sm font-semibold text-parchment-700">{course.creator?.first_name?.[0]}{course.creator?.last_name?.[0]}</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-ink-800">{course.creator?.full_name}</p>
                    <p className="font-body text-xs text-ink-400">{course.creator?.expertise}</p>
                  </div>
                </div>
                <p className="font-body text-sm text-ink-500 leading-relaxed">{course.creator?.bio}</p>
              </div>

              <div className="card">
                <h3 className="font-display text-lg text-ink-900 mb-4">Course Info</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-ink-500 flex items-center gap-2"><Clock className="w-4 h-4" /> Duration</span>
                    <span className="font-body text-sm text-ink-800">{course.duration_total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-ink-500 flex items-center gap-2"><BookOpen className="w-4 h-4" /> Lessons</span>
                    <span className="font-body text-sm text-ink-800">{course.lesson_count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-ink-500 flex items-center gap-2"><Users className="w-4 h-4" /> Students</span>
                    <span className="font-body text-sm text-ink-800">{course.enrollment_count.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-ink-500 flex items-center gap-2"><Award className="w-4 h-4" /> Level</span>
                    <span className="font-body text-sm text-ink-800 capitalize">{course.level}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
