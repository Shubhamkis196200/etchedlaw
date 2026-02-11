import { Link, useLocation } from 'react-router-dom'

export default function Breadcrumbs() {
  const location = useLocation()
  if (location.pathname === '/') return null

  const segments = location.pathname.split('/').filter(Boolean)
  const crumbs = segments.map((seg, i) => ({
    label: seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    path: '/' + segments.slice(0, i + 1).join('/')
  }))

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link to="/" className="hover:text-gold">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1">
            <span className="mx-1">/</span>
            {i === crumbs.length - 1 ? (
              <span className="text-navy font-medium">{c.label}</span>
            ) : (
              <Link to={c.path} className="hover:text-gold">{c.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
