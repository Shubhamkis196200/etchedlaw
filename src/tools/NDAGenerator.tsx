import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function NDAGenerator() {
  const [form, setForm] = useState({
    type: 'mutual',
    partyA: '', partyAAddress: '',
    partyB: '', partyBAddress: '',
    purpose: '',
    duration: '2',
    state: 'California',
    includeNonSolicit: true,
    includeNonCompete: false,
  })
  const [output, setOutput] = useState('')

  const u = (k: string, v: any) => setForm({ ...form, [k]: v })

  function generate() {
    const isMutual = form.type === 'mutual'
    const discloser = isMutual ? 'each Party' : `"${form.partyA}" (the "Disclosing Party")`
    const recipient = isMutual ? 'the other Party' : `"${form.partyB}" (the "Receiving Party")`

    const doc = `
<h2>NON-DISCLOSURE AGREEMENT</h2>
<p><strong>${isMutual ? 'MUTUAL ' : ''}NON-DISCLOSURE AGREEMENT</strong></p>
<p>This Non-Disclosure Agreement (this "<strong>Agreement</strong>") is entered into as of <strong>${today()}</strong> (the "<strong>Effective Date</strong>"), by and between:</p>

<p><strong>Party A:</strong> ${form.partyA || '[PARTY A NAME]'}<br/>
Address: ${form.partyAAddress || '[ADDRESS]'}</p>

<p><strong>Party B:</strong> ${form.partyB || '[PARTY B NAME]'}<br/>
Address: ${form.partyBAddress || '[ADDRESS]'}</p>

<p>(each a "<strong>Party</strong>" and collectively, the "<strong>Parties</strong>")</p>

<hr/>

<h3>RECITALS</h3>
<p>WHEREAS, ${discloser} possesses certain confidential and proprietary information relating to ${form.purpose || '[DESCRIBE PURPOSE]'} (the "<strong>Purpose</strong>"); and</p>
<p>WHEREAS, ${recipient} desires to receive such Confidential Information solely for the Purpose described herein;</p>
<p>NOW, THEREFORE, in consideration of the mutual covenants and agreements hereinafter set forth and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the Parties agree as follows:</p>

<hr/>

<h3>1. DEFINITION OF CONFIDENTIAL INFORMATION</h3>
<p>"<strong>Confidential Information</strong>" means any and all non-public information, whether in oral, written, electronic, or other form, disclosed by ${discloser} to ${recipient}, including but not limited to:</p>
<ul>
<li>(a) Trade secrets, inventions, ideas, processes, formulas, source and object codes, data, programs, other works of authorship, know-how, improvements, discoveries, developments, designs, and techniques;</li>
<li>(b) Business plans, financial information, customer lists, supplier information, pricing strategies, marketing plans, and projections;</li>
<li>(c) Information regarding research, development, new products, marketing and selling, business plans, budgets and unpublished financial statements, licenses, prices and costs, suppliers, and customers;</li>
<li>(d) Any information that is marked as "confidential," "proprietary," or with a similar designation, or that by its nature would reasonably be understood to be confidential.</li>
</ul>

<h3>2. OBLIGATIONS OF ${isMutual ? 'THE PARTIES' : 'THE RECEIVING PARTY'}</h3>
<p>${isMutual ? 'Each Party' : 'The Receiving Party'} agrees to:</p>
<ul>
<li>(a) Hold and maintain the Confidential Information in strict confidence using at least the same degree of care used to protect its own confidential information, but in no event less than reasonable care;</li>
<li>(b) Not disclose, publish, or otherwise reveal any Confidential Information to any third party without the prior written consent of the ${isMutual ? 'other Party' : 'Disclosing Party'};</li>
<li>(c) Not use any Confidential Information for any purpose other than the Purpose;</li>
<li>(d) Limit access to Confidential Information to those of its employees, agents, and representatives who have a need to know and who have signed confidentiality agreements no less restrictive than this Agreement.</li>
</ul>

<h3>3. EXCLUSIONS FROM CONFIDENTIAL INFORMATION</h3>
<p>Confidential Information shall not include information that:</p>
<ul>
<li>(a) Was publicly known and generally available prior to the time of disclosure;</li>
<li>(b) Becomes publicly known through no wrongful act or omission of the ${isMutual ? 'receiving' : 'Receiving'} Party;</li>
<li>(c) Was rightfully in the possession of the ${isMutual ? 'receiving' : 'Receiving'} Party without restriction prior to disclosure;</li>
<li>(d) Is independently developed by the ${isMutual ? 'receiving' : 'Receiving'} Party without use of the Confidential Information;</li>
<li>(e) Is disclosed with the prior written approval of the ${isMutual ? 'disclosing' : 'Disclosing'} Party.</li>
</ul>

<h3>4. COMPELLED DISCLOSURE</h3>
<p>If the ${isMutual ? 'receiving' : 'Receiving'} Party is compelled by law, regulation, or legal process to disclose Confidential Information, it shall provide prompt written notice to the ${isMutual ? 'disclosing' : 'Disclosing'} Party (to the extent legally permitted) and shall cooperate with the ${isMutual ? 'disclosing' : 'Disclosing'} Party in seeking a protective order or other appropriate remedy.</p>

<h3>5. RETURN OF CONFIDENTIAL INFORMATION</h3>
<p>Upon termination of this Agreement or upon written request by the ${isMutual ? 'disclosing' : 'Disclosing'} Party, the ${isMutual ? 'receiving' : 'Receiving'} Party shall promptly return or destroy all Confidential Information and any copies thereof, and shall certify in writing that it has done so.</p>

<h3>6. TERM AND TERMINATION</h3>
<p>This Agreement shall remain in effect for a period of <strong>${form.duration} year(s)</strong> from the Effective Date, unless earlier terminated by either Party upon thirty (30) days' written notice. The obligations of confidentiality shall survive termination for a period of <strong>${form.duration} year(s)</strong> from the date of disclosure of the applicable Confidential Information.</p>

${form.includeNonSolicit ? `
<h3>7. NON-SOLICITATION</h3>
<p>During the term of this Agreement and for a period of one (1) year following its termination, neither Party shall directly or indirectly solicit, hire, or attempt to hire any employee, contractor, or consultant of the other Party without prior written consent.</p>
` : ''}

${form.includeNonCompete ? `
<h3>${form.includeNonSolicit ? '8' : '7'}. NON-COMPETITION</h3>
<p>During the term of this Agreement and for a period of one (1) year following its termination, the Receiving Party shall not engage in any business activity that directly competes with the Disclosing Party's business as it relates to the Purpose, within the geographic area where the Disclosing Party conducts such business.</p>
` : ''}

<h3>${form.includeNonSolicit && form.includeNonCompete ? '9' : form.includeNonSolicit || form.includeNonCompete ? '8' : '7'}. REMEDIES</h3>
<p>Each Party acknowledges that any breach of this Agreement may cause irreparable harm for which monetary damages would be an inadequate remedy. Accordingly, the non-breaching Party shall be entitled to seek equitable relief, including injunction and specific performance, in addition to all other remedies available at law or in equity.</p>

<h3>GOVERNING LAW</h3>
<p>This Agreement shall be governed by and construed in accordance with the laws of the State of <strong>${form.state}</strong>, without regard to its conflict of laws principles.</p>

<h3>ENTIRE AGREEMENT</h3>
<p>This Agreement constitutes the entire agreement between the Parties with respect to the subject matter hereof and supersedes all prior negotiations, representations, warranties, commitments, offers, contracts, and writings, written or oral, with respect to such subject matter.</p>

<hr/>

<h3>SIGNATURES</h3>
<p><strong>${form.partyA || '[PARTY A NAME]'}</strong></p>
<p>Signature: ________________________________<br/>
Name: ________________________________<br/>
Title: ________________________________<br/>
Date: ________________________________</p>

<p><strong>${form.partyB || '[PARTY B NAME]'}</strong></p>
<p>Signature: ________________________________<br/>
Name: ________________________________<br/>
Title: ________________________________<br/>
Date: ________________________________</p>
`
    setOutput(doc)
  }

  return (
    <ToolLayout title="NDA Generator" description="Generate a professional Non-Disclosure Agreement (mutual or one-way) with configurable parties, terms, and clauses.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="label">Agreement Type</label>
            <select className="select-field" value={form.type} onChange={e => u('type', e.target.value)}>
              <option value="mutual">Mutual NDA (Both parties share information)</option>
              <option value="one-way">One-Way NDA (One party discloses)</option>
            </select>
          </div>
          <div>
            <label className="label">Party A (Full Legal Name)</label>
            <input className="input-field" value={form.partyA} onChange={e => u('partyA', e.target.value)} placeholder="Acme Corporation" />
          </div>
          <div>
            <label className="label">Party A Address</label>
            <input className="input-field" value={form.partyAAddress} onChange={e => u('partyAAddress', e.target.value)} placeholder="123 Main St, City, State ZIP" />
          </div>
          <div>
            <label className="label">Party B (Full Legal Name)</label>
            <input className="input-field" value={form.partyB} onChange={e => u('partyB', e.target.value)} placeholder="Jane Doe Consulting LLC" />
          </div>
          <div>
            <label className="label">Party B Address</label>
            <input className="input-field" value={form.partyBAddress} onChange={e => u('partyBAddress', e.target.value)} placeholder="456 Oak Ave, City, State ZIP" />
          </div>
          <div>
            <label className="label">Purpose of Disclosure</label>
            <textarea className="input-field" rows={3} value={form.purpose} onChange={e => u('purpose', e.target.value)} placeholder="Exploring a potential business partnership involving software development..." />
          </div>
          <div>
            <label className="label">Duration (Years)</label>
            <select className="select-field" value={form.duration} onChange={e => u('duration', e.target.value)}>
              {['1','2','3','5','10'].map(y => <option key={y} value={y}>{y} year{y!=='1'?'s':''}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Governing Law (State)</label>
            <input className="input-field" value={form.state} onChange={e => u('state', e.target.value)} placeholder="California" />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.includeNonSolicit} onChange={e => u('includeNonSolicit', e.target.checked)} className="w-4 h-4 text-gold" />
              <span className="text-sm">Include Non-Solicitation</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.includeNonCompete} onChange={e => u('includeNonCompete', e.target.checked)} className="w-4 h-4 text-gold" />
              <span className="text-sm">Include Non-Compete</span>
            </label>
          </div>
          <button onClick={generate} className="btn-primary w-full">Generate NDA</button>
        </div>

        {output && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-navy font-heading">Generated Document</h3>
              <button onClick={() => downloadHTML('NDA-Agreement.html', output, 'Non-Disclosure Agreement')} className="btn-secondary text-sm py-2 px-4">
                ⬇ Download HTML
              </button>
            </div>
            <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
