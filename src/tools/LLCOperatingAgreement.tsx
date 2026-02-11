import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today, US_STATES } from '../utils/helpers'

export default function LLCOperatingAgreement() {
  const [f, setF] = useState({ name: '', state: 'Delaware', members: '1', member1: '', member1pct: '100', member2: '', member2pct: '0', manager: '', purpose: '', capitalA: '', capitalB: '', fiscal: 'Calendar Year (Jan-Dec)' })
  const u = (k: string, v: string) => setF({ ...f, [k]: v })
  const [output, setOutput] = useState('')

  function generate() {
    const multi = parseInt(f.members) > 1
    const doc = `
<h2>OPERATING AGREEMENT OF ${(f.name || '[LLC NAME]').toUpperCase()}</h2>
<p>A ${f.state} Limited Liability Company</p>
<hr/>
<p>This Operating Agreement (this "<strong>Agreement</strong>") of <strong>${f.name || '[LLC NAME]'}</strong> (the "<strong>Company</strong>"), a limited liability company organized under the laws of the State of <strong>${f.state}</strong>, is entered into and effective as of <strong>${today()}</strong>, by and among the undersigned Member${multi ? 's' : ''}.</p>

<h3>ARTICLE I — FORMATION</h3>
<p><strong>1.1 Formation.</strong> The Company was formed as a ${f.state} limited liability company by filing Articles of Organization with the ${f.state} Secretary of State on ________________.</p>
<p><strong>1.2 Name.</strong> The name of the Company is <strong>${f.name || '[LLC NAME]'}</strong>.</p>
<p><strong>1.3 Purpose.</strong> The purpose of the Company is to ${f.purpose || 'engage in any lawful business activity permitted under the laws of the State of ' + f.state}.</p>
<p><strong>1.4 Registered Agent.</strong> The registered agent and office of the Company shall be as set forth in the Articles of Organization or as subsequently changed by the ${multi ? 'Members' : 'Member'}.</p>
<p><strong>1.5 Term.</strong> The Company shall continue in perpetuity unless dissolved in accordance with this Agreement or applicable law.</p>

<h3>ARTICLE II — MEMBERS AND CAPITAL CONTRIBUTIONS</h3>
<p><strong>2.1 Members.</strong> The ${multi ? 'Members' : 'Member'} of the Company, their respective ownership interests, and initial capital contributions are as follows:</p>
<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">
<tr><th>Member Name</th><th>Ownership %</th><th>Capital Contribution</th></tr>
<tr><td>${f.member1 || '[MEMBER 1]'}</td><td>${f.member1pct}%</td><td>$${f.capitalA || '0'}</td></tr>
${multi ? `<tr><td>${f.member2 || '[MEMBER 2]'}</td><td>${f.member2pct}%</td><td>$${f.capitalB || '0'}</td></tr>` : ''}
</table>
<p><strong>2.2 Additional Contributions.</strong> No Member shall be required to make additional capital contributions without the unanimous written consent of all Members.</p>

<h3>ARTICLE III — MANAGEMENT</h3>
<p><strong>3.1 Management.</strong> The Company shall be ${multi ? 'manager-managed' : 'member-managed'}. ${multi ? `The Manager shall be <strong>${f.manager || f.member1 || '[MANAGER NAME]'}</strong>.` : `The sole Member shall manage the Company.`}</p>
<p><strong>3.2 Authority.</strong> The ${multi ? 'Manager' : 'Member'} shall have full authority to manage and operate the Company, including the authority to:</p>
<ul>
<li>(a) Enter into contracts and agreements on behalf of the Company;</li>
<li>(b) Open and maintain bank accounts;</li>
<li>(c) Hire employees and independent contractors;</li>
<li>(d) Acquire, hold, and dispose of property;</li>
<li>(e) Borrow money and incur indebtedness.</li>
</ul>
${multi ? `<p><strong>3.3 Major Decisions.</strong> The following actions shall require the unanimous consent of all Members: (i) amending this Agreement; (ii) admitting new Members; (iii) selling all or substantially all Company assets; (iv) dissolving the Company; (v) incurring debt exceeding $50,000.</p>` : ''}

<h3>ARTICLE IV — DISTRIBUTIONS AND ALLOCATIONS</h3>
<p><strong>4.1 Distributions.</strong> Distributions of net profits shall be made to the Members in proportion to their respective ownership interests, at such times and in such amounts as determined by the ${multi ? 'Manager' : 'Member'}.</p>
<p><strong>4.2 Tax Allocations.</strong> For income tax purposes, the Company's net profits and losses shall be allocated among the Members in accordance with their respective ownership interests.</p>
<p><strong>4.3 Fiscal Year.</strong> The fiscal year of the Company shall be the ${f.fiscal}.</p>

<h3>ARTICLE V — TRANSFER OF MEMBERSHIP INTERESTS</h3>
<p><strong>5.1 Restrictions on Transfer.</strong> No Member may sell, assign, transfer, pledge, or otherwise dispose of or encumber all or any portion of their membership interest without the prior written consent of ${multi ? 'all other Members' : 'the Member'}.</p>
<p><strong>5.2 Right of First Refusal.</strong> ${multi ? 'Before any Member may transfer their interest to a third party, the other Members shall have a right of first refusal to purchase such interest on the same terms and conditions.' : 'Not applicable to single-member LLC.'}</p>

<h3>ARTICLE VI — DISSOLUTION</h3>
<p><strong>6.1 Events of Dissolution.</strong> The Company shall be dissolved upon: (i) the unanimous written consent of all Members; (ii) entry of a judicial decree of dissolution; or (iii) any event that makes it unlawful for the Company to continue.</p>
<p><strong>6.2 Winding Up.</strong> Upon dissolution, the ${multi ? 'Manager' : 'Member'} shall wind up the Company's affairs, pay all debts and liabilities, and distribute remaining assets to the Members in accordance with their ownership interests.</p>

<h3>ARTICLE VII — MISCELLANEOUS</h3>
<p><strong>7.1 Governing Law.</strong> This Agreement shall be governed by the laws of the State of <strong>${f.state}</strong>.</p>
<p><strong>7.2 Entire Agreement.</strong> This Agreement constitutes the entire agreement among the Members with respect to the Company and supersedes all prior agreements and understandings.</p>
<p><strong>7.3 Amendments.</strong> This Agreement may be amended only by a written instrument signed by all Members.</p>
<p><strong>7.4 Severability.</strong> If any provision of this Agreement is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.</p>

<hr/>
<h3>SIGNATURES</h3>
<p><strong>${f.member1 || '[MEMBER 1]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>
${multi ? `<p><strong>${f.member2 || '[MEMBER 2]'}</strong><br/>Signature: ________________________________<br/>Date: ________________________________</p>` : ''}
`
    setOutput(doc)
  }

  return (
    <ToolLayout title="LLC Operating Agreement Builder" description="Create a comprehensive LLC operating agreement template for single-member or multi-member LLCs.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">LLC Name</label><input className="input-field" value={f.name} onChange={e => u('name', e.target.value)} placeholder="My Company LLC" /></div>
          <div><label className="label">State of Formation</label><select className="select-field" value={f.state} onChange={e => u('state', e.target.value)}>{US_STATES.map(s => <option key={s}>{s}</option>)}</select></div>
          <div><label className="label">Number of Members</label><select className="select-field" value={f.members} onChange={e => u('members', e.target.value)}><option value="1">Single Member</option><option value="2">Multi-Member (2)</option></select></div>
          <div><label className="label">Member 1 Name</label><input className="input-field" value={f.member1} onChange={e => u('member1', e.target.value)} placeholder="John Smith" /></div>
          <div><label className="label">Member 1 Ownership %</label><input className="input-field" type="number" value={f.member1pct} onChange={e => u('member1pct', e.target.value)} /></div>
          <div><label className="label">Member 1 Capital Contribution ($)</label><input className="input-field" type="number" value={f.capitalA} onChange={e => u('capitalA', e.target.value)} placeholder="10000" /></div>
          {f.members === '2' && <>
            <div><label className="label">Member 2 Name</label><input className="input-field" value={f.member2} onChange={e => u('member2', e.target.value)} /></div>
            <div><label className="label">Member 2 Ownership %</label><input className="input-field" type="number" value={f.member2pct} onChange={e => u('member2pct', e.target.value)} /></div>
            <div><label className="label">Member 2 Capital Contribution ($)</label><input className="input-field" type="number" value={f.capitalB} onChange={e => u('capitalB', e.target.value)} /></div>
            <div><label className="label">Manager Name</label><input className="input-field" value={f.manager} onChange={e => u('manager', e.target.value)} placeholder="Managing member name" /></div>
          </>}
          <div><label className="label">Business Purpose</label><textarea className="input-field" rows={2} value={f.purpose} onChange={e => u('purpose', e.target.value)} placeholder="e.g., provide software consulting services..." /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Operating Agreement</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('LLC-Operating-Agreement.html', output, `Operating Agreement — ${f.name}`)} className="btn-secondary text-sm py-2 px-4">⬇ Download</button>
          </div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
