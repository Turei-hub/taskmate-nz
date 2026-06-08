import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-20 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <span className="text-gold font-bold font-mono">TaskMate NZ</span>
        <div className="flex gap-6">
          <Link to="/tasks" className="hover:text-gold transition-colors">Browse Tasks</Link>
          <Link to="/post-task" className="hover:text-gold transition-colors">Post a Task</Link>
          <Link to="/auth" className="hover:text-gold transition-colors">Sign In</Link>
        </div>
        <span>© {new Date().getFullYear()} TaskMate NZ. Built for Kiwis.</span>
      </div>
    </footer>
  )
}
