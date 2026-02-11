import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

export default function PatentTimelineCalculator() {
  const [f, setF] = useState({ type: 'utility', filing: 'nonprovisional', filingDate: '', expedited: false })
  const u = (k: string, v: any) => setF({...f, [k]: v})

  const fd = f.filingDate ? new Date(f.filingDate) : null
  const addMonths = (d: Date, m: number) => { const r = new Date(d); r.setMonth(r.getMonth() + m); return r.toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) }

  const timelines = fd ? {
    utility: f.filing === 'provisional' ? [
      { event: 'Provisional Application Filed', date: fd.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), note: 'Establishes priority date' },
      { event: 'Deadline: File Non-Provisional', date: addMonths(fd, 12), note: 'Must file within 12 months or lose priority' },
      { event: 'First Office Action (est.)', date: addMonths(fd, 24), note: '12-18 months after non-provisional filing' },
      { event: 'Response Due', date: addMonths(fd, 27), note: '3 months from Office Action (extendable)' },
      { event: 'Estimated Approval', date: addMonths(fd, f.expedited ? 24 : 36), note: f.expedited ? 'Track One prioritized examination' : 'Standard timeline' },
      { event: 'Patent Expiration', date: addMonths(fd, 252), note: '20 years from non-provisional filing' },
    ] : [
      { event: 'Non-Provisional Filed', date: fd.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), note: 'Application enters examination queue' },
      { event: 'First Office Action (est.)', date: addMonths(fd, f.expedited ? 6 : 18), note: f.expedited ? 'Prioritized (Track One)' : 'Standard examination' },
      { event: 'Response Due', date: addMonths(fd, f.expedited ? 9 : 21), note: '3 months (extendable to 6)' },
      { event: 'Estimated Approval', date: addMonths(fd, f.expedited ? 12 : 24), note: 'Average 22-24 months' },
      { event: 'Patent Expiration', date: addMonths(fd, 240), note: '20 years from filing date' },
    ],
    design: [
      { event: 'Design Patent Filed', date: fd.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), note: '' },
      { event: 'First Office Action (est.)', date: addMonths(fd, f.expedited ? 4 : 14), note: 'Average 12-16 months' },
      { event: 'Estimated Approval', date: addMonths(fd, f.expedited ? 8 : 20), note: '' },
      { event: 'Patent Expiration', date: addMonths(fd, 180), note: '15 years from grant date' },
    ],
    plant: [
      { event: 'Plant Patent Filed', date: fd.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), note: '' },
      { event: 'First Office Action (est.)', date: addMonths(fd, 18), note: '' },
      { event: 'Estimated Approval', date: addMonths(fd, 30), note: '' },
      { event: 'Patent Expiration', date: addMonths(fd, 240), note: '20 years from filing' },
    ],
  }[f.type] : null

  const costs = { utility: { filing: f.expedited ? '$1,600 + $1,000 Track One' : '$1,600', search: '$700', exam: '$800', issue: '$1,200', total: f.expedited ? '$5,300' : '$4,300' }, design: { filing: '$760', search: '$160', exam: '$600', issue: '$700', total: '$2,220' }, plant: { filing: '$1,160', search: '$420', exam: '$660', issue: '$920', total: '$3,160' } }
  const c = costs[f.type as keyof typeof costs]

  return (
    <ToolLayout title="Patent Timeline Calculator" description="Calculate patent application timelines, deadlines, and estimated approval dates.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Patent Type</label><select className="select-field" value={f.type} onChange={e => u('type', e.target.value)}><option value="utility">Utility Patent</option><option value="design">Design Patent</option><option value="plant">Plant Patent</option></select></div>
          {f.type === 'utility' && <div><label className="label">Filing Type</label><select className="select-field" value={f.filing} onChange={e => u('filing', e.target.value)}><option value="provisional">Provisional Application</option><option value="nonprovisional">Non-Provisional Application</option></select></div>}
          <div><label className="label">Filing Date</label><input className="input-field" type="date" value={f.filingDate} onChange={e => u('filingDate', e.target.value)} /></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.expedited as boolean} onChange={e => u('expedited', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Expedited/Track One Examination</span></label>
        </div>
        <div>
          {timelines && (
            <div className="card border-l-4 border-l-gold mb-4">
              <h3 className="font-bold text-navy font-heading text-lg mb-4">Estimated Timeline</h3>
              <div className="space-y-4">
                {timelines.map((t, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-3 h-3 mt-1.5 rounded-full bg-gold shrink-0" />
                    <div>
                      <div className="font-bold text-navy text-sm">{t.event}</div>
                      <div className="text-gold font-semibold text-sm">{t.date}</div>
                      {t.note && <div className="text-xs text-gray-500">{t.note}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="card bg-navy text-white">
            <h3 className="text-lg font-bold font-heading text-gold mb-3">💰 USPTO Fees (Small Entity)</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between py-1 border-b border-white/20"><span>Filing Fee</span><span>{c.filing}</span></div>
              <div className="flex justify-between py-1 border-b border-white/20"><span>Search Fee</span><span>{c.search}</span></div>
              <div className="flex justify-between py-1 border-b border-white/20"><span>Examination Fee</span><span>{c.exam}</span></div>
              <div className="flex justify-between py-1 border-b border-white/20"><span>Issue Fee</span><span>{c.issue}</span></div>
              <div className="flex justify-between py-1 font-bold text-gold"><span>Estimated Total</span><span>{c.total}</span></div>
            </div>
            <p className="text-xs text-gray-400 mt-2">Micro entities pay 50% of listed fees. Large entities pay 2x.</p>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
