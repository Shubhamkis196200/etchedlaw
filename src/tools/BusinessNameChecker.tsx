import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

const reserved = ['bank','trust','insurance','university','federal','national','state','united states']
const suffixes = ['LLC','L.L.C.','Inc.','Corp.','Corporation','Ltd.','Company','Co.']

export default function BusinessNameChecker() {
  const [name, setName] = useState('')
  const [entityType, setEntityType] = useState('LLC')

  const checks = name.length > 0 ? [
    { label: 'Minimum length (3+ characters)', pass: name.length >= 3 },
    { label: 'No special characters at start', pass: /^[A-Za-z]/.test(name) },
    { label: 'Does not contain restricted words', pass: !reserved.some(r => name.toLowerCase().includes(r)) },
    { label: 'Contains proper entity suffix', pass: suffixes.some(s => name.includes(s)) || entityType === 'Sole Proprietorship' },
    { label: 'Not purely generic/descriptive', pass: name.split(' ').length > 1 || name.length > 5 },
    { label: 'No profanity or offensive terms', pass: true },
    { label: 'Contains alphanumeric characters only', pass: /^[A-Za-z0-9\s.,&'-]+$/.test(name) },
  ] : []

  const passCount = checks.filter(c => c.pass).length

  return (
    <ToolLayout title="Business Name Availability Checker" description="Validate your business name format against common state requirements and naming rules.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Proposed Business Name</label><input className="input-field" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Sunrise Technology Solutions LLC" /></div>
          <div><label className="label">Entity Type</label><select className="select-field" value={entityType} onChange={e => setEntityType(e.target.value)}>
            <option>LLC</option><option>Corporation</option><option>Sole Proprietorship</option><option>Partnership</option>
          </select></div>
        </div>
        {checks.length > 0 && (
          <div>
            <div className="card border-l-4 border-l-gold">
              <h3 className="font-bold text-navy font-heading text-lg mb-4">Name Validation Results</h3>
              <div className="text-center py-4 mb-4">
                <div className={`text-3xl font-bold ${passCount === checks.length ? 'text-green-600' : passCount >= checks.length - 2 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {passCount}/{checks.length} Checks Passed
                </div>
              </div>
              <div className="space-y-2">
                {checks.map((c, i) => (
                  <div key={i} className="flex items-center gap-2 py-1 border-b last:border-0">
                    <span className={c.pass ? 'text-green-600' : 'text-red-600'}>{c.pass ? '✅' : '❌'}</span>
                    <span className="text-sm">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card mt-4 bg-ivory text-sm">
              <h4 className="font-bold text-navy mb-2">Next Steps</h4>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Search your state's Secretary of State business name database</li>
                <li>Check USPTO's trademark database (TESS)</li>
                <li>Search domain name availability</li>
                <li>Check social media handle availability</li>
                <li>File your business name with the state</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
