import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function EmploymentOfferLetter() {
  const [f, setF] = useState({ company: '', candidate: '', position: '', department: '', startDate: '', salary: '', salaryType: 'annual', manager: '', benefits: 'Health insurance, 401(k), PTO', probation: '90', state: 'California', atWill: true })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `<h2>EMPLOYMENT OFFER LETTER</h2>
<p>${today()}</p>
<p>${f.candidate || '[CANDIDATE NAME]'}<br/>[ADDRESS]</p>
<p>Dear <strong>${f.candidate || '[CANDIDATE]'}</strong>,</p>
<p>We are pleased to offer you the position of <strong>${f.position || '[POSITION]'}</strong> at <strong>${f.company || '[COMPANY]'}</strong>${f.department ? ` in the ${f.department} department` : ''}. We believe your skills and experience are an excellent match for our team.</p>

<h3>POSITION DETAILS</h3>
<ul>
<li><strong>Position:</strong> ${f.position || '[POSITION]'}</li>
<li><strong>Department:</strong> ${f.department || '[DEPARTMENT]'}</li>
<li><strong>Reports To:</strong> ${f.manager || '[MANAGER NAME]'}</li>
<li><strong>Start Date:</strong> ${f.startDate || '[START DATE]'}</li>
<li><strong>Location:</strong> [OFFICE LOCATION]</li>
</ul>

<h3>COMPENSATION</h3>
<p>Your ${f.salaryType === 'annual' ? 'annual salary' : 'hourly rate'} will be <strong>$${f.salary || '0'}${f.salaryType === 'hourly' ? '/hour' : ' per year'}</strong>, payable in accordance with the Company's standard payroll schedule${f.salaryType === 'annual' ? ', less applicable taxes and deductions' : ''}.</p>

<h3>BENEFITS</h3>
<p>You will be eligible for the following benefits, subject to the terms of each program:</p>
<ul>${(f.benefits || '').split(',').map(b => `<li>${b.trim()}</li>`).join('')}</ul>
<p>Detailed information about our benefits programs will be provided during your orientation.</p>

${f.probation ? `<h3>PROBATIONARY PERIOD</h3>
<p>Your employment will be subject to a <strong>${f.probation}-day</strong> probationary period, during which your performance will be evaluated. Successful completion of this period is not a guarantee of continued employment.</p>` : ''}

${f.atWill ? `<h3>AT-WILL EMPLOYMENT</h3>
<p>Your employment with ${f.company || '[COMPANY]'} is "at-will," meaning that either you or the Company may terminate the employment relationship at any time, with or without cause or notice. This offer letter does not constitute a contract of employment for any specific duration.</p>` : ''}

<h3>CONTINGENCIES</h3>
<p>This offer is contingent upon:</p>
<ul>
<li>Satisfactory completion of a background check</li>
<li>Verification of your eligibility to work in the United States (I-9)</li>
<li>Execution of any required confidentiality, non-disclosure, or invention assignment agreements</li>
</ul>

<h3>ACCEPTANCE</h3>
<p>Please indicate your acceptance of this offer by signing and returning this letter by <strong>[DEADLINE]</strong>. If you have any questions, please do not hesitate to contact us.</p>

<p>We are excited about the prospect of you joining our team!</p>
<p>Sincerely,</p>
<p>________________________________<br/>${f.manager || '[HIRING MANAGER]'}<br/>${f.company || '[COMPANY]'}</p>

<hr/>
<h3>ACCEPTANCE</h3>
<p>I, <strong>${f.candidate || '[CANDIDATE]'}</strong>, accept the offer of employment as described above.</p>
<p>Signature: ________________________________<br/>Date: ________________________________</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Employment Offer Letter Template" description="Generate professional employment offer letters with salary, benefits, and terms.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Company Name</label><input className="input-field" value={f.company} onChange={e => u('company', e.target.value)} /></div>
          <div><label className="label">Candidate Name</label><input className="input-field" value={f.candidate} onChange={e => u('candidate', e.target.value)} /></div>
          <div><label className="label">Position Title</label><input className="input-field" value={f.position} onChange={e => u('position', e.target.value)} /></div>
          <div><label className="label">Department</label><input className="input-field" value={f.department} onChange={e => u('department', e.target.value)} /></div>
          <div><label className="label">Hiring Manager</label><input className="input-field" value={f.manager} onChange={e => u('manager', e.target.value)} /></div>
          <div><label className="label">Start Date</label><input className="input-field" type="date" value={f.startDate} onChange={e => u('startDate', e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Compensation Type</label><select className="select-field" value={f.salaryType} onChange={e => u('salaryType', e.target.value)}><option value="annual">Annual Salary</option><option value="hourly">Hourly Rate</option></select></div>
            <div><label className="label">Amount ($)</label><input className="input-field" type="number" value={f.salary} onChange={e => u('salary', e.target.value)} /></div>
          </div>
          <div><label className="label">Benefits (comma-separated)</label><input className="input-field" value={f.benefits} onChange={e => u('benefits', e.target.value)} /></div>
          <div><label className="label">Probation Period (days)</label><input className="input-field" value={f.probation} onChange={e => u('probation', e.target.value)} /></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.atWill} onChange={e => u('atWill', e.target.checked)} className="w-4 h-4" /><span className="text-sm">At-Will Employment</span></label>
          <button onClick={generate} className="btn-primary w-full">Generate Offer Letter</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Offer-Letter.html', output, 'Employment Offer Letter')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
