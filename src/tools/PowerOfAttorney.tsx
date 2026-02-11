import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML } from '../utils/helpers'

export default function PowerOfAttorney() {
  const [f, setF] = useState({ type: 'general', principal: '', agent: '', altAgent: '', state: 'Florida', powers: '', effective: 'immediately', durable: true })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  const types: Record<string, { label: string; desc: string; powers: string[] }> = {
    general: { label: 'General Power of Attorney', desc: 'Broad authority to act on your behalf in financial and legal matters.', powers: ['Manage bank accounts and investments', 'Buy, sell, or manage real estate', 'File tax returns', 'Enter into contracts', 'Manage business operations', 'Handle insurance claims'] },
    limited: { label: 'Limited (Special) Power of Attorney', desc: 'Authority limited to specific transactions or time periods.', powers: ['Specific transaction described below'] },
    financial: { label: 'Financial Power of Attorney', desc: 'Authority over financial matters including banking, investments, and property.', powers: ['Manage bank accounts', 'Handle investments and securities', 'Pay bills and manage debts', 'File tax returns', 'Manage real property', 'Access safe deposit boxes'] },
    healthcare: { label: 'Healthcare Power of Attorney', desc: 'Authority to make medical decisions if you become incapacitated.', powers: ['Consent to or refuse medical treatment', 'Choose healthcare providers', 'Access medical records', 'Make end-of-life decisions', 'Authorize organ donation', 'Arrange for care facilities'] },
  }

  function generate() {
    const t = types[f.type]
    const doc = `<h2>${t.label.toUpperCase()}</h2>
<p><strong>STATE OF ${(f.state || 'FLORIDA').toUpperCase()}</strong></p>

<p>I, <strong>${f.principal || '[PRINCIPAL NAME]'}</strong> ("Principal"), of [ADDRESS], [CITY], ${f.state}, hereby appoint:</p>
<p><strong>${f.agent || '[AGENT NAME]'}</strong> ("Agent" or "Attorney-in-Fact")</p>
<p>of [AGENT ADDRESS], as my true and lawful Attorney-in-Fact.</p>

${f.altAgent ? `<p>If the above-named Agent is unable or unwilling to serve, I appoint <strong>${f.altAgent}</strong> as my alternate Agent.</p>` : ''}

<h3>GRANT OF AUTHORITY</h3>
<p>I grant my Agent the following powers:</p>
<ul>${t.powers.map(p => `<li>${p}</li>`).join('')}</ul>
${f.powers ? `<p>Additional specific powers: ${f.powers}</p>` : ''}

<h3>EFFECTIVE DATE</h3>
<p>This Power of Attorney shall become effective <strong>${f.effective === 'immediately' ? 'immediately upon execution' : 'upon my incapacity, as certified by my physician (Springing Power of Attorney)'}</strong>.</p>

${f.durable ? `<h3>DURABILITY</h3>
<p>This Power of Attorney shall not be affected by my subsequent disability or incapacity. This is a <strong>Durable Power of Attorney</strong> as provided by the laws of the State of ${f.state}.</p>` : `<h3>TERMINATION UPON INCAPACITY</h3>
<p>This Power of Attorney shall automatically terminate upon my incapacity or disability.</p>`}

<h3>REVOCATION</h3>
<p>I reserve the right to revoke this Power of Attorney at any time by providing written notice to my Agent.</p>

<h3>THIRD-PARTY RELIANCE</h3>
<p>Any third party who receives a copy of this Power of Attorney may rely upon it. Any third party may rely on the Agent's representation that this Power of Attorney has not been revoked.</p>

<h3>GOVERNING LAW</h3>
<p>This Power of Attorney shall be governed by the laws of the State of <strong>${f.state}</strong>.</p>

<hr/>
<h3>EXECUTION</h3>
<p><strong>Principal:</strong><br/>Signature: ________________________________<br/>Name: ${f.principal || '[PRINCIPAL]'}<br/>Date: ________________________________</p>

<h3>NOTARIZATION</h3>
<p>State of ${f.state}<br/>County of ________________</p>
<p>On this ____ day of __________, 20__, before me, a Notary Public, personally appeared <strong>${f.principal || '[PRINCIPAL]'}</strong>, known to me (or proved on the basis of satisfactory evidence) to be the person whose name is subscribed to this instrument, and acknowledged execution thereof.</p>
<p>________________________________<br/>Notary Public<br/>My Commission Expires: ________________</p>

<h3>WITNESSES</h3>
<p>Witness 1: ________________________________<br/>Print Name: ________________________________<br/>Address: ________________________________</p>
<p>Witness 2: ________________________________<br/>Print Name: ________________________________<br/>Address: ________________________________</p>

<hr/>
<p><em>IMPORTANT: Most states require Power of Attorney documents to be notarized and/or witnessed. Requirements vary by state. Consult a licensed attorney in your state for specific requirements.</em></p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Power of Attorney Form Guide" description="Guided power of attorney form creation with type selection, powers, and state-specific requirements.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="label">Type of Power of Attorney</label>
            <select className="select-field" value={f.type} onChange={e => u('type', e.target.value)}>
              {Object.entries(types).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
            </select>
            <p className="text-sm text-gray-500 mt-1">{types[f.type].desc}</p>
          </div>
          <div><label className="label">Principal (Your Name)</label><input className="input-field" value={f.principal} onChange={e => u('principal', e.target.value)} /></div>
          <div><label className="label">Agent Name</label><input className="input-field" value={f.agent} onChange={e => u('agent', e.target.value)} /></div>
          <div><label className="label">Alternate Agent (optional)</label><input className="input-field" value={f.altAgent} onChange={e => u('altAgent', e.target.value)} /></div>
          <div><label className="label">State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <div><label className="label">When Effective</label><select className="select-field" value={f.effective} onChange={e => u('effective', e.target.value)}><option value="immediately">Immediately</option><option value="springing">Upon Incapacity (Springing)</option></select></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.durable as boolean} onChange={e => u('durable', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Durable (survives incapacity)</span></label>
          <div><label className="label">Additional Specific Powers</label><textarea className="input-field" rows={2} value={f.powers} onChange={e => u('powers', e.target.value)} placeholder="Any additional powers to grant..." /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Power of Attorney</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Power-of-Attorney.html', output, 'Power of Attorney')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
