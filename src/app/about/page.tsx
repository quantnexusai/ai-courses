import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { BookOpen, Users, Brain, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200">
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <span className="data-label text-catalyst-600 mb-4 block">Our Philosophy</span>
              <h1 className="font-display text-hero text-ink-900 mb-6 leading-tight">Education as<br />Ennoblement</h1>
              <p className="font-body text-lg text-ink-500 max-w-xl mx-auto leading-relaxed">
                We treat every learner not as a &ldquo;customer&rdquo; or &ldquo;user,&rdquo; but as a Protégé.
                Every interaction is designed to make the act of learning feel like a luxury —
                a quiet, deliberate investment in the self.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-20 px-6 bg-parchment-50">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal>
              <h2 className="font-display text-hero-sm text-ink-900 text-center mb-14">The Modern Lyceum</h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: <BookOpen className="w-7 h-7" />, title: 'Curated Excellence', desc: 'Every course is reviewed and verified before publication. Quality is not negotiable — we maintain standards so our protégés can trust every lesson.' },
                { icon: <Brain className="w-7 h-7" />, title: 'AI-Guided Learning', desc: 'Claude AI provides personalized recommendations and learning path guidance, adapting to each student\'s pace and goals.' },
                { icon: <Users className="w-7 h-7" />, title: 'Direct Mentorship', desc: 'Students can message instructors directly, building the kind of mentor-protégé relationships that transform careers.' },
                { icon: <Award className="w-7 h-7" />, title: 'Purposeful Design', desc: 'Our interface is never busy. It is a silent partner in the pursuit of mastery — warm, focused, and unhurried.' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="parchment-card">
                    <div className="text-foundation-600 mb-4">{item.icon}</div>
                    <h3 className="font-display text-xl text-ink-900 mb-3">{item.title}</h3>
                    <p className="font-body text-sm text-ink-500 leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <span className="data-label text-foundation-600 mb-4 block">Our Story</span>
              <h2 className="font-display text-hero-sm text-ink-900 mb-8">Built for the Deliberate Learner</h2>
              <div className="space-y-6 font-body text-ink-600 leading-relaxed">
                <p>AI Courses emerged from a simple observation: the best learning experiences feel less like scrolling through a feed and more like sitting in a master&apos;s study.</p>
                <p>We asked: what if an education platform felt more like an athenaeum than a marketplace? What if the interface itself encouraged focus, patience, and deep engagement?</p>
                <p>The result is a lyceum for the digital age. A space where artificial intelligence works quietly alongside human expertise, where courses are crafted with the care of a master class, and where every student is treated as a protégé worthy of the finest instruction.</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-20 px-6 bg-foundation-600">
          <div className="max-w-2xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="font-display text-hero-sm text-white mb-4">Begin Your Journey</h2>
              <p className="font-body text-foundation-200 mb-8">Join a community of protégés who believe in purposeful, deliberate learning.</p>
              <a href="/login" className="btn-primary bg-white text-foundation-700 hover:bg-canvas-100 inline-block">Create Account</a>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
