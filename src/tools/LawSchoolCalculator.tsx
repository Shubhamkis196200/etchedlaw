import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

export default function LawSchoolCalculator() {
  const [gpa, setGpa] = useState('')
  const [lsat, setLsat] = useState('')

  const g = parseFloat(gpa) || 0
  const l = parseInt(lsat) || 0

  // Simple heuristic model based on public data
  const tiers = [
    { name: 'T6 (Yale, Stanford, Harvard, etc.)', gpaMin: 3.85, lsatMin: 174, color: 'text-purple-700' },
    { name: 'T14 (Columbia, NYU, UChicago, etc.)', gpaMin: 3.75, lsatMin: 170, color: 'text-blue-700' },
    { name: 'T30 (UCLA, Vanderbilt, USC, etc.)', gpaMin: 3.6, lsatMin: 165, color: 'text-green-700' },
    { name: 'T50 (George Washington, BU, etc.)', gpaMin: 3.4, lsatMin: 160, color: 'text-yellow-700' },
    { name: 'T100', gpaMin: 3.2, lsatMin: 155, color: 'text-orange-700' },
    { name: 'Outside T100', gpaMin: 0, lsatMin: 0, color: 'text-gray-600' },
  ]

  function getChance(gpaMin: number, lsatMin: number): { pct: number; label: string; color: string } {
    if (g === 0 || l === 0) return { pct: 0, label: 'Enter your stats', color: 'gray' }
    const gpaDiff = g - gpaMin
    const lsatDiff = l - lsatMin
    const score = gpaDiff * 30 + lsatDiff * 3

    if (score > 15) return { pct: Math.min(95, 70 + score), label: 'Strong Chance', color: 'green' }
    if (score > 5) return { pct: 55 + score * 2, label: 'Good Chance', color: 'green' }
    if (score > -5) return { pct: 35 + score * 3, label: 'Competitive', color: 'yellow' }
    if (score > -15) return { pct: Math.max(5, 20 + score * 2), label: 'Reach', color: 'orange' }
    return { pct: Math.max(2, 10 + score), label: 'Long Shot', color: 'red' }
  }

  return (
    <ToolLayout title="Law School Admissions Calculator" description="Estimate your chances of admission to law schools based on GPA and LSAT score.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Undergraduate GPA (0.0 — 4.0)</label><input className="input-field" type="number" step="0.01" min="0" max="4.0" value={gpa} onChange={e => setGpa(e.target.value)} placeholder="3.70" /></div>
          <div><label className="label">LSAT Score (120 — 180)</label><input className="input-field" type="number" min="120" max="180" value={lsat} onChange={e => setLsat(e.target.value)} placeholder="170" /></div>
          <div className="card bg-ivory text-sm">
            <h4 className="font-bold text-navy mb-2">📊 LSAT Score Percentiles</h4>
            <div className="space-y-1">
              {[['180','99.9%'],['175','99%'],['170','97%'],['165','92%'],['160','80%'],['155','67%'],['150','44%'],['145','26%']].map(([s,p])=>(
                <div key={s} className="flex justify-between py-0.5"><span>LSAT {s}</span><span className="font-bold">{p}</span></div>
              ))}
            </div>
          </div>
        </div>
        <div>
          {g > 0 && l > 0 && (
            <div className="space-y-3">
              <h3 className="font-bold text-navy font-heading text-lg">Your Admission Chances</h3>
              {tiers.map(t => {
                const ch = getChance(t.gpaMin, t.lsatMin)
                return (
                  <div key={t.name} className="card py-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className={`font-bold text-sm ${t.color}`}>{t.name}</span>
                      <span className={`font-bold text-sm ${ch.color === 'green' ? 'text-green-600' : ch.color === 'yellow' ? 'text-yellow-600' : ch.color === 'orange' ? 'text-orange-600' : 'text-red-600'}`}>{ch.label}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className={`h-3 rounded-full transition-all duration-500 ${ch.color === 'green' ? 'bg-green-500' : ch.color === 'yellow' ? 'bg-yellow-500' : ch.color === 'orange' ? 'bg-orange-500' : 'bg-red-500'}`} style={{ width: `${Math.max(ch.pct, 3)}%` }} />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">~{Math.round(ch.pct)}% estimated chance • Medians: {t.gpaMin}+ GPA, {t.lsatMin}+ LSAT</div>
                  </div>
                )
              })}
              <div className="legal-disclaimer">⚠️ This is a simplified estimate based on GPA and LSAT alone. Actual admissions consider work experience, personal statement, letters of recommendation, diversity factors, and more.</div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
