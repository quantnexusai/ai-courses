'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { demoCourses, demoCategories } from '@/lib/demo-data'
import { Star, Play, ArrowRight, BookOpen, Users, Brain, Award, ChevronLeft, ChevronRight } from 'lucide-react'

function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 px-6 bg-canvas-200 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 right-20 w-96 h-96 border border-foundation-600 rounded-full" />
        <div className="absolute bottom-10 left-10 w-64 h-64 border border-catalyst-500 rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="animate-fade-rise">
          <span className="data-label text-foundation-600 mb-4 block">The Modern Lyceum</span>
          <h1 className="font-display text-hero text-ink-900 mb-6 max-w-4xl leading-tight">
            Where Mastery<br />Begins
          </h1>
          <p className="font-body text-lg text-ink-500 max-w-xl mb-10 leading-relaxed">
            Discover courses crafted by experts, powered by AI. Learn at your own pace
            in an environment designed for deep, purposeful study.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/courses" className="btn-primary flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Explore Courses
            </Link>
            <Link href="/about" className="btn-secondary flex items-center gap-2">
              Our Philosophy
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedCoursesSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const featured = demoCourses.filter(c => c.status === 'verified')

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const cardWidth = 344 // 320px card + 24px gap
    scrollRef.current.scrollBy({ left: direction === 'right' ? cardWidth : -cardWidth, behavior: 'smooth' })
  }

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="data-label text-catalyst-600 mb-2 block">Featured</span>
              <h2 className="font-display text-hero-sm text-ink-900">The Athenaeum</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => scroll('left')} className="p-2 border border-canvas-300 rounded-sm hover:bg-canvas-100 transition-colors">
                <ChevronLeft className="w-4 h-4 text-ink-600" />
              </button>
              <button onClick={() => scroll('right')} className="p-2 border border-canvas-300 rounded-sm hover:bg-canvas-100 transition-colors">
                <ChevronRight className="w-4 h-4 text-ink-600" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div ref={scrollRef} className="film-strip gap-6 pb-4">
          {featured.map((course) => (
            <Link href={`/courses/${course.id}`} key={course.id} className="w-[320px]">
              <div className="course-card group">
                <div className="relative h-44 bg-parchment-100 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-parchment-200/50 to-parchment-300/30" />
                  <div className="relative text-center px-6">
                    <span className="font-display text-lg text-ink-700">{course.name}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center course-card-play transition-all duration-300">
                    <Play className="w-3.5 h-3.5 text-ink-500 ml-0.5" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-body text-xs text-ink-400 mb-1">{course.creator?.full_name}</p>
                  <h3 className="font-display text-lg text-ink-900 mb-2 leading-snug">{course.name}</h3>
                  <p className="font-body text-sm text-ink-500 mb-3 line-clamp-2">{course.headline}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(course.rating) ? 'star-filled fill-current' : 'star-empty'}`} />
                      ))}
                    </div>
                    <span className="font-body text-xs text-ink-500">{course.rating} ({course.review_count})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl text-ink-900">
                      {course.is_free ? 'Free' : `$${course.price}`}
                    </span>
                    <span className="font-body text-xs text-ink-400">{course.enrollment_count.toLocaleString()} students</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  const iconMap: Record<string, React.ReactNode> = {
    Brain: <Brain className="w-6 h-6" />,
    Code: <BookOpen className="w-6 h-6" />,
    Palette: <Award className="w-6 h-6" />,
    BarChart3: <Users className="w-6 h-6" />,
    Briefcase: <BookOpen className="w-6 h-6" />,
    Camera: <Play className="w-6 h-6" />,
  }

  return (
    <section className="py-20 px-6 bg-canvas-200">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="data-label text-foundation-600 mb-2 block">Disciplines</span>
            <h2 className="font-display text-hero-sm text-ink-900 mb-3">Explore by Subject</h2>
            <p className="font-body text-ink-500 max-w-lg mx-auto">
              Every great journey begins with choosing your discipline. Find yours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {demoCategories.map((cat, i) => (
            <ScrollReveal key={cat.id} delay={i * 80}>
              <Link href={`/courses?category=${cat.slug}`} className="block">
                <div className="parchment-card text-center hover:border-catalyst-400 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 mx-auto mb-3 bg-foundation-100 rounded-full flex items-center justify-center text-foundation-600">
                    {iconMap[cat.icon || 'BookOpen']}
                  </div>
                  <h3 className="font-body text-sm font-medium text-ink-800">{cat.name}</h3>
                  <p className="font-body text-xs text-ink-400 mt-1">{cat.course_count} courses</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AdvantagesSection() {
  const advantages = [
    { icon: <Brain className="w-7 h-7" />, title: 'AI-Powered Learning', desc: 'Claude AI provides personalized course recommendations and learning path guidance tailored to your goals.' },
    { icon: <BookOpen className="w-7 h-7" />, title: 'Expert Instructors', desc: 'Every course is crafted by practitioners with real-world expertise. Quality over quantity, always.' },
    { icon: <Users className="w-7 h-7" />, title: 'Direct Mentorship', desc: 'Message instructors directly. Ask questions, get feedback, and build meaningful learning relationships.' },
    { icon: <Award className="w-7 h-7" />, title: 'Curated Catalog', desc: 'Every course is reviewed and verified before publication. We maintain standards so you can trust the content.' },
  ]

  return (
    <section className="py-20 px-6 bg-ink-900">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="data-label text-catalyst-400 mb-2 block">Why AI Courses</span>
            <h2 className="font-display text-hero-sm text-canvas-100 mb-3">Education as Ennoblement</h2>
            <p className="font-body text-ink-400 max-w-lg mx-auto">
              We treat every learner as a protégé. The interface is never busy — it is
              a silent partner in the pursuit of mastery.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {advantages.map((adv, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="p-8 border border-ink-800 rounded-sm hover:border-catalyst-600/40 transition-all duration-300">
                <div className="text-catalyst-500 mb-4">{adv.icon}</div>
                <h3 className="font-display text-xl text-canvas-100 mb-2">{adv.title}</h3>
                <p className="font-body text-sm text-ink-400 leading-relaxed">{adv.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const testimonials = [
    { name: 'James Park', role: 'Software Engineer', text: 'The ML Fundamentals course changed how I approach problem-solving. Eleanor has a rare ability to make complex mathematics feel intuitive.' },
    { name: 'Amara Osei', role: 'Product Designer', text: 'The UX Masterclass gave me frameworks I use daily. The portfolio project alone was worth more than my bootcamp.' },
    { name: 'Leo Bianchi', role: 'Data Analyst', text: 'Clean interface, thoughtful curriculum design, and instructors who genuinely care. This is what online education should be.' },
  ]

  return (
    <section className="py-20 px-6 bg-parchment-50">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="data-label text-parchment-600 mb-2 block">Testimonials</span>
            <h2 className="font-display text-hero-sm text-ink-900">From Our Protégés</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="parchment-card">
                <p className="font-body text-sm text-ink-600 leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-parchment-300 rounded-full flex items-center justify-center">
                    <span className="font-body text-xs font-semibold text-parchment-700">{t.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-ink-800">{t.name}</p>
                    <p className="font-body text-xs text-ink-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-24 px-6 bg-foundation-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-80 h-80 border border-white rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-60 h-60 border border-white rounded-full translate-y-1/3 -translate-x-1/4" />
      </div>
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <ScrollReveal>
          <h2 className="font-display text-hero-md text-white mb-4">Begin Your Journey</h2>
          <p className="font-body text-foundation-200 mb-8 max-w-md mx-auto">
            Join thousands of protégés who have chosen deliberate, purposeful learning.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/login" className="btn-primary bg-white text-foundation-700 hover:bg-canvas-100">
              Create Account
            </Link>
            <Link href="/courses" className="btn-secondary border-foundation-400 text-white hover:bg-foundation-500 hover:border-foundation-300">
              Browse Courses
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturedCoursesSection />
        <CategoriesSection />
        <AdvantagesSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
