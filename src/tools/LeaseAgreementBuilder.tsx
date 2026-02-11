import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today, US_STATES } from '../utils/helpers'

export default function LeaseAgreementBuilder() {
  const [f, setF] = useState({ landlord: '', tenant: '', property: '', city: '', state: 'California', zip: '', rent: '', deposit: '', term: '12', startDate: '', petPolicy: 'no', utilities: 'tenant', parking: false, lateFeeDays: '5', lateFee: '50' })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `<h2>RESIDENTIAL LEASE AGREEMENT</h2>
<p>This Residential Lease Agreement ("Lease") is entered into as of <strong>${today()}</strong> by and between:</p>
<p><strong>Landlord:</strong> ${f.landlord || '[LANDLORD NAME]'}</p>
<p><strong>Tenant:</strong> ${f.tenant || '[TENANT NAME]'}</p>

<h3>1. PREMISES</h3>
<p>The Landlord hereby leases to the Tenant the property located at:<br/>
<strong>${f.property || '[STREET ADDRESS]'}, ${f.city || '[CITY]'}, ${f.state} ${f.zip || '[ZIP]'}</strong><br/>
(the "Premises") for use as a private residence only.</p>

<h3>2. TERM</h3>
<p>The lease term is <strong>${f.term} months</strong>, beginning on <strong>${f.startDate || '[START DATE]'}</strong>. Upon expiration, this Lease shall automatically convert to a month-to-month tenancy unless either party provides 30 days' written notice of termination.</p>

<h3>3. RENT</h3>
<p>Monthly rent shall be <strong>$${f.rent || '0'}</strong>, due on the <strong>1st day</strong> of each month. Rent shall be paid by [CHECK/ELECTRONIC TRANSFER/OTHER] to the Landlord at [PAYMENT ADDRESS/METHOD].</p>
<p><strong>Late Fee:</strong> If rent is not received within <strong>${f.lateFeeDays} days</strong> of the due date, a late fee of <strong>$${f.lateFee}</strong> shall be assessed. An additional $[AMOUNT] per day may accrue until paid in full.</p>

<h3>4. SECURITY DEPOSIT</h3>
<p>Upon execution of this Lease, Tenant shall pay a security deposit of <strong>$${f.deposit || '0'}</strong>. The deposit shall be held in accordance with ${f.state} law and returned within the statutory timeframe after move-out, less any deductions for damages beyond normal wear and tear, unpaid rent, or cleaning costs.</p>

<h3>5. UTILITIES</h3>
<p>${f.utilities === 'tenant' ? 'Tenant shall be responsible for all utilities including electricity, gas, water, sewer, trash, internet, and cable.' : f.utilities === 'landlord' ? 'Landlord shall be responsible for all utilities.' : 'Utilities shall be split as follows: Landlord pays water/sewer/trash; Tenant pays electricity, gas, internet, cable.'}</p>

<h3>6. MAINTENANCE AND REPAIRS</h3>
<p>Tenant shall maintain the Premises in a clean and habitable condition. Tenant shall promptly notify Landlord of any needed repairs. Landlord shall be responsible for major repairs and maintaining the property in compliance with all housing codes. Tenant shall be responsible for minor maintenance and any damage caused by Tenant or Tenant's guests.</p>

<h3>7. PET POLICY</h3>
<p>${f.petPolicy === 'no' ? '<strong>No pets are permitted</strong> on the Premises without the prior written consent of the Landlord. Service animals are excluded from this restriction as required by law.' : f.petPolicy === 'yes' ? 'Pets are permitted subject to a pet deposit of $[AMOUNT] and monthly pet rent of $[AMOUNT]. Maximum [NUMBER] pets. Tenant is responsible for all pet damage.' : 'Pets are permitted on a case-by-case basis with Landlord approval. A pet addendum must be signed.'}</p>

<h3>8. ALTERATIONS</h3>
<p>Tenant shall not make any alterations, additions, or improvements to the Premises without the prior written consent of the Landlord. Any approved alterations become the property of the Landlord upon termination.</p>

<h3>9. ENTRY BY LANDLORD</h3>
<p>Landlord may enter the Premises with <strong>24 hours' notice</strong> for inspections, repairs, or showings. In case of emergency, Landlord may enter without notice.</p>

<h3>10. TERMINATION</h3>
<p>Either party may terminate a month-to-month tenancy with <strong>30 days' written notice</strong>. Early termination of a fixed-term lease may result in liability for remaining rent unless otherwise agreed.</p>

<h3>11. DEFAULT</h3>
<p>If Tenant fails to pay rent or violates any term of this Lease, Landlord may issue a notice to cure or quit as required by ${f.state} law. If the default is not cured within the statutory period, Landlord may initiate eviction proceedings.</p>

${f.parking ? `<h3>12. PARKING</h3><p>Tenant is assigned [NUMBER] parking space(s) at the Premises. Vehicles must be registered and operable. No commercial vehicles without prior approval.</p>` : ''}

<h3>GOVERNING LAW</h3>
<p>This Lease shall be governed by the laws of the State of <strong>${f.state}</strong>.</p>

<hr/>
<h3>SIGNATURES</h3>
<p><strong>Landlord: ${f.landlord || '[LANDLORD]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>
<p><strong>Tenant: ${f.tenant || '[TENANT]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Lease Agreement Template Builder" description="Create residential lease agreements with customizable terms, rent, deposit, and policies.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Landlord Name</label><input className="input-field" value={f.landlord} onChange={e => u('landlord', e.target.value)} /></div>
          <div><label className="label">Tenant Name</label><input className="input-field" value={f.tenant} onChange={e => u('tenant', e.target.value)} /></div>
          <div><label className="label">Property Address</label><input className="input-field" value={f.property} onChange={e => u('property', e.target.value)} /></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="label">City</label><input className="input-field" value={f.city} onChange={e => u('city', e.target.value)} /></div>
            <div><label className="label">State</label><select className="select-field" value={f.state} onChange={e => u('state', e.target.value)}>{US_STATES.map(s => <option key={s}>{s}</option>)}</select></div>
            <div><label className="label">ZIP</label><input className="input-field" value={f.zip} onChange={e => u('zip', e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Monthly Rent ($)</label><input className="input-field" type="number" value={f.rent} onChange={e => u('rent', e.target.value)} /></div>
            <div><label className="label">Security Deposit ($)</label><input className="input-field" type="number" value={f.deposit} onChange={e => u('deposit', e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Lease Term (months)</label><select className="select-field" value={f.term} onChange={e => u('term', e.target.value)}><option value="6">6 months</option><option value="12">12 months</option><option value="24">24 months</option><option value="1">Month-to-month</option></select></div>
            <div><label className="label">Start Date</label><input className="input-field" type="date" value={f.startDate} onChange={e => u('startDate', e.target.value)} /></div>
          </div>
          <div><label className="label">Pet Policy</label><select className="select-field" value={f.petPolicy} onChange={e => u('petPolicy', e.target.value)}><option value="no">No Pets</option><option value="yes">Pets Allowed</option><option value="case">Case by Case</option></select></div>
          <div><label className="label">Utilities</label><select className="select-field" value={f.utilities} onChange={e => u('utilities', e.target.value)}><option value="tenant">Tenant Pays All</option><option value="landlord">Landlord Pays All</option><option value="split">Split</option></select></div>
          <button onClick={generate} className="btn-primary w-full">Generate Lease Agreement</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Lease-Agreement.html', output, 'Residential Lease Agreement')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
