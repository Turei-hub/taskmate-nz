export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer'
  const variants = {
    primary: 'bg-gold text-dark hover:brightness-110',
    secondary: 'border border-gold text-gold hover:bg-gold hover:text-dark',
    ghost: 'text-slate-300 hover:text-gold',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
