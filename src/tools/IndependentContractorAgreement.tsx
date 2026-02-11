import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function IndependentContractorAgreement() {
  const [f, setF] = useState({ company: '', contractor: '', services: '', startDate: '', endDate: '', rate: '', rateType: 'project', paySchedule: 'upon completion', state: 'New York', ip: 'company' })
  const u = (k: string, v: string) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `<h2>INDEPENDENT CONTRACTOR AGREEMENT</h2>
<p>This Independent Contractor Agreement ("Agreement") is made as of <strong>${today()}</strong> by and between:</p>
<p><strong>Company:</strong> ${f.company || '[COMPANY]'} ("Company")</p>
<p><strong>Contractor:</strong> ${f.contractor || '[CONTRACTOR]'} ("Contractor")</p>

<h3>1. SERVICES</h3>
<p>The Contractor agrees to provide the following services: ${f.services || '[DESCRIBE SERVICES]'}</p>

<h3>2. TERM</h3>
<p>This Agreement begins on <strong>${f.startDate || '[START DATE]'}</strong> and continues until <strong>${f.endDate || '[END DATE]'}</strong> or until terminated as provided herein.</p>

<h3>3. COMPENSATION</h3>
<p>The Company shall pay the Contractor ${f.rateType === 'project' ? `a fixed fee of <strong>$${f.rate || '0'}</strong> for the project` : f.rateType === 'hourly' ? `at a rate of <strong>$${f.rate || '0'}/hour</strong>` : `a monthly retainer of <strong>$${f.rate || '0'}/month</strong>`}.</p>
<p>Payment shall be made <strong>${f.paySchedule}</strong>. The Contractor shall submit invoices with reasonable detail of services performed.</p>

<h3>4. INDEPENDENT CONTRACTOR STATUS</h3>
<p>The Contractor is an independent contractor, not an employee, agent, or partner of the Company. The Contractor shall:</p>
<ul>
<li>Have no authority to bind the Company or incur obligations on its behalf</li>
<li>Be solely responsible for all federal, state, and local taxes</li>
<li>Not be entitled to employee benefits including health insurance, retirement plans, or workers' compensation</li>
<li>Maintain their own tools, equipment, and workspace unless otherwise agreed</li>
<li>Control the manner and means of performing the services</li>
</ul>

<h3>5. INTELLECTUAL PROPERTY</h3>
<p>${f.ip === 'company' ? 'All work product created by the Contractor under this Agreement shall be considered "work made for hire" and shall be the sole and exclusive property of the Company. To the extent any work product does not qualify as work made for hire, the Contractor hereby irrevocably assigns all rights, title, and interest to the Company.' : 'The Contractor retains all intellectual property rights in pre-existing materials. New work product created specifically for the Company shall be licensed to the Company on a perpetual, non-exclusive basis.'}</p>

<h3>6. CONFIDENTIALITY</h3>
<p>The Contractor shall not disclose any confidential or proprietary information of the Company, during or after the term of this Agreement. This includes business strategies, customer data, technical information, and financial records.</p>

<h3>7. NON-SOLICITATION</h3>
<p>During the term and for twelve (12) months after termination, the Contractor shall not directly or indirectly solicit the Company's employees or clients.</p>

<h3>8. TERMINATION</h3>
<p>Either party may terminate this Agreement with <strong>fifteen (15) days</strong> written notice. Upon termination, the Company shall pay for all services satisfactorily performed through the termination date, and the Contractor shall return all Company materials.</p>

<h3>9. INDEMNIFICATION</h3>
<p>The Contractor shall indemnify and hold harmless the Company from any claims, damages, or expenses arising from the Contractor's performance of services, negligence, or breach of this Agreement.</p>

<h3>10. GOVERNING LAW</h3>
<p>This Agreement is governed by the laws of the State of <strong>${f.state}</strong>.</p>

<hr/>
<h3>SIGNATURES</h3>
<p><strong>Company: ${f.company || '[COMPANY]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>
<p><strong>Contractor: ${f.contractor || '[CONTRACTOR]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Independent Contractor Agreement" description="Build contractor agreements that clearly define the working relationship and protect both parties.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Company Name</label><input className="input-field" value={f.company} onChange={e => u('company', e.target.value)} /></div>
          <div><label className="label">Contractor Name</label><input className="input-field" value={f.contractor} onChange={e => u('contractor', e.target.value)} /></div>
          <div><label className="label">Services Description</label><textarea className="input-field" rows={3} value={f.services} onChange={e => u('services', e.target.value)} placeholder="Web development, content writing..." /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Start Date</label><input className="input-field" type="date" value={f.startDate} onChange={e => u('startDate', e.target.value)} /></div>
            <div><label className="label">End Date</label><input className="input-field" type="date" value={f.endDate} onChange={e => u('endDate', e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Rate Type</label><select className="select-field" value={f.rateType} onChange={e => u('rateType', e.target.value)}><option value="project">Fixed Project</option><option value="hourly">Hourly</option><option value="monthly">Monthly Retainer</option></select></div>
            <div><label className="label">Amount ($)</label><input className="input-field" type="number" value={f.rate} onChange={e => u('rate', e.target.value)} /></div>
          </div>
          <div><label className="label">IP Ownership</label><select className="select-field" value={f.ip} onChange={e => u('ip', e.target.value)}><option value="company">Company Owns All IP</option><option value="contractor">Contractor Retains IP (License to Company)</option></select></div>
          <div><label className="label">Governing State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Agreement</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Contractor-Agreement.html', output, 'Independent Contractor Agreement')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
