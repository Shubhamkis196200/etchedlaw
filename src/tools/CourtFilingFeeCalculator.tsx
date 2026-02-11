import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { US_STATES } from '../utils/helpers'

const feeData: Record<string, Record<string, string>> = {
  'Civil Complaint': { California: '$435-$450', 'New York': '$210-$305', Texas: '$250-$350', Florida: '$300-$400', Illinois: '$200-$337', Pennsylvania: '$100-$300', Ohio: '$150-$350', Georgia: '$200-$300', default: '$100-$400' },
  'Divorce Petition': { California: '$435-$450', 'New York': '$210', Texas: '$250-$350', Florida: '$301-$409', Illinois: '$289-$337', Pennsylvania: '$200-$350', default: '$100-$400' },
  'Small Claims': { California: '$30-$75', 'New York': '$15-$20', Texas: '$35-$54', Florida: '$55-$300', Illinois: '$40-$75', default: '$15-$150' },
  'Probate': { California: '$435-$450', 'New York': '$210-$1250', Texas: '$250-$350', Florida: '$235-$400', default: '$100-$500' },
  'Guardianship': { California: '$435', 'New York': '$210', Texas: '$250', Florida: '$235-$400', default: '$100-$400' },
  'Name Change': { California: '$435', 'New York': '$65', Texas: '$250-$350', Florida: '$401', Illinois: '$219-$337', default: '$50-$400' },
  'Restraining Order': { California: '$0 (free)', 'New York': '$0 (free)', Texas: '$0 (free)', Florida: '$0 (free)', default: '$0 (free in most states)' },
  'Bankruptcy Ch. 7': { California: '$338', 'New York': '$338', Texas: '$338', Florida: '$338', default: '$338 (federal)' },
  'Bankruptcy Ch. 13': { California: '$313', 'New York': '$313', Texas: '$313', Florida: '$313', default: '$313 (federal)' },
  'Appeal': { California: '$775', 'New York': '$315-$650', Texas: '$205', Florida: '$300', default: '$200-$800' },
}

export default function CourtFilingFeeCalculator() {
  const [state, setState] = useState('California')
  const [caseType, setCaseType] = useState('Civil Complaint')

  const fee = feeData[caseType]?.[state] || feeData[caseType]?.default || 'Varies'

  return (
    <ToolLayout title="Court Filing Fee Calculator" description="Calculate court filing fees for various case types across different jurisdictions.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">State</label><select className="select-field" value={state} onChange={e => setState(e.target.value)}>{US_STATES.map(s => <option key={s}>{s}</option>)}</select></div>
          <div><label className="label">Case Type</label><select className="select-field" value={caseType} onChange={e => setCaseType(e.target.value)}>{Object.keys(feeData).map(t => <option key={t}>{t}</option>)}</select></div>
        </div>
        <div>
          <div className="card border-l-4 border-l-gold">
            <h3 className="font-bold text-navy font-heading text-lg mb-4">Filing Fee Estimate</h3>
            <div className="text-center py-6">
              <div className="text-3xl font-bold text-gold font-heading">{fee}</div>
              <div className="text-gray-600 mt-2">{caseType} in {state}</div>
            </div>
          </div>
          <div className="card mt-4 bg-ivory">
            <h4 className="font-bold text-navy mb-2">All Case Types — {state}</h4>
            <div className="space-y-1">{Object.keys(feeData).map(ct => (
              <div key={ct} className="flex justify-between text-sm py-1 border-b last:border-0">
                <span>{ct}</span><span className="font-bold text-navy">{feeData[ct][state] || feeData[ct].default}</span>
              </div>
            ))}</div>
          </div>
          <div className="card mt-4 bg-amber-50 text-sm">
            <p><strong>Fee Waiver:</strong> If you cannot afford filing fees, you may qualify for a fee waiver. Ask the court clerk for a fee waiver application (often called "In Forma Pauperis").</p>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
