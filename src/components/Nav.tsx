import { Link } from '../App.tsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  return (
    <nav className="flex items-center gap-6 border-b border-slate-200 px-6 py-4">
      <span className="font-semibold text-slate-900">Mindpath Tech</span>
      <div className="flex items-center gap-4">
        {links.map(({ to, label }) => (
          <Link key={to} to={to} className="text-slate-600 hover:text-slate-900">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}