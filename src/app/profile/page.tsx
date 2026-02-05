'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import { Save, Loader2, User, BookOpen, Award } from 'lucide-react'

export default function ProfilePage() {
  const { profile, updateProfile, isDemo } = useAuth()
  const [firstName, setFirstName] = useState(profile?.first_name || '')
  const [lastName, setLastName] = useState(profile?.last_name || '')
  const [bio, setBio] = useState(profile?.bio || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await updateProfile({ first_name: firstName, last_name: lastName, full_name: `${firstName} ${lastName}`, bio })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!profile) return null

  return (
    <>
      {isDemo && <DemoBanner />}
      <Header />
      <main className="min-h-screen bg-canvas-200 pt-24 pb-20">
        <div className="max-w-2xl mx-auto px-6">
          <h1 className="font-display text-hero-sm text-ink-900 mb-2">Profile</h1>
          <p className="font-body text-sm text-ink-400 mb-10">Manage your account details</p>

          <div className="card mb-6">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 bg-parchment-200 rounded-full flex items-center justify-center">
                <User className="w-7 h-7 text-parchment-600" />
              </div>
              <div>
                <h2 className="font-display text-2xl text-ink-900">{profile.full_name}</h2>
                <p className="font-body text-sm text-ink-400">{profile.email}</p>
                <span className={`badge mt-1 ${profile.role === 'admin' ? 'bg-catalyst-100 text-catalyst-700' : profile.role === 'instructor' ? 'badge-verified' : 'badge-draft'}`}>{profile.role}</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="data-label mb-1.5 block">First Name</label><input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input" /></div>
                <div><label className="data-label mb-1.5 block">Last Name</label><input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="input" /></div>
              </div>
              <div><label className="data-label mb-1.5 block">Email</label><input type="email" value={profile.email} disabled className="input opacity-60 cursor-not-allowed" /></div>
              <div><label className="data-label mb-1.5 block">Bio</label><textarea value={bio} onChange={(e) => setBio(e.target.value)} className="input h-24 resize-none" placeholder="Tell us about yourself..." /></div>
            </div>
            <div className="mt-8 pt-6 border-t border-canvas-300 flex items-center gap-3">
              <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {saved ? 'Saved!' : 'Save Changes'}
              </button>
              {saved && <span className="font-body text-sm text-foundation-600">Profile updated</span>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="stat-card text-center">
              <BookOpen className="w-5 h-5 text-foundation-600 mx-auto mb-2" />
              <span className="data-label">Courses Purchased</span>
              <p className="font-display text-2xl text-ink-900 mt-1">{profile.courses_purchased.length}</p>
            </div>
            <div className="stat-card text-center">
              <Award className="w-5 h-5 text-catalyst-500 mx-auto mb-2" />
              <span className="data-label">Member Since</span>
              <p className="font-display text-lg text-ink-900 mt-1">{new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
