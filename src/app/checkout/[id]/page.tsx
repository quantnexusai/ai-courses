'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { demoCourses, demoPlatformConfig } from '@/lib/demo-data'
import { ShieldCheck, CreditCard, Loader2, ArrowLeft, Star, Clock, BookOpen } from 'lucide-react'

export default function CheckoutPage() {
  const { id } = useParams()
  const router = useRouter()
  const course = demoCourses.find(c => c.id === id)
  const [processing, setProcessing] = useState(false)
  const [completed, setCompleted] = useState(false)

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

  const handlePurchase = async () => {
    setProcessing(true)
    await new Promise(r => setTimeout(r, 2000))
    setProcessing(false)
    setCompleted(true)
  }

  if (completed) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-canvas-200 pt-24 pb-20">
          <div className="max-w-lg mx-auto px-6">
            <div className="capstone">
              <div className="w-16 h-16 mx-auto mb-6 bg-foundation-500/20 rounded-full flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-display text-hero-sm text-white mb-3">Enrollment Complete</h2>
              <p className="font-body text-foundation-200 mb-8">
                Your journey with &ldquo;{course.name}&rdquo; begins now. Welcome, protégé.
              </p>
              <div className="flex gap-3 justify-center">
                <Link href={`/courses/${course.id}/learn`} className="btn-primary bg-white text-foundation-700 hover:bg-canvas-100">
                  Start Learning
                </Link>
                <Link href="/dashboard/courses" className="btn-secondary border-foundation-400 text-white hover:bg-foundation-500">
                  My Courses
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const platformFee = course.is_free ? 0 : (course.price * demoPlatformConfig.platform_fee / 100)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200 pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <Link href={`/courses/${course.id}`} className="inline-flex items-center gap-2 font-body text-sm text-ink-500 hover:text-ink-700 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to course
          </Link>

          <h1 className="font-display text-hero-sm text-ink-900 mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Course summary */}
            <div className="lg:col-span-3">
              <div className="card mb-6">
                <h2 className="font-display text-lg text-ink-900 mb-4">Order Summary</h2>
                <div className="flex gap-4 p-4 bg-canvas-100 rounded-sm">
                  <div className="w-24 h-16 bg-parchment-100 rounded-sm flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-parchment-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-base text-ink-900 mb-1">{course.name}</h3>
                    <p className="font-body text-xs text-ink-400 mb-2">{course.creator?.full_name}</p>
                    <div className="flex items-center gap-3 text-ink-400 font-body text-xs">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-catalyst-500" />{course.rating}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration_total}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.lesson_count} lessons</span>
                    </div>
                  </div>
                </div>
              </div>

              {!course.is_free && (
                <div className="card">
                  <h2 className="font-display text-lg text-ink-900 mb-4">Payment Method</h2>
                  <div className="flex items-center gap-3 p-4 border border-foundation-300 bg-foundation-50 rounded-sm mb-4">
                    <CreditCard className="w-5 h-5 text-foundation-600" />
                    <span className="font-body text-sm text-ink-700">Credit / Debit Card</span>
                    <span className="ml-auto badge-verified">Stripe</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="data-label mb-1.5 block">Card Number</label>
                      <input type="text" placeholder="4242 4242 4242 4242" className="input" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="data-label mb-1.5 block">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="input" />
                      </div>
                      <div>
                        <label className="data-label mb-1.5 block">CVC</label>
                        <input type="text" placeholder="123" className="input" />
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-xs text-ink-400 mt-4 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-foundation-600" />
                    Payments processed securely via Stripe. We never store your card details.
                  </p>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="lg:col-span-2">
              <div className="card sticky top-24">
                <h3 className="font-display text-lg text-ink-900 mb-4">Total</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-ink-500">Course price</span>
                    <span className="font-body text-sm text-ink-800">{course.is_free ? 'Free' : `$${course.price.toFixed(2)}`}</span>
                  </div>
                  {!course.is_free && (
                    <div className="flex justify-between">
                      <span className="font-body text-sm text-ink-500">Platform fee ({demoPlatformConfig.platform_fee}%)</span>
                      <span className="font-body text-sm text-ink-400">included</span>
                    </div>
                  )}
                  <div className="border-t border-canvas-300 pt-3 flex justify-between">
                    <span className="font-body text-sm font-semibold text-ink-800">Total</span>
                    <span className="font-display text-2xl text-ink-900">{course.is_free ? 'Free' : `$${course.price.toFixed(2)}`}</span>
                  </div>
                </div>
                <button onClick={handlePurchase} disabled={processing} className="btn-primary w-full flex items-center justify-center gap-2">
                  {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                  {processing ? 'Processing...' : course.is_free ? 'Enroll Now' : 'Complete Purchase'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
