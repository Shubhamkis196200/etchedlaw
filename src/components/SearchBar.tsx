import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toolsData } from '../data/tools'

export default function SearchBar() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const results = q.length > 1
    ? toolsData.filter(t => t.name.toLowerCase().includes(q.toLowerCase()) || t.description.toLowerCase().includes(q.toLowerCase())).slice(0, 6)
    : []

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search tools..."
        value={q}
        onChange={e => { setQ(e.target.value); setOpen(true) }}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        className="w-40 lg:w-56 px-3 py-1.5 rounded-md bg-navy-light text-white placeholder-gray-400 text-sm border border-navy-light focus:border-gold outline-none"
      />
      {open && results.length > 0 && (
        <div className="absolute top-full mt-1 w-72 bg-white rounded-lg shadow-xl border z-50 max-h-80 overflow-y-auto">
          {results.map(t => (
            <button key={t.slug} onClick={() => { navigate(`/tools/${t.slug}`); setQ(''); setOpen(false) }}
              className="w-full text-left px-4 py-3 hover:bg-ivory border-b last:border-0 transition-colors">
              <div className="font-medium text-navy text-sm">{t.name}</div>
              <div className="text-xs text-gray-500 truncate">{t.description}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
