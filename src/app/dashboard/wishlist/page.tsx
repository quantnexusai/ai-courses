'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { demoCourses } from '@/lib/demo-data'
import { Heart, Star, ArrowRight } from 'lucide-react'

export default function WishlistPage() {
  const { profile } = useAuth()
  const wishlistCourses = demoCourses.filter(c => profile?.wishlist.includes(c.id))

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Wishlist</h1>
      <p className="font-body text-ink-400 mb-8">Courses you&apos;ve saved for later</p>

      {wishlistCourses.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {wishlistCourses.map(course => (
            <Link href={`/courses/${course.id}`} key={course.id}>
              <div className="course-card group">
                <div className="h-36 bg-parchment-100 flex items-center justify-center relative">
                  <span className="font-display text-sm text-ink-700 px-4 text-center">{course.name}</span>
                  <Heart className="absolute top-3 right-3 w-4 h-4 text-catalyst-500 fill-current" />
                </div>
                <div className="p-4">
                  <p className="font-body text-xs text-ink-400 mb-1">{course.creator?.full_name}</p>
                  <h3 className="font-body text-sm font-medium text-ink-800 mb-2">{course.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'star-filled fill-current' : 'star-empty'}`} />
                      ))}
                    </div>
                    <span className="font-body text-xs text-ink-400">{course.rating}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg text-ink-900">{course.is_free ? 'Free' : `$${course.price}`}</span>
                    <ArrowRight className="w-4 h-4 text-ink-300 group-hover:text-catalyst-500 transition-colors" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="parchment-card text-center py-16">
          <Heart className="w-10 h-10 text-parchment-500 mx-auto mb-4" />
          <h3 className="font-display text-xl text-ink-900 mb-2">Wishlist is empty</h3>
          <p className="font-body text-sm text-ink-500 mb-6">Save courses that interest you for later.</p>
          <Link href="/courses" className="btn-primary inline-block">Explore Courses</Link>
        </div>
      )}
    </div>
  )
}
