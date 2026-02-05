'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { demoCourses, demoCategories } from '@/lib/demo-data'
import { Search, Star, Play, Filter, SlidersHorizontal } from 'lucide-react'

export default function CatalogPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all')
  const [sortBy, setSortBy] = useState<'newest' | 'rating' | 'popular'>('popular')
  const [showFilters, setShowFilters] = useState(false)

  const verified = demoCourses.filter(c => c.status === 'verified')

  const filtered = verified
    .filter(c => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.headline.toLowerCase().includes(search.toLowerCase())) return false
      if (category && c.category_id !== category) return false
      if (priceFilter === 'free' && !c.is_free) return false
      if (priceFilter === 'paid' && c.is_free) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      if (sortBy === 'rating') return b.rating - a.rating
      return b.enrollment_count - a.enrollment_count
    })

  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200 pt-20">
        {/* Search header */}
        <div className="bg-white border-b border-canvas-300 py-8 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-hero-sm text-ink-900 mb-4">Explore Courses</h1>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses..." className="input pl-11" />
              </div>
              <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>

            {showFilters && (
              <div className="mt-4 pt-4 border-t border-canvas-300 flex flex-wrap gap-4">
                <div>
                  <label className="data-label mb-1.5 block">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="input w-48">
                    <option value="">All Categories</option>
                    {demoCategories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="data-label mb-1.5 block">Price</label>
                  <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value as 'all' | 'free' | 'paid')} className="input w-36">
                    <option value="all">All</option>
                    <option value="free">Free</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>
                <div>
                  <label className="data-label mb-1.5 block">Sort By</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'newest' | 'rating' | 'popular')} className="input w-40">
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          <p className="font-body text-sm text-ink-500 mb-6">{filtered.length} course{filtered.length !== 1 ? 's' : ''} found</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(course => (
              <Link href={`/courses/${course.id}`} key={course.id}>
                <div className="course-card group">
                  <div className="relative h-40 bg-parchment-100 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-parchment-200/50 to-parchment-300/30" />
                    <div className="relative text-center px-6">
                      <span className="font-display text-base text-ink-700">{course.name}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center course-card-play transition-all duration-300">
                      <Play className="w-3.5 h-3.5 text-ink-500 ml-0.5" />
                    </div>
                    {course.is_free && (
                      <span className="absolute top-3 left-3 badge-free">Free</span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="font-body text-xs text-ink-400 mb-1">{course.creator?.full_name}</p>
                    <h3 className="font-display text-lg text-ink-900 mb-1.5 leading-snug">{course.name}</h3>
                    <p className="font-body text-sm text-ink-500 mb-3 line-clamp-2">{course.headline}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'star-filled fill-current' : 'star-empty'}`} />
                        ))}
                      </div>
                      <span className="font-body text-xs text-ink-500">{course.rating} ({course.review_count})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl text-ink-900">{course.is_free ? 'Free' : `$${course.price}`}</span>
                      <div className="flex items-center gap-1">
                        <span className="font-body text-xs text-ink-400">{course.level}</span>
                        <span className="font-body text-xs text-ink-300">·</span>
                        <span className="font-body text-xs text-ink-400">{course.duration_total}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
