import Badge from '../ui/Badge'
import { MapPin, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function TaskCard({ task }) {
  return (
    <Link
      to={`/tasks/${task.id}`}
      className="block bg-surface border border-border rounded-xl p-5 hover:border-gold/40 transition-colors"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-slate-100 line-clamp-2">{task.title}</h3>
        <Badge variant="gold">{task.status}</Badge>
      </div>
      <p className="text-slate-400 text-sm line-clamp-2 mb-4">{task.description}</p>
      <div className="flex items-center gap-4 text-sm text-slate-500">
        {task.location_city && (
          <span className="flex items-center gap-1">
            <MapPin size={13} /> {task.location_suburb ? `${task.location_suburb}, ` : ''}{task.location_city}
          </span>
        )}
        {task.budget && (
          <span className="flex items-center gap-1 text-gold font-semibold">
            <DollarSign size={13} /> {task.budget}
          </span>
        )}
      </div>
    </Link>
  )
}
