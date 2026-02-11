import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function EvictionNoticeGenerator() {
  const [f, setF] = useState({ landlord: '', tenant: '', property: '', reason: 'nonpayment', amount: '', days: '3', state: 'California', details: '' })
  const u = (k: string, v: string) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  const reasons: Record<string, string> = { nonpayment: 'Non-Payment of Rent', lease_violation: 'Lease Violation', illegal_activity: 'Illegal Activity', holdover: 'Holdover (Expired Lease)', nuisance: 'Nuisance/Disturbance' }

  function generate() {
    const doc = `<h2>NOTICE TO ${f.reason === 'nonpayment' ? 'PAY RENT OR QUIT' : f.reason === 'lease_violation' ? 'CURE OR QUIT' : 'QUIT'}</h2>
<p><strong>Date:</strong> ${today()}</p>
<p><strong>To:</strong> ${f.tenant || '[TENANT NAME]'} and all other occupants</p>
<p><strong>Property:</strong> ${f.property || '[PROPERTY ADDRESS]'}</p>
<p><strong>From:</strong> ${f.landlord || '[LANDLORD NAME]'}</p>
<hr/>

<p>PLEASE TAKE NOTICE that you are hereby required within <strong>${f.days} day(s)</strong> after service of this notice to:</p>

${f.reason === 'nonpayment' ? `
<p><strong>Pay the total amount of rent due: $${f.amount || '0'}</strong></p>
<p>This amount represents unpaid rent as follows:</p>
<ul><li>Rent due: $${f.amount || '0'}</li><li>Late fees (if applicable): $[AMOUNT]</li></ul>
<p>OR vacate and surrender possession of the above-described premises.</p>
<p>Payment may be made to: ${f.landlord || '[LANDLORD]'} at [PAYMENT ADDRESS/METHOD].</p>` : ''}

${f.reason === 'lease_violation' ? `
<p><strong>Cure the following violation(s) of your lease agreement:</strong></p>
<p>${f.details || '[DESCRIBE THE SPECIFIC LEASE VIOLATION]'}</p>
<p>OR vacate and surrender possession of the above-described premises.</p>
<p>This violation must be cured within <strong>${f.days} day(s)</strong> of receipt of this notice.</p>` : ''}

${f.reason === 'illegal_activity' ? `
<p><strong>Vacate and surrender possession</strong> of the above-described premises within <strong>${f.days} day(s)</strong>.</p>
<p><strong>Reason:</strong> Illegal activity has been conducted on the premises, specifically: ${f.details || '[DESCRIBE ILLEGAL ACTIVITY]'}</p>
<p>Due to the nature of this violation, this is an unconditional notice to quit.</p>` : ''}

${f.reason === 'holdover' ? `
<p><strong>Vacate and surrender possession</strong> of the above-described premises within <strong>${f.days} day(s)</strong>.</p>
<p>Your lease/rental agreement expired on [DATE] and has not been renewed. You are currently occupying the premises without authorization.</p>` : ''}

${f.reason === 'nuisance' ? `
<p><strong>Cease the following nuisance activity AND/OR vacate</strong> within <strong>${f.days} day(s)</strong>:</p>
<p>${f.details || '[DESCRIBE NUISANCE ACTIVITY]'}</p>` : ''}

<hr/>
<p><strong>WARNING:</strong> If you fail to comply with this notice within the prescribed time, the Landlord will initiate legal proceedings to recover possession of the premises, unpaid rent, damages, court costs, and attorney's fees as permitted by law.</p>

<p>This notice is served in compliance with the landlord-tenant laws of the State of <strong>${f.state}</strong>.</p>

<p>________________________________<br/><strong>${f.landlord || '[LANDLORD NAME]'}</strong><br/>Date: ${today()}</p>

<hr/>
<h3>PROOF OF SERVICE</h3>
<p>I served this notice on the tenant on ____________ by:</p>
<ul>
<li>☐ Personal delivery to the tenant</li>
<li>☐ Leaving a copy with a person of suitable age at the premises</li>
<li>☐ Posting on the premises and mailing a copy via certified mail</li>
</ul>
<p>Server's Signature: ________________________________<br/>Print Name: ________________________________<br/>Date: ________________________________</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Eviction Notice Generator" description="Generate proper eviction notices with correct legal language, timelines, and proof of service.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Landlord Name</label><input className="input-field" value={f.landlord} onChange={e => u('landlord', e.target.value)} /></div>
          <div><label className="label">Tenant Name</label><input className="input-field" value={f.tenant} onChange={e => u('tenant', e.target.value)} /></div>
          <div><label className="label">Property Address</label><input className="input-field" value={f.property} onChange={e => u('property', e.target.value)} /></div>
          <div><label className="label">Reason for Eviction</label><select className="select-field" value={f.reason} onChange={e => u('reason', e.target.value)}>{Object.entries(reasons).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
          {f.reason === 'nonpayment' && <div><label className="label">Amount Owed ($)</label><input className="input-field" type="number" value={f.amount} onChange={e => u('amount', e.target.value)} /></div>}
          {['lease_violation','illegal_activity','nuisance'].includes(f.reason) && <div><label className="label">Details of Violation</label><textarea className="input-field" rows={3} value={f.details} onChange={e => u('details', e.target.value)} /></div>}
          <div><label className="label">Days to Comply</label><select className="select-field" value={f.days} onChange={e => u('days', e.target.value)}><option value="3">3 days</option><option value="5">5 days</option><option value="7">7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></div>
          <div><label className="label">State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Eviction Notice</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Eviction-Notice.html', output, 'Eviction Notice')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
