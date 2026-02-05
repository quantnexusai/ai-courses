'use client'

import { useState } from 'react'
import { demoCategories, demoSubCategories } from '@/lib/demo-data'
import { Save, Loader2, PlusCircle, Trash2 } from 'lucide-react'

export default function CreateCoursePage() {
  const [name, setName] = useState('')
  const [headline, setHeadline] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [isFree, setIsFree] = useState(false)
  const [categoryId, setCategoryId] = useState('')
  const [subcategoryId, setSubcategoryId] = useState('')
  const [level, setLevel] = useState('beginner')
  const [requirements, setRequirements] = useState([''])
  const [whatYouLearn, setWhatYouLearn] = useState([''])
  const [sections, setSections] = useState([{ name: '', lessons: [{ name: '', duration: '' }] }])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const subcategories = demoSubCategories.filter(s => s.category_id === categoryId)

  const addRequirement = () => setRequirements([...requirements, ''])
  const removeRequirement = (i: number) => setRequirements(requirements.filter((_, idx) => idx !== i))
  const updateRequirement = (i: number, v: string) => setRequirements(requirements.map((r, idx) => idx === i ? v : r))

  const addWhatYouLearn = () => setWhatYouLearn([...whatYouLearn, ''])
  const removeWhatYouLearn = (i: number) => setWhatYouLearn(whatYouLearn.filter((_, idx) => idx !== i))
  const updateWhatYouLearn = (i: number, v: string) => setWhatYouLearn(whatYouLearn.map((r, idx) => idx === i ? v : r))

  const addSection = () => setSections([...sections, { name: '', lessons: [{ name: '', duration: '' }] }])
  const addLesson = (sectionIdx: number) => {
    const updated = [...sections]
    updated[sectionIdx].lessons.push({ name: '', duration: '' })
    setSections(updated)
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1500))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Create Course</h1>
      <p className="font-body text-ink-400 mb-8">Craft a new learning experience for your protégés</p>

      <div className="space-y-8">
        {/* Basic Info */}
        <div className="card">
          <h2 className="font-display text-section text-ink-900 mb-5">Course Details</h2>
          <div className="space-y-4">
            <div>
              <label className="data-label mb-1.5 block">Course Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="e.g., Introduction to Machine Learning" />
            </div>
            <div>
              <label className="data-label mb-1.5 block">Headline</label>
              <input type="text" value={headline} onChange={(e) => setHeadline(e.target.value)} className="input" placeholder="A compelling one-line description" />
            </div>
            <div>
              <label className="data-label mb-1.5 block">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="input h-32 resize-none" placeholder="Detailed course description..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="data-label mb-1.5 block">Category</label>
                <select value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setSubcategoryId('') }} className="input">
                  <option value="">Select category</option>
                  {demoCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="data-label mb-1.5 block">Subcategory</label>
                <select value={subcategoryId} onChange={(e) => setSubcategoryId(e.target.value)} className="input" disabled={!categoryId}>
                  <option value="">Select subcategory</option>
                  {subcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="data-label mb-1.5 block">Level</label>
                <select value={level} onChange={(e) => setLevel(e.target.value)} className="input">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="data-label mb-1.5 block">Price ($)</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="input" placeholder="0.00" disabled={isFree} min="0" step="0.01" />
              </div>
              <div className="flex items-end pb-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isFree} onChange={(e) => setIsFree(e.target.checked)} className="w-4 h-4 accent-foundation-600" />
                  <span className="font-body text-sm text-ink-600">Free course</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="card">
          <h2 className="font-display text-section text-ink-900 mb-5">Requirements</h2>
          <div className="space-y-2">
            {requirements.map((req, i) => (
              <div key={i} className="flex gap-2">
                <input type="text" value={req} onChange={(e) => updateRequirement(i, e.target.value)} className="input flex-1" placeholder="e.g., Basic Python knowledge" />
                {requirements.length > 1 && (
                  <button onClick={() => removeRequirement(i)} className="p-3 text-ink-400 hover:text-catalyst-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                )}
              </div>
            ))}
            <button onClick={addRequirement} className="font-body text-sm text-foundation-600 hover:text-foundation-700 flex items-center gap-1 mt-2 transition-colors">
              <PlusCircle className="w-3.5 h-3.5" /> Add requirement
            </button>
          </div>
        </div>

        {/* What you'll learn */}
        <div className="card">
          <h2 className="font-display text-section text-ink-900 mb-5">What Students Will Learn</h2>
          <div className="space-y-2">
            {whatYouLearn.map((item, i) => (
              <div key={i} className="flex gap-2">
                <input type="text" value={item} onChange={(e) => updateWhatYouLearn(i, e.target.value)} className="input flex-1" placeholder="e.g., Build predictive models" />
                {whatYouLearn.length > 1 && (
                  <button onClick={() => removeWhatYouLearn(i)} className="p-3 text-ink-400 hover:text-catalyst-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                )}
              </div>
            ))}
            <button onClick={addWhatYouLearn} className="font-body text-sm text-foundation-600 hover:text-foundation-700 flex items-center gap-1 mt-2 transition-colors">
              <PlusCircle className="w-3.5 h-3.5" /> Add learning outcome
            </button>
          </div>
        </div>

        {/* Curriculum */}
        <div className="card">
          <h2 className="font-display text-section text-ink-900 mb-5">Curriculum</h2>
          <div className="space-y-6">
            {sections.map((section, si) => (
              <div key={si} className="border border-canvas-300 rounded-sm p-4">
                <label className="data-label mb-1.5 block">Section {si + 1}</label>
                <input type="text" value={section.name} onChange={(e) => { const u = [...sections]; u[si].name = e.target.value; setSections(u) }} className="input mb-3" placeholder="Section name" />
                <div className="pl-4 space-y-2">
                  {section.lessons.map((lesson, li) => (
                    <div key={li} className="flex gap-2">
                      <input type="text" value={lesson.name} onChange={(e) => { const u = [...sections]; u[si].lessons[li].name = e.target.value; setSections(u) }} className="input flex-1" placeholder="Lesson name" />
                      <input type="text" value={lesson.duration} onChange={(e) => { const u = [...sections]; u[si].lessons[li].duration = e.target.value; setSections(u) }} className="input w-24" placeholder="12:00" />
                    </div>
                  ))}
                  <button onClick={() => addLesson(si)} className="font-body text-sm text-foundation-600 hover:text-foundation-700 flex items-center gap-1 transition-colors">
                    <PlusCircle className="w-3.5 h-3.5" /> Add lesson
                  </button>
                </div>
              </div>
            ))}
            <button onClick={addSection} className="btn-outline flex items-center gap-2 w-full justify-center">
              <PlusCircle className="w-4 h-4" /> Add Section
            </button>
          </div>
        </div>

        {/* Save */}
        <div className="flex items-center gap-4">
          <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saved ? 'Saved!' : 'Save as Draft'}
          </button>
          <button className="btn-foundation flex items-center gap-2">
            Submit for Review
          </button>
          {saved && <span className="font-body text-sm text-foundation-600">Course saved successfully</span>}
        </div>
      </div>
    </div>
  )
}
