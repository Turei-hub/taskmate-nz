import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Footer from '../components/layout/Footer'
import { MapPin, DollarSign } from 'lucide-react'

export default function TaskDetail() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('tasks').select('*').eq('id', id).single().then(({ data }) => {
      setTask(data)
      setLoading(false)
    })
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading...</div>
  if (!task) return <div className="min-h-screen flex items-center justify-center text-slate-500">Task not found.</div>

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-surface border border-border rounded-xl p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h1 className="text-2xl font-bold text-white">{task.title}</h1>
            <Badge variant="gold">{task.status}</Badge>
          </div>
          <p className="text-slate-400 leading-relaxed mb-6">{task.description}</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-8">
            {task.location_city && (
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {task.location_suburb ? `${task.location_suburb}, ` : ''}{task.location_city}
              </span>
            )}
            {task.budget && (
              <span className="flex items-center gap-1 text-gold font-semibold">
                <DollarSign size={14} /> {task.budget} NZD
              </span>
            )}
          </div>
          {task.status === 'open' && (
            <Button variant="primary">Make an Offer</Button>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
