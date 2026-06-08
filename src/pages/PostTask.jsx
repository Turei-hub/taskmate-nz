import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Button from '../components/ui/Button'
import Footer from '../components/layout/Footer'

const CATEGORIES = [
  { label: 'Handyman', slug: 'handyman' },
  { label: 'Gardening', slug: 'gardening' },
  { label: 'Cleaning', slug: 'cleaning' },
  { label: 'Removals', slug: 'removals' },
  { label: 'IT & Tech', slug: 'it-tech' },
  { label: 'Tutoring', slug: 'tutoring' },
  { label: 'Te Reo & Tikanga', slug: 'te-reo-tikanga' },
  { label: 'Photography', slug: 'photography' },
  { label: 'Delivery', slug: 'delivery' },
  { label: 'Trades', slug: 'trades' },
]

export default function PostTask() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', budget: '', location_suburb: '', location_city: '', category: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setError('You must be signed in to post a task.'); setLoading(false); return }
    const { data, error: err } = await supabase.from('tasks').insert({
      poster_id: user.id,
      title: form.title,
      description: form.description,
      budget: form.budget ? parseFloat(form.budget) : null,
      location_suburb: form.location_suburb,
      location_city: form.location_city,
    }).select().single()
    if (err) { setError(err.message); setLoading(false); return }
    navigate(`/tasks/${data.id}`)
  }

  const field = 'bg-dark border border-border rounded-lg px-4 py-3 text-slate-100 w-full focus:outline-none focus:border-gold/60 text-sm'

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-white mb-8">Post a Task</h1>
        <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-xl p-6 flex flex-col gap-5">
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Task Title *</label>
            <input required className={field} placeholder="e.g. Help moving couch to second floor" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description *</label>
            <textarea required rows={4} className={field} placeholder="Describe what needs to be done..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Suburb</label>
              <input className={field} placeholder="e.g. Ponsonby" value={form.location_suburb} onChange={e => setForm(f => ({ ...f, location_suburb: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">City</label>
              <input className={field} placeholder="e.g. Auckland" value={form.location_city} onChange={e => setForm(f => ({ ...f, location_city: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Budget (NZD)</label>
            <input type="number" min="0" step="0.01" className={field} placeholder="e.g. 80" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} />
          </div>
          <Button type="submit" variant="primary" disabled={loading} className="mt-2">
            {loading ? 'Posting...' : 'Post Task'}
          </Button>
        </form>
      </div>
      <Footer />
    </div>
  )
}
