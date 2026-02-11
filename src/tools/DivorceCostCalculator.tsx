import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

export default function DivorceCostCalculator() {
  const [f, setF] = useState({ type: 'uncontested', children: false, property: 'low', state: 'California', mediation: false })
  const u = (k: string, v: any) => setF({...f, [k]: v})

  const costs = {
    uncontested: { attorney: [500, 2500], filing: [200, 450], misc: [100, 300] },
    contested: { attorney: [5000, 30000], filing: [200, 450], misc: [500, 2000] },
    collaborative: { attorney: [3000, 15000], filing: [200, 450], misc: [300, 1000] },
  }
  const t = costs[f.type as keyof typeof costs]
  const childAdd = f.children ? [2000, 8000] : [0, 0]
  const propMult = f.property === 'low' ? 1 : f.property === 'medium' ? 1.5 : 2.5
  const medCost = f.mediation ? [2000, 8000] : [0, 0]

  const low = Math.round((t.attorney[0] + t.filing[0] + t.misc[0] + childAdd[0] + medCost[0]) * propMult)
  const high = Math.round((t.attorney[1] + t.filing[1] + t.misc[1] + childAdd[1] + medCost[1]) * propMult)

  return (
    <ToolLayout title="Divorce Cost Calculator" description="Estimate total divorce costs including attorney fees, filing fees, and mediation.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Type of Divorce</label><select className="select-field" value={f.type} onChange={e => u('type', e.target.value)}><option value="uncontested">Uncontested (Mutual Agreement)</option><option value="contested">Contested (Disputes)</option><option value="collaborative">Collaborative</option></select></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.children as boolean} onChange={e => u('children', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Involves Children (custody/support)</span></label>
          <div><label className="label">Property/Asset Complexity</label><select className="select-field" value={f.property} onChange={e => u('property', e.target.value)}><option value="low">Low (minimal assets)</option><option value="medium">Medium (home, retirement accounts)</option><option value="high">High (businesses, multiple properties)</option></select></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.mediation as boolean} onChange={e => u('mediation', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Include Mediation</span></label>
        </div>
        <div>
          <div className="card border-l-4 border-l-gold">
            <h3 className="font-bold text-navy font-heading text-lg mb-4">Estimated Total Cost</h3>
            <div className="text-center py-6">
              <div className="text-3xl font-bold text-gold font-heading">${low.toLocaleString()} — ${high.toLocaleString()}</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b"><span>Attorney Fees</span><span>${(t.attorney[0]*propMult).toLocaleString()} — ${(t.attorney[1]*propMult).toLocaleString()}</span></div>
              <div className="flex justify-between py-1 border-b"><span>Court Filing Fees</span><span>${t.filing[0]} — ${t.filing[1]}</span></div>
              {f.children && <div className="flex justify-between py-1 border-b"><span>Child Custody/Support</span><span>+$2,000 — $8,000</span></div>}
              {f.mediation && <div className="flex justify-between py-1 border-b"><span>Mediation</span><span>+$2,000 — $8,000</span></div>}
              <div className="flex justify-between py-1"><span>Other Costs</span><span>${t.misc[0]} — ${t.misc[1]}</span></div>
            </div>
          </div>
          <div className="card mt-4 bg-ivory text-sm">
            <h4 className="font-bold text-navy mb-2">💡 Tips to Reduce Costs</h4>
            <ul className="space-y-1 list-disc pl-5">
              <li>Consider mediation instead of litigation</li>
              <li>Agree on as many issues as possible beforehand</li>
              <li>Organize all financial documents in advance</li>
              <li>Consider a collaborative divorce process</li>
              <li>Some states offer simplified divorce for no-child, low-asset cases</li>
            </ul>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
