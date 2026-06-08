import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from '../ui/Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-gold font-bold text-xl font-mono tracking-tight">
          TaskMate NZ
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/tasks" className="text-slate-300 hover:text-gold text-sm font-medium transition-colors">
            Browse Tasks
          </Link>
          <Link to="/post-task">
            <Button variant="primary">Post a Task</Button>
          </Link>
          <Link to="/auth">
            <Button variant="secondary">Sign In</Button>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-300 hover:text-gold"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-4 flex flex-col gap-4">
          <Link
            to="/tasks"
            className="text-slate-300 hover:text-gold text-sm font-medium"
            onClick={() => setOpen(false)}
          >
            Browse Tasks
          </Link>
          <Link to="/post-task" onClick={() => setOpen(false)}>
            <Button variant="primary" className="w-full">Post a Task</Button>
          </Link>
          <Link to="/auth" onClick={() => setOpen(false)}>
            <Button variant="secondary" className="w-full">Sign In</Button>
          </Link>
        </div>
      )}
    </nav>
  )
}
