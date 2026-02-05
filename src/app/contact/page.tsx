'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Send, Loader2, Mail, MessageSquare } from 'lucide-react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-canvas-200 pt-32 pb-20">
        <div className="max-w-2xl mx-auto px-6">
          <span className="data-label text-catalyst-600 mb-4 block">Get in Touch</span>
          <h1 className="font-display text-hero-sm text-ink-900 mb-4">Contact Us</h1>
          <p className="font-body text-ink-500 mb-10">Have a question or need assistance? We&apos;re here to help.</p>

          {sent ? (
            <div className="card text-center py-16">
              <Mail className="w-10 h-10 text-foundation-600 mx-auto mb-4" />
              <h2 className="font-display text-2xl text-ink-900 mb-3">Message Sent</h2>
              <p className="font-body text-ink-500">Thank you for reaching out. We&apos;ll respond within 48 hours.</p>
            </div>
          ) : (
            <div className="card">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="data-label mb-1.5 block">Name</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input" required /></div>
                  <div><label className="data-label mb-1.5 block">Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" required /></div>
                </div>
                <div><label className="data-label mb-1.5 block">Subject</label><input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className="input" required /></div>
                <div><label className="data-label mb-1.5 block">Message</label><textarea value={message} onChange={(e) => setMessage(e.target.value)} className="input h-32 resize-none" required /></div>
                <button type="submit" disabled={sending} className="btn-primary flex items-center gap-2">
                  {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Send Message
                </button>
              </form>
            </div>
          )}

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="parchment-card text-center">
              <Mail className="w-5 h-5 text-parchment-600 mx-auto mb-2" />
              <p className="font-body text-sm font-medium text-ink-800">Email</p>
              <p className="font-body text-xs text-ink-400">support@aicourses.com</p>
            </div>
            <div className="parchment-card text-center">
              <MessageSquare className="w-5 h-5 text-parchment-600 mx-auto mb-2" />
              <p className="font-body text-sm font-medium text-ink-800">Response Time</p>
              <p className="font-body text-xs text-ink-400">Within 48 hours</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
