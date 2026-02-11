import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'

const caseTypes: Record<string, { low: number; mid: number; high: number; desc: string }> = {
  'Simple Divorce (Uncontested)': { low: 500, mid: 2500, high: 5000, desc: 'No disputes over assets, custody, or support' },
  'Contested Divorce': { low: 5000, mid: 15000, high: 50000, desc: 'Disputes over property, custody, or support' },
  'Personal Injury': { low: 0, mid: 0, high: 0, desc: 'Contingency fee: 33-40% of settlement' },
  'Criminal Defense (Misdemeanor)': { low: 1000, mid: 3000, high: 7500, desc: 'DUI, petty theft, simple assault' },
  'Criminal Defense (Felony)': { low: 5000, mid: 15000, high: 75000, desc: 'Drug charges, assault, white collar crimes' },
  'Bankruptcy (Chapter 7)': { low: 750, mid: 1500, high: 3500, desc: 'Liquidation bankruptcy for individuals' },
  'Bankruptcy (Chapter 13)': { low: 2500, mid: 4000, high: 6000, desc: 'Reorganization bankruptcy with repayment plan' },
  'Business Formation (LLC)': { low: 500, mid: 1500, high: 3000, desc: 'LLC formation, operating agreement, EIN' },
  'Real Estate Closing': { low: 500, mid: 1500, high: 3000, desc: 'Residential real estate transaction' },
  'Estate Planning (Will)': { low: 300, mid: 1000, high: 3000, desc: 'Simple will, healthcare directive, POA' },
  'Estate Planning (Trust)': { low: 1500, mid: 3500, high: 7000, desc: 'Revocable living trust package' },
  'Immigration (Green Card)': { low: 2000, mid: 5000, high: 10000, desc: 'Family-based or employment-based green card' },
  'Small Business Contract Review': { low: 200, mid: 750, high: 2000, desc: 'Review and negotiate a single contract' },
  'Trademark Registration': { low: 750, mid: 2000, high: 5000, desc: 'Federal trademark search and registration' },
  'Landlord-Tenant Dispute': { low: 500, mid: 2000, high: 5000, desc: 'Eviction, deposit disputes, lease issues' },
}

export default function LegalFeeEstimator() {
  const [caseType, setCaseType] = useState('Simple Divorce (Uncontested)')
  const [complexity, setComplexity] = useState('medium')

  const data = caseTypes[caseType]
  const fee = complexity === 'low' ? data.low : complexity === 'medium' ? data.mid : data.high
  const isContingency = caseType === 'Personal Injury'

  return (
    <ToolLayout title="Legal Fee Estimator" description="Estimate attorney fees for common legal matters based on case type and complexity.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Legal Matter Type</label>
            <select className="select-field" value={caseType} onChange={e => setCaseType(e.target.value)}>
              {Object.keys(caseTypes).map(t => <option key={t}>{t}</option>)}
            </select>
            <p className="text-sm text-gray-500 mt-1">{data.desc}</p>
          </div>
          <div><label className="label">Complexity Level</label>
            <select className="select-field" value={complexity} onChange={e => setComplexity(e.target.value)}>
              <option value="low">Low Complexity</option>
              <option value="medium">Medium Complexity</option>
              <option value="high">High Complexity</option>
            </select>
          </div>
        </div>
        <div>
          <div className="card border-l-4 border-l-gold">
            <h3 className="font-bold text-navy font-heading text-lg mb-4">Estimated Attorney Fees</h3>
            {isContingency ? (
              <div className="text-center py-6">
                <div className="text-3xl font-bold text-gold font-heading">33% — 40%</div>
                <div className="text-gray-600 mt-2">of settlement/award (contingency fee)</div>
                <p className="text-sm text-gray-500 mt-4">Most personal injury attorneys work on contingency — you pay nothing upfront and they take a percentage of your recovery.</p>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="text-4xl font-bold text-gold font-heading">${fee.toLocaleString()}</div>
                <div className="text-gray-600 mt-2">Estimated total cost</div>
              </div>
            )}
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b"><span>Low estimate</span><span className="font-bold">{isContingency ? '33%' : `$${data.low.toLocaleString()}`}</span></div>
              <div className="flex justify-between py-1 border-b"><span>Mid estimate</span><span className="font-bold">{isContingency ? '33-40%' : `$${data.mid.toLocaleString()}`}</span></div>
              <div className="flex justify-between py-1"><span>High estimate</span><span className="font-bold">{isContingency ? '40%+' : `$${data.high.toLocaleString()}`}</span></div>
            </div>
          </div>
          <div className="card mt-4 bg-amber-50 border-gold/30 text-sm text-gray-700">
            <p><strong>Note:</strong> These are national averages. Actual fees vary significantly by location, attorney experience, and case specifics. Always get quotes from multiple attorneys. Many offer free initial consultations.</p>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
