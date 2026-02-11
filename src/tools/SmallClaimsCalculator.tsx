import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { US_STATES } from '../utils/helpers'

const stateData: Record<string, { limit: number; fee: string; statute: string }> = {
  Alabama: { limit: 6000, fee: '$57-$307', statute: '6 years' }, Alaska: { limit: 10000, fee: '$75-$150', statute: '3 years' },
  Arizona: { limit: 3500, fee: '$16-$56', statute: '3 years' }, Arkansas: { limit: 5000, fee: '$30-$65', statute: '5 years' },
  California: { limit: 10000, fee: '$30-$75', statute: '2 years' }, Colorado: { limit: 7500, fee: '$31-$55', statute: '2 years' },
  Connecticut: { limit: 5000, fee: '$30-$80', statute: '2 years' }, Delaware: { limit: 15000, fee: '$35-$50', statute: '2 years' },
  Florida: { limit: 8000, fee: '$55-$300', statute: '4 years' }, Georgia: { limit: 15000, fee: '$45-$55', statute: '2 years' },
  Hawaii: { limit: 5000, fee: '$35-$100', statute: '2 years' }, Idaho: { limit: 5000, fee: '$14-$69', statute: '2 years' },
  Illinois: { limit: 10000, fee: '$40-$75', statute: '2 years' }, Indiana: { limit: 8000, fee: '$35-$85', statute: '2 years' },
  Iowa: { limit: 6500, fee: '$50-$95', statute: '2 years' }, Kansas: { limit: 4000, fee: '$27.50-$67.50', statute: '2 years' },
  Kentucky: { limit: 2500, fee: '$25-$50', statute: '1 year' }, Louisiana: { limit: 5000, fee: '$35-$90', statute: '1 year' },
  Maine: { limit: 6000, fee: '$50-$80', statute: '6 years' }, Maryland: { limit: 5000, fee: '$34-$39', statute: '3 years' },
  Massachusetts: { limit: 7000, fee: '$40-$150', statute: '3 years' }, Michigan: { limit: 6500, fee: '$30-$70', statute: '3 years' },
  Minnesota: { limit: 15000, fee: '$55-$75', statute: '2 years' }, Mississippi: { limit: 3500, fee: '$28-$63', statute: '3 years' },
  Missouri: { limit: 5000, fee: '$20-$50', statute: '5 years' }, Montana: { limit: 7000, fee: '$10-$30', statute: '3 years' },
  Nebraska: { limit: 3600, fee: '$26-$50', statute: '4 years' }, Nevada: { limit: 10000, fee: '$36-$78', statute: '2 years' },
  'New Hampshire': { limit: 10000, fee: '$55-$115', statute: '3 years' }, 'New Jersey': { limit: 5000, fee: '$15-$35', statute: '2 years' },
  'New Mexico': { limit: 10000, fee: '$25-$80', statute: '3 years' }, 'New York': { limit: 10000, fee: '$15-$20', statute: '3 years' },
  'North Carolina': { limit: 10000, fee: '$30-$96', statute: '3 years' }, 'North Dakota': { limit: 15000, fee: '$10-$35', statute: '6 years' },
  Ohio: { limit: 6000, fee: '$40-$75', statute: '2 years' }, Oklahoma: { limit: 10000, fee: '$31-$58', statute: '2 years' },
  Oregon: { limit: 10000, fee: '$35-$53', statute: '2 years' }, Pennsylvania: { limit: 12000, fee: '$45-$100', statute: '2 years' },
  'Rhode Island': { limit: 2500, fee: '$30-$80', statute: '10 years' }, 'South Carolina': { limit: 7500, fee: '$40-$80', statute: '3 years' },
  'South Dakota': { limit: 12000, fee: '$25-$40', statute: '3 years' }, Tennessee: { limit: 25000, fee: '$50-$125', statute: '1 year' },
  Texas: { limit: 20000, fee: '$35-$54', statute: '2 years' }, Utah: { limit: 11000, fee: '$60-$185', statute: '4 years' },
  Vermont: { limit: 5000, fee: '$30-$75', statute: '3 years' }, Virginia: { limit: 5000, fee: '$46-$63', statute: '2 years' },
  Washington: { limit: 10000, fee: '$14-$29', statute: '3 years' }, 'West Virginia': { limit: 10000, fee: '$15-$45', statute: '2 years' },
  Wisconsin: { limit: 10000, fee: '$40-$94.50', statute: '3 years' }, Wyoming: { limit: 6000, fee: '$10-$20', statute: '4 years' },
}

export default function SmallClaimsCalculator() {
  const [state, setState] = useState('California')
  const [amount, setAmount] = useState('')

  const data = stateData[state]
  const amt = parseFloat(amount) || 0

  return (
    <ToolLayout title="Small Claims Court Calculator" description="Calculate small claims court limits, filing fees, and procedures by state.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">State</label><select className="select-field" value={state} onChange={e => setState(e.target.value)}>{US_STATES.map(s => <option key={s}>{s}</option>)}</select></div>
          <div><label className="label">Claim Amount ($)</label><input className="input-field" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="5000" /></div>
        </div>

        {data && (
          <div className="space-y-4">
            <div className="card border-l-4 border-l-navy">
              <h3 className="font-bold text-navy font-heading text-lg mb-4">{state} Small Claims Court</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Maximum Claim Limit</span><span className="font-bold text-navy">${data.limit.toLocaleString()}</span></div>
                <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Filing Fee Range</span><span className="font-bold text-navy">{data.fee}</span></div>
                <div className="flex justify-between py-2 border-b"><span className="text-gray-600">Statute of Limitations</span><span className="font-bold text-navy">{data.statute}</span></div>
                {amt > 0 && (
                  <div className={`flex justify-between py-2 border-b ${amt > data.limit ? 'text-red-600' : 'text-green-600'}`}>
                    <span>Your Claim Status</span>
                    <span className="font-bold">{amt > data.limit ? `❌ Exceeds limit by $${(amt - data.limit).toLocaleString()}` : '✅ Within small claims limit'}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="card bg-ivory">
              <h4 className="font-bold text-navy mb-2">General Procedure</h4>
              <ol className="text-sm text-gray-700 space-y-1 list-decimal pl-5">
                <li>Fill out claim forms at your local courthouse or online</li>
                <li>Pay the filing fee</li>
                <li>Serve the defendant (certified mail or process server)</li>
                <li>Attend the hearing (usually 30-70 days after filing)</li>
                <li>Present your evidence to the judge</li>
                <li>Receive judgment (often the same day)</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
