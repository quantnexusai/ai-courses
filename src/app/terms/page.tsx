import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200 pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <span className="data-label text-ink-400 mb-4 block">Legal</span>
          <h1 className="font-display text-hero-sm text-ink-900 mb-4">Terms of Service</h1>
          <p className="font-body text-sm text-ink-400 mb-12">Last updated: February 2026</p>
          <div className="space-y-8 font-body text-ink-600 leading-relaxed">
            <section><h2 className="font-display text-xl text-ink-900 mb-3">1. Acceptance of Terms</h2><p>By using AI Courses, you agree to these terms. The platform serves students, instructors, and administrators.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">2. User Roles</h2><p>Students may enroll in courses and leave reviews. Instructors may create and sell courses. Administrators manage the platform. Users may transition between roles as applicable.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">3. Course Content</h2><p>Instructors retain ownership of their course content. By publishing on AI Courses, instructors grant the platform a license to display and distribute the content to enrolled students.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">4. Payments & Fees</h2><p>A platform commission is deducted from each course sale. The current rate is set by the platform administrator. Instructors receive the remaining balance after the commission.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">5. Course Approval</h2><p>All courses must be reviewed and approved by a platform administrator before becoming publicly visible. We reserve the right to reject or remove courses that do not meet quality standards.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">6. AI-Generated Content</h2><p>AI recommendations are for informational purposes. They do not constitute professional advice. The platform is not responsible for decisions made based on AI outputs.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">7. Refunds</h2><p>Students may request a refund within 30 days of purchase if they have completed less than 30% of the course content.</p></section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
