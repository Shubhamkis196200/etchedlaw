import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { US_STATES } from '../utils/helpers'

const data: Record<string, Record<string, number>> = {
  'Personal Injury': { Alabama: 2, Alaska: 2, Arizona: 2, Arkansas: 3, California: 2, Colorado: 2, Connecticut: 2, Delaware: 2, Florida: 4, Georgia: 2, Hawaii: 2, Idaho: 2, Illinois: 2, Indiana: 2, Iowa: 2, Kansas: 2, Kentucky: 1, Louisiana: 1, Maine: 6, Maryland: 3, Massachusetts: 3, Michigan: 3, Minnesota: 2, Mississippi: 3, Missouri: 5, Montana: 3, Nebraska: 4, Nevada: 2, 'New Hampshire': 3, 'New Jersey': 2, 'New Mexico': 3, 'New York': 3, 'North Carolina': 3, 'North Dakota': 6, Ohio: 2, Oklahoma: 2, Oregon: 2, Pennsylvania: 2, 'Rhode Island': 3, 'South Carolina': 3, 'South Dakota': 3, Tennessee: 1, Texas: 2, Utah: 4, Vermont: 3, Virginia: 2, Washington: 3, 'West Virginia': 2, Wisconsin: 3, Wyoming: 4 },
  'Contract (Written)': { Alabama: 6, Alaska: 3, Arizona: 6, Arkansas: 5, California: 4, Colorado: 6, Connecticut: 6, Delaware: 3, Florida: 5, Georgia: 6, Hawaii: 6, Idaho: 5, Illinois: 10, Indiana: 6, Iowa: 10, Kansas: 5, Kentucky: 15, Louisiana: 10, Maine: 6, Maryland: 3, Massachusetts: 6, Michigan: 6, Minnesota: 6, Mississippi: 3, Missouri: 10, Montana: 8, Nebraska: 5, Nevada: 6, 'New Hampshire': 3, 'New Jersey': 6, 'New Mexico': 6, 'New York': 6, 'North Carolina': 3, 'North Dakota': 6, Ohio: 8, Oklahoma: 5, Oregon: 6, Pennsylvania: 4, 'Rhode Island': 10, 'South Carolina': 3, 'South Dakota': 6, Tennessee: 6, Texas: 4, Utah: 6, Vermont: 6, Virginia: 5, Washington: 6, 'West Virginia': 10, Wisconsin: 6, Wyoming: 10 },
  'Property Damage': { Alabama: 6, Alaska: 6, Arizona: 2, Arkansas: 3, California: 3, Colorado: 2, Connecticut: 2, Delaware: 2, Florida: 4, Georgia: 4, Hawaii: 2, Idaho: 3, Illinois: 5, Indiana: 2, Iowa: 5, Kansas: 2, Kentucky: 2, Louisiana: 1, Maine: 6, Maryland: 3, Massachusetts: 3, Michigan: 3, Minnesota: 6, Mississippi: 3, Missouri: 5, Montana: 2, Nebraska: 4, Nevada: 3, 'New Hampshire': 3, 'New Jersey': 6, 'New Mexico': 4, 'New York': 3, 'North Carolina': 3, 'North Dakota': 6, Ohio: 2, Oklahoma: 2, Oregon: 6, Pennsylvania: 2, 'Rhode Island': 10, 'South Carolina': 3, 'South Dakota': 6, Tennessee: 3, Texas: 2, Utah: 3, Vermont: 3, Virginia: 5, Washington: 3, 'West Virginia': 2, Wisconsin: 6, Wyoming: 4 },
  'Medical Malpractice': { Alabama: 2, Alaska: 2, Arizona: 2, Arkansas: 2, California: 3, Colorado: 2, Connecticut: 2, Delaware: 2, Florida: 2, Georgia: 2, Hawaii: 2, Idaho: 2, Illinois: 2, Indiana: 2, Iowa: 2, Kansas: 2, Kentucky: 1, Louisiana: 1, Maine: 3, Maryland: 3, Massachusetts: 3, Michigan: 2, Minnesota: 4, Mississippi: 2, Missouri: 2, Montana: 3, Nebraska: 2, Nevada: 3, 'New Hampshire': 2, 'New Jersey': 2, 'New Mexico': 3, 'New York': 2.5, 'North Carolina': 3, 'North Dakota': 2, Ohio: 1, Oklahoma: 2, Oregon: 2, Pennsylvania: 2, 'Rhode Island': 3, 'South Carolina': 3, 'South Dakota': 2, Tennessee: 1, Texas: 2, Utah: 2, Vermont: 3, Virginia: 2, Washington: 3, 'West Virginia': 2, Wisconsin: 3, Wyoming: 2 },
  'Fraud': { Alabama: 2, Alaska: 2, Arizona: 3, Arkansas: 5, California: 3, Colorado: 3, Connecticut: 3, Delaware: 3, Florida: 4, Georgia: 4, Hawaii: 6, Idaho: 4, Illinois: 5, Indiana: 6, Iowa: 5, Kansas: 2, Kentucky: 5, Louisiana: 1, Maine: 6, Maryland: 3, Massachusetts: 3, Michigan: 6, Minnesota: 6, Mississippi: 3, Missouri: 5, Montana: 2, Nebraska: 4, Nevada: 3, 'New Hampshire': 3, 'New Jersey': 6, 'New Mexico': 4, 'New York': 6, 'North Carolina': 3, 'North Dakota': 6, Ohio: 4, Oklahoma: 2, Oregon: 2, Pennsylvania: 2, 'Rhode Island': 10, 'South Carolina': 3, 'South Dakota': 6, Tennessee: 3, Texas: 4, Utah: 3, Vermont: 6, Virginia: 2, Washington: 3, 'West Virginia': 2, Wisconsin: 6, Wyoming: 8 },
}

const caseTypes = Object.keys(data)

export default function StatuteOfLimitations() {
  const [state, setState] = useState('California')
  const [caseType, setCaseType] = useState('Personal Injury')

  const years = data[caseType]?.[state]

  return (
    <ToolLayout title="Statute of Limitations Lookup" description="Look up the statute of limitations by state and case type for civil matters.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">State</label><select className="select-field" value={state} onChange={e => setState(e.target.value)}>{US_STATES.map(s => <option key={s}>{s}</option>)}</select></div>
          <div><label className="label">Case Type</label><select className="select-field" value={caseType} onChange={e => setCaseType(e.target.value)}>{caseTypes.map(t => <option key={t}>{t}</option>)}</select></div>
        </div>
        <div>
          <div className="card border-l-4 border-l-gold">
            <h3 className="font-bold text-navy font-heading text-lg mb-4">Statute of Limitations</h3>
            <div className="text-center py-6">
              <div className="text-5xl font-bold text-gold font-heading">{years}</div>
              <div className="text-gray-600 mt-2 text-lg">Year{years !== 1 ? 's' : ''}</div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>State:</strong> {state}</p>
              <p><strong>Case Type:</strong> {caseType}</p>
              <p className="text-xs text-gray-500 mt-4">⚠️ Statutes of limitations can be complex. Exceptions may apply including discovery rules, tolling for minors, and equitable tolling. Consult an attorney for your specific situation.</p>
            </div>
          </div>
          <div className="card mt-4 bg-ivory">
            <h4 className="font-bold text-navy mb-2">All Case Types in {state}</h4>
            <div className="space-y-1">
              {caseTypes.map(ct => (
                <div key={ct} className="flex justify-between text-sm py-1 border-b last:border-0">
                  <span>{ct}</span><span className="font-bold text-navy">{data[ct][state]} year{data[ct][state] !== 1 ? 's' : ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
