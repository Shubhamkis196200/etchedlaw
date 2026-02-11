import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML } from '../utils/helpers'

export default function WillChecklist() {
  const [f, setF] = useState({ name: '', spouse: false, children: false, numChildren: '1', realEstate: false, business: false, retirement: false, lifeIns: false, pets: false, digital: true, charity: false, guardian: false, trust: false, state: 'New York' })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const items: string[] = [
      '☐ <strong>Personal Information:</strong> Full legal name, date of birth, address, Social Security Number',
      '☐ <strong>Executor:</strong> Name a personal representative/executor to manage your estate',
      '☐ <strong>Alternate Executor:</strong> Name a backup executor in case the first cannot serve',
    ]
    if (f.spouse) items.push('☐ <strong>Spousal Provisions:</strong> Specify assets and provisions for your spouse')
    if (f.children) {
      items.push(`☐ <strong>Children's Provisions:</strong> Specify inheritance for ${f.numChildren} child(ren)`)
      if (f.guardian) items.push('☐ <strong>Guardian for Minor Children:</strong> Name a legal guardian and alternate guardian')
      items.push('☐ <strong>Age of Inheritance:</strong> Specify age at which children receive their inheritance')
    }
    items.push(
      '☐ <strong>Specific Bequests:</strong> List specific items/amounts for specific people',
      '☐ <strong>Residuary Estate:</strong> Designate who receives everything not specifically mentioned',
    )
    if (f.realEstate) items.push('☐ <strong>Real Estate:</strong> List all properties with addresses and designate beneficiaries')
    if (f.business) items.push('☐ <strong>Business Interests:</strong> Detail ownership interests, succession plans, and buy-sell agreements')
    if (f.retirement) items.push('☐ <strong>Retirement Accounts:</strong> Verify beneficiary designations on 401(k), IRA, pension accounts (these pass outside the will)')
    if (f.lifeIns) items.push('☐ <strong>Life Insurance:</strong> Verify beneficiary designations (passes outside the will)')
    if (f.pets) items.push('☐ <strong>Pet Care:</strong> Name a caretaker and set aside funds for pet care')
    if (f.digital) items.push('☐ <strong>Digital Assets:</strong> List online accounts, cryptocurrencies, digital files; designate a digital executor')
    if (f.charity) items.push('☐ <strong>Charitable Bequests:</strong> Specify organizations and amounts/percentages')
    if (f.trust) items.push('☐ <strong>Trust Provisions:</strong> Consider a testamentary trust for minor children or special needs beneficiaries')
    items.push(
      '☐ <strong>Debts and Expenses:</strong> Specify how debts, taxes, and estate expenses should be paid',
      '☐ <strong>Funeral/Burial Wishes:</strong> Document your preferences (burial vs. cremation, service details)',
      '☐ <strong>No-Contest Clause:</strong> Consider including a clause to discourage will contests',
      '☐ <strong>Self-Proving Affidavit:</strong> Include a notarized affidavit to simplify probate',
      `☐ <strong>Witnesses:</strong> ${f.state === 'Vermont' ? 'Three' : 'Two'} witnesses required in ${f.state} (not beneficiaries)`,
      '☐ <strong>Notarization:</strong> While not required in all states, notarization strengthens validity',
      '☐ <strong>Store Safely:</strong> Keep original in a fireproof safe or with your attorney; inform executor of location',
      '☐ <strong>Review Regularly:</strong> Update your will after major life events (marriage, divorce, birth, death, major purchases)',
    )

    const doc = `<h2>WILL PREPARATION CHECKLIST</h2>
<p><strong>For: ${f.name || '[YOUR NAME]'}</strong> | State: ${f.state}</p>
<hr/>
<h3>📋 Essential Items</h3>
<div style="line-height:2.2">${items.map(i => `<p>${i}</p>`).join('')}</div>
<hr/>
<h3>📎 Documents to Gather</h3>
<ul>
<li>Government-issued photo ID</li>
<li>Social Security card</li>
<li>Marriage/divorce certificates</li>
<li>Birth certificates for children</li>
<li>Property deeds and titles</li>
<li>Bank and investment account statements</li>
<li>Life insurance policies</li>
<li>Retirement account statements</li>
<li>Business ownership documents</li>
<li>Existing estate planning documents</li>
</ul>
<hr/>
<h3>⚠️ Important Reminders</h3>
<ul>
<li>Assets with beneficiary designations (life insurance, retirement accounts, POD accounts) pass outside the will</li>
<li>Joint tenancy property passes to the surviving owner automatically</li>
<li>A will does NOT avoid probate — consider a revocable living trust if that is a priority</li>
<li>Handwritten (holographic) wills are only valid in some states</li>
<li>A will can be revoked by creating a new will or by physical destruction</li>
</ul>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Will Checklist Generator" description="Generate a comprehensive checklist for creating your last will and testament.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Your Name</label><input className="input-field" value={f.name} onChange={e => u('name', e.target.value)} /></div>
          <div><label className="label">State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <div className="space-y-2">
            <label className="label">Your Situation</label>
            {([['spouse','Married/Has Spouse'],['children','Has Children'],['guardian','Need Guardian for Minors'],['realEstate','Owns Real Estate'],['business','Owns a Business'],['retirement','Has Retirement Accounts'],['lifeIns','Has Life Insurance'],['pets','Has Pets'],['digital','Has Digital Assets'],['charity','Charitable Giving'],['trust','Consider Trust']] as const).map(([k,l]) => (
              <label key={k} className="flex items-center gap-2"><input type="checkbox" checked={f[k] as boolean} onChange={e => u(k, e.target.checked)} className="w-4 h-4" /><span className="text-sm">{l}</span></label>
            ))}
          </div>
          {f.children && <div><label className="label">Number of Children</label><input className="input-field" type="number" value={f.numChildren} onChange={e => u('numChildren', e.target.value)} min="1" /></div>}
          <button onClick={generate} className="btn-primary w-full">Generate Checklist</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Your Checklist</h3>
            <button onClick={() => downloadHTML('Will-Checklist.html', output, 'Will Preparation Checklist')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
