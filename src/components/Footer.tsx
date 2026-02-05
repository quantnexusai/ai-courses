import Link from 'next/link'
import { BookOpen } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-400 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-foundation-600 rounded-sm flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-xl text-canvas-200">AI Courses</span>
            </Link>
            <p className="font-body text-sm text-ink-500 leading-relaxed">
              The Modern Lyceum — where every interaction is designed to make learning feel like a quiet, deliberate investment in the self.
            </p>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold text-canvas-300 mb-4">Platform</h4>
            <div className="space-y-2">
              <Link href="/courses" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Explore Courses</Link>
              <Link href="/instructor" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Teach on AI Courses</Link>
              <Link href="/about" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">About Us</Link>
              <Link href="/contact" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold text-canvas-300 mb-4">Resources</h4>
            <div className="space-y-2">
              <Link href="/dashboard" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Student Dashboard</Link>
              <Link href="/instructor" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Instructor Portal</Link>
              <Link href="/login" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Sign In</Link>
            </div>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold text-canvas-300 mb-4">Legal</h4>
            <div className="space-y-2">
              <Link href="/privacy" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="block font-body text-sm text-ink-500 hover:text-canvas-300 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-ink-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-ink-600">&copy; {new Date().getFullYear()} AI Courses. Open source under MIT License.</p>
          <p className="font-body text-xs text-ink-600 italic">&ldquo;Education as Ennoblement&rdquo;</p>
        </div>
      </div>
    </footer>
  )
}
