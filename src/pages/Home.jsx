import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Footer from '../components/layout/Footer'

const CATEGORIES = [
  { label: 'Handyman', icon: '🔨', slug: 'handyman' },
  { label: 'Gardening', icon: '🌿', slug: 'gardening' },
  { label: 'Cleaning', icon: '🧹', slug: 'cleaning' },
  { label: 'Removals', icon: '📦', slug: 'removals' },
  { label: 'IT & Tech', icon: '💻', slug: 'it-tech' },
  { label: 'Tutoring', icon: '📚', slug: 'tutoring' },
  { label: 'Te Reo & Tikanga', icon: '🪶', slug: 'te-reo-tikanga' },
  { label: 'Photography', icon: '📷', slug: 'photography' },
  { label: 'Delivery', icon: '🚐', slug: 'delivery' },
  { label: 'Trades', icon: '⚡', slug: 'trades' },
]

const STEPS = [
  { step: '01', title: 'Post a Task', desc: 'Describe what you need done, set your budget, and choose a location.' },
  { step: '02', title: 'Get Offers', desc: 'Local Taskers will send you offers. Check their profiles and reviews.' },
  { step: '03', title: 'Get it Done', desc: 'Choose your Tasker, payment is held in escrow, then released when done.' },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-20 pb-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Get it done.{' '}
          <span className="text-gold">Support local.</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto mb-10">
          New Zealand's community skill-sharing platform. Post a task, get offers from trusted locals, and get it sorted.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/post-task">
            <Button variant="primary" className="px-8 py-3 text-base">Post a Task</Button>
          </Link>
          <Link to="/tasks">
            <Button variant="secondary" className="px-8 py-3 text-base">Browse Tasks</Button>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.slug}
              to={`/tasks?category=${cat.slug}`}
              className="flex flex-col items-center gap-3 bg-surface border border-border rounded-xl p-5 hover:border-gold/50 hover:bg-gold/5 transition-all group"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-sm font-medium text-slate-300 group-hover:text-gold text-center transition-colors">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-surface border-y border-border py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-12 text-center">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold font-mono font-bold text-sm">{step}</span>
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
