import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200 pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <span className="data-label text-ink-400 mb-4 block">Legal</span>
          <h1 className="font-display text-hero-sm text-ink-900 mb-4">Privacy Policy</h1>
          <p className="font-body text-sm text-ink-400 mb-12">Last updated: February 2026</p>
          <div className="space-y-8 font-body text-ink-600 leading-relaxed">
            <section><h2 className="font-display text-xl text-ink-900 mb-3">1. Information We Collect</h2><p>We collect information you provide when creating an account (name, email), course enrollment data, and usage analytics to improve the learning experience.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">2. How We Use Your Information</h2><p>Your data is used to provide the platform, personalize course recommendations via our AI system, process payments, and communicate important updates. We do not sell personal data.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">3. AI and Data Processing</h2><p>Our platform uses Claude AI to provide learning recommendations. Your course progress may be processed to generate personalized suggestions. This data is not used for external AI training.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">4. Payment Security</h2><p>All payment processing is handled by Stripe. We never store credit card details on our servers. All transactions are encrypted and PCI-DSS compliant.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">5. Your Rights</h2><p>You may access, correct, or delete your personal data at any time through your profile settings or by contacting support.</p></section>
            <section><h2 className="font-display text-xl text-ink-900 mb-3">6. Contact</h2><p>For privacy inquiries, contact us at privacy@aicourses.com.</p></section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
