import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function FreelanceContract() {
  const [f, setF] = useState({ clientName: '', clientAddr: '', freelancerName: '', freelancerAddr: '', projectDesc: '', startDate: '', endDate: '', rate: '', rateType: 'fixed', paymentTerms: '30', currency: 'USD', ipOwnership: 'client', revisions: '2', state: 'New York', lateFeePct: '1.5' })
  const u = (k: string, v: string) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `
<h2>FREELANCE SERVICE AGREEMENT</h2>
<p>This Freelance Service Agreement (this "<strong>Agreement</strong>") is entered into as of <strong>${today()}</strong> by and between:</p>
<p><strong>Client:</strong> ${f.clientName || '[CLIENT NAME]'}<br/>Address: ${f.clientAddr || '[ADDRESS]'}</p>
<p><strong>Freelancer:</strong> ${f.freelancerName || '[FREELANCER NAME]'}<br/>Address: ${f.freelancerAddr || '[ADDRESS]'}</p>

<h3>1. SCOPE OF WORK</h3>
<p>The Freelancer agrees to perform the following services for the Client:</p>
<p>${f.projectDesc || '[DESCRIBE PROJECT AND DELIVERABLES IN DETAIL]'}</p>

<h3>2. TIMELINE</h3>
<p>Work shall commence on <strong>${f.startDate || '[START DATE]'}</strong> and be completed by <strong>${f.endDate || '[END DATE]'}</strong>, unless extended by mutual written agreement.</p>

<h3>3. COMPENSATION</h3>
<p>The Client shall pay the Freelancer ${f.rateType === 'fixed' ? `a fixed fee of <strong>$${f.rate || '0'} ${f.currency}</strong> for the complete project` : `an hourly rate of <strong>$${f.rate || '0'} ${f.currency}/hour</strong>`}.</p>
<p><strong>Payment Terms:</strong> Payment is due within <strong>${f.paymentTerms} days</strong> of invoice date. Late payments shall accrue interest at a rate of <strong>${f.lateFeePct}%</strong> per month.</p>
<p><strong>Expenses:</strong> Any expenses exceeding $50 must be pre-approved in writing by the Client.</p>

<h3>4. INTELLECTUAL PROPERTY</h3>
<p>${f.ipOwnership === 'client' ?
  'Upon full payment, all work product, deliverables, and intellectual property created under this Agreement shall be the exclusive property of the Client. The Freelancer hereby assigns all rights, title, and interest in and to such work product to the Client.' :
  'The Freelancer retains all intellectual property rights in the work product. The Client is granted a perpetual, non-exclusive, worldwide license to use the deliverables for their intended purpose.'
}</p>
<p>The Freelancer retains the right to display the work in their portfolio unless otherwise agreed in writing.</p>

<h3>5. REVISIONS</h3>
<p>This Agreement includes up to <strong>${f.revisions}</strong> rounds of revisions. Additional revisions beyond this scope will be billed at the Freelancer's standard rate.</p>

<h3>6. CONFIDENTIALITY</h3>
<p>Both parties agree to keep confidential any proprietary information received from the other party during the course of this Agreement. This obligation shall survive termination of this Agreement for a period of two (2) years.</p>

<h3>7. INDEPENDENT CONTRACTOR STATUS</h3>
<p>The Freelancer is an independent contractor, not an employee. The Freelancer shall be solely responsible for all taxes, insurance, and benefits. Nothing in this Agreement creates an employer-employee, partnership, or joint venture relationship.</p>

<h3>8. TERMINATION</h3>
<p>Either party may terminate this Agreement with <strong>fourteen (14) days</strong> written notice. Upon termination:</p>
<ul>
<li>The Client shall pay for all work completed up to the date of termination;</li>
<li>The Freelancer shall deliver all completed and in-progress work product;</li>
<li>Any deposit or prepayment shall be applied to work completed.</li>
</ul>

<h3>9. WARRANTY & LIABILITY</h3>
<p>The Freelancer warrants that all work will be original and will not infringe upon any third-party rights. The Freelancer's total liability shall not exceed the total compensation paid under this Agreement.</p>

<h3>10. DISPUTE RESOLUTION</h3>
<p>Any disputes arising from this Agreement shall first be submitted to mediation. If mediation fails, disputes shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.</p>

<h3>11. GOVERNING LAW</h3>
<p>This Agreement shall be governed by the laws of the State of <strong>${f.state}</strong>.</p>

<hr/>
<h3>SIGNATURES</h3>
<p><strong>Client: ${f.clientName || '[CLIENT]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>
<p><strong>Freelancer: ${f.freelancerName || '[FREELANCER]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Freelance Contract Generator" description="Build professional freelance service contracts with scope, payment, IP ownership, and revision terms.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Client Name</label><input className="input-field" value={f.clientName} onChange={e => u('clientName', e.target.value)} placeholder="ABC Company" /></div>
          <div><label className="label">Client Address</label><input className="input-field" value={f.clientAddr} onChange={e => u('clientAddr', e.target.value)} /></div>
          <div><label className="label">Freelancer Name</label><input className="input-field" value={f.freelancerName} onChange={e => u('freelancerName', e.target.value)} /></div>
          <div><label className="label">Freelancer Address</label><input className="input-field" value={f.freelancerAddr} onChange={e => u('freelancerAddr', e.target.value)} /></div>
          <div><label className="label">Project Description</label><textarea className="input-field" rows={4} value={f.projectDesc} onChange={e => u('projectDesc', e.target.value)} placeholder="Design and develop a responsive website..." /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Start Date</label><input className="input-field" type="date" value={f.startDate} onChange={e => u('startDate', e.target.value)} /></div>
            <div><label className="label">End Date</label><input className="input-field" type="date" value={f.endDate} onChange={e => u('endDate', e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Rate Type</label><select className="select-field" value={f.rateType} onChange={e => u('rateType', e.target.value)}><option value="fixed">Fixed Price</option><option value="hourly">Hourly</option></select></div>
            <div><label className="label">Amount ($)</label><input className="input-field" type="number" value={f.rate} onChange={e => u('rate', e.target.value)} placeholder="5000" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">IP Ownership</label><select className="select-field" value={f.ipOwnership} onChange={e => u('ipOwnership', e.target.value)}><option value="client">Client Owns IP</option><option value="freelancer">Freelancer Retains IP</option></select></div>
            <div><label className="label">Revisions Included</label><select className="select-field" value={f.revisions} onChange={e => u('revisions', e.target.value)}>{['1','2','3','5','Unlimited'].map(r => <option key={r} value={r}>{r}</option>)}</select></div>
          </div>
          <div><label className="label">Governing State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Contract</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Freelance-Contract.html', output, 'Freelance Service Agreement')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button>
          </div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
