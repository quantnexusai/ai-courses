'use client'

import { useState } from 'react'
import { demoPlatformConfig } from '@/lib/demo-data'
import { Save, Loader2 } from 'lucide-react'

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState(demoPlatformConfig.site_name)
  const [siteDescription, setSiteDescription] = useState(demoPlatformConfig.site_description)
  const [platformFee, setPlatformFee] = useState(demoPlatformConfig.platform_fee)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    setSaving(false)
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Settings</h1>
      <p className="font-body text-ink-400 mb-8">Platform configuration</p>

      <div className="card">
        <h2 className="font-display text-section text-ink-900 mb-6">Site Configuration</h2>
        <div className="space-y-5">
          <div>
            <label className="data-label mb-1.5 block">Site Name</label>
            <input type="text" value={siteName} onChange={(e) => setSiteName(e.target.value)} className="input" />
          </div>
          <div>
            <label className="data-label mb-1.5 block">Site Description</label>
            <input type="text" value={siteDescription} onChange={(e) => setSiteDescription(e.target.value)} className="input" />
          </div>
          <div>
            <label className="data-label mb-1.5 block">Platform Commission</label>
            <div className="flex items-center gap-2">
              <input type="number" value={platformFee} onChange={(e) => setPlatformFee(Number(e.target.value))} className="input w-24" min={0} max={100} />
              <span className="font-body text-sm text-ink-500">%</span>
            </div>
            <span className="font-body text-xs text-ink-400 mt-1 block">Commission charged on each course sale</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-canvas-300">
          <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}
