export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-border text-slate-300',
    gold: 'bg-gold/20 text-gold border border-gold/30',
    green: 'bg-green-900/40 text-green-400 border border-green-700/40',
    red: 'bg-red-900/40 text-red-400 border border-red-700/40',
  }
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
