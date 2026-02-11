import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function NonCompeteAgreement() {
  const [f, setF] = useState({ employer: '', employee: '', state: 'Texas', duration: '1', radius: '50', radiusUnit: 'miles', industry: '', compensation: '', startDate: '' })
  const u = (k: string, v: string) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `<h2>NON-COMPETE AGREEMENT</h2>
<p>This Non-Compete Agreement ("Agreement") is entered into as of <strong>${f.startDate || today()}</strong> by and between:</p>
<p><strong>Employer:</strong> ${f.employer || '[EMPLOYER]'}</p>
<p><strong>Employee/Contractor:</strong> ${f.employee || '[EMPLOYEE]'}</p>

<h3>RECITALS</h3>
<p>WHEREAS, the Employer and Employee have entered into or are entering into an employment or contractual relationship; and</p>
<p>WHEREAS, the Employee will have access to confidential information, trade secrets, and proprietary business methods of the Employer; and</p>
<p>WHEREAS, the Employer desires to protect its legitimate business interests;</p>

<h3>1. NON-COMPETITION COVENANT</h3>
<p>During the term of employment and for a period of <strong>${f.duration} year(s)</strong> following the termination of employment (for any reason), the Employee agrees not to:</p>
<ul>
<li>(a) Directly or indirectly engage in, own, manage, operate, control, be employed by, participate in, or be connected with any business that competes with the Employer's business${f.industry ? ` in the ${f.industry} industry` : ''};</li>
<li>(b) Solicit, divert, or take away any customers, clients, or accounts of the Employer;</li>
<li>(c) Solicit or recruit any employees or contractors of the Employer.</li>
</ul>

<h3>2. GEOGRAPHIC SCOPE</h3>
<p>This non-compete restriction applies within a <strong>${f.radius} ${f.radiusUnit}</strong> radius of the Employer's principal place of business, and in any geographic area where the Employer conducts business as of the date of termination.</p>

<h3>3. CONSIDERATION</h3>
<p>In consideration for this Agreement, the Employee shall receive: <strong>${f.compensation || 'continued employment and access to confidential information and trade secrets'}</strong>.</p>

<h3>4. CONFIDENTIAL INFORMATION</h3>
<p>The Employee acknowledges that during the course of employment, they will have access to and become familiar with the Employer's trade secrets, proprietary information, and confidential business information, including but not limited to customer lists, pricing strategies, business plans, marketing strategies, and technical data.</p>

<h3>5. REASONABLENESS</h3>
<p>The Employee acknowledges that the restrictions in this Agreement are reasonable and necessary to protect the Employer's legitimate business interests. If any court determines that any restriction is unreasonable, the parties agree that the court may modify such restriction to the minimum extent necessary to make it enforceable.</p>

<h3>6. REMEDIES</h3>
<p>The Employee acknowledges that a breach of this Agreement would cause irreparable harm to the Employer. The Employer shall be entitled to seek injunctive relief, specific performance, and any other remedies available at law or in equity, without the necessity of posting bond.</p>

<h3>7. GOVERNING LAW</h3>
<p>This Agreement shall be governed by the laws of the State of <strong>${f.state}</strong>.</p>

<h3>8. SEVERABILITY</h3>
<p>If any provision of this Agreement is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.</p>

<hr/>
<h3>SIGNATURES</h3>
<p><strong>Employer: ${f.employer || '[EMPLOYER]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>
<p><strong>Employee: ${f.employee || '[EMPLOYEE]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Non-Compete Agreement Builder" description="Create enforceable non-compete agreements with customizable duration, geographic scope, and restrictions.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Employer Name</label><input className="input-field" value={f.employer} onChange={e => u('employer', e.target.value)} /></div>
          <div><label className="label">Employee/Contractor Name</label><input className="input-field" value={f.employee} onChange={e => u('employee', e.target.value)} /></div>
          <div><label className="label">Industry/Business Area</label><input className="input-field" value={f.industry} onChange={e => u('industry', e.target.value)} placeholder="e.g., software development, marketing" /></div>
          <div><label className="label">Governing State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Duration (years)</label><select className="select-field" value={f.duration} onChange={e => u('duration', e.target.value)}>{['1','2','3','5'].map(y=><option key={y} value={y}>{y}</option>)}</select></div>
            <div><label className="label">Geographic Radius</label><input className="input-field" type="number" value={f.radius} onChange={e => u('radius', e.target.value)} /></div>
          </div>
          <div><label className="label">Consideration/Compensation</label><textarea className="input-field" rows={2} value={f.compensation} onChange={e => u('compensation', e.target.value)} placeholder="e.g., $10,000 signing bonus, continued employment..." /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Non-Compete Agreement</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Non-Compete-Agreement.html', output, 'Non-Compete Agreement')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
