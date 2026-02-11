import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

export default function ChildSupportEstimator() {
  const [f, setF] = useState({ incomeA: '', incomeB: '', children: '1', custody: '50', state: 'California', healthIns: '', childcare: '' })
  const u = (k: string, v: string) => setF({...f, [k]: v})

  const incA = parseFloat(f.incomeA) || 0
  const incB = parseFloat(f.incomeB) || 0
  const combined = incA + incB
  const kids = parseInt(f.children) || 1
  const custodyPct = parseInt(f.custody) || 50
  const health = parseFloat(f.healthIns) || 0
  const care = parseFloat(f.childcare) || 0

  // Simplified income shares model
  const pctByKids: Record<number, number> = { 1: 0.20, 2: 0.28, 3: 0.33, 4: 0.37, 5: 0.40 }
  const basePct = pctByKids[Math.min(kids, 5)] || 0.20
  const baseObligation = (combined / 12) * basePct
  const shareA = combined > 0 ? incA / combined : 0.5
  const custodyAdj = Math.max(0, (custodyPct - 50) / 50)
  const monthlyA = Math.round(baseObligation * shareA * (1 + custodyAdj) + (health + care) * shareA)
  const monthlyB = Math.round(baseObligation * (1 - shareA) * (1 - custodyAdj) + (health + care) * (1 - shareA))

  return (
    <ToolLayout title="Child Support Estimator" description="Estimate child support payments based on income, custody split, and number of children.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Parent A Annual Gross Income ($)</label><input className="input-field" type="number" value={f.incomeA} onChange={e => u('incomeA', e.target.value)} placeholder="60000" /></div>
          <div><label className="label">Parent B Annual Gross Income ($)</label><input className="input-field" type="number" value={f.incomeB} onChange={e => u('incomeB', e.target.value)} placeholder="40000" /></div>
          <div><label className="label">Number of Children</label><select className="select-field" value={f.children} onChange={e => u('children', e.target.value)}>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}</select></div>
          <div><label className="label">Parent A Custody Time (%)</label><input className="input-field" type="range" min="0" max="100" value={f.custody} onChange={e => u('custody', e.target.value)} /><div className="flex justify-between text-xs text-gray-500"><span>Parent B: {100-custodyPct}%</span><span>Parent A: {custodyPct}%</span></div></div>
          <div><label className="label">Monthly Health Insurance for Children ($)</label><input className="input-field" type="number" value={f.healthIns} onChange={e => u('healthIns', e.target.value)} placeholder="200" /></div>
          <div><label className="label">Monthly Childcare Costs ($)</label><input className="input-field" type="number" value={f.childcare} onChange={e => u('childcare', e.target.value)} placeholder="500" /></div>
        </div>
        <div>
          {combined > 0 && (
            <>
              <div className="card border-l-4 border-l-gold mb-4">
                <h3 className="font-bold text-navy font-heading text-lg mb-4">Estimated Monthly Support</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="py-4 bg-navy/5 rounded-lg">
                    <div className="text-2xl font-bold text-gold">${monthlyA.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Parent A's obligation</div>
                  </div>
                  <div className="py-4 bg-navy/5 rounded-lg">
                    <div className="text-2xl font-bold text-gold">${monthlyB.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Parent B's obligation</div>
                  </div>
                </div>
                <div className="mt-4 space-y-1 text-sm">
                  <div className="flex justify-between py-1 border-b"><span>Combined monthly income</span><span className="font-bold">${Math.round(combined/12).toLocaleString()}</span></div>
                  <div className="flex justify-between py-1 border-b"><span>Parent A income share</span><span className="font-bold">{Math.round(shareA*100)}%</span></div>
                  <div className="flex justify-between py-1 border-b"><span>Base support obligation</span><span className="font-bold">${Math.round(baseObligation).toLocaleString()}/mo</span></div>
                  <div className="flex justify-between py-1"><span>Annual estimate</span><span className="font-bold">${(Math.max(monthlyA, monthlyB) * 12).toLocaleString()}/yr</span></div>
                </div>
              </div>
              <div className="legal-disclaimer">⚠️ This is a simplified estimate using the income shares model. Actual child support is calculated using your state's specific formula and may consider additional factors. Consult a family law attorney for accurate calculations.</div>
            </>
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
