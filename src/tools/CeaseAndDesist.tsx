import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function CeaseAndDesist() {
  const [f, setF] = useState({ sender: '', senderAddr: '', recipient: '', recipientAddr: '', type: 'ip', description: '', demandDate: '', state: 'New York' })
  const u = (k: string, v: string) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  const types: Record<string, string> = {
    ip: 'Intellectual Property Infringement',
    harassment: 'Harassment',
    defamation: 'Defamation',
    debt: 'Debt Collection',
    breach: 'Breach of Contract',
    trademark: 'Trademark Infringement'
  }

  function generate() {
    const doc = `<h2>CEASE AND DESIST LETTER</h2>
<p style="text-align:right">${today()}</p>
<p><strong>SENT VIA CERTIFIED MAIL</strong></p>
<p>${f.recipient || '[RECIPIENT NAME]'}<br/>${f.recipientAddr || '[RECIPIENT ADDRESS]'}</p>
<p>Re: <strong>Cease and Desist — ${types[f.type]}</strong></p>
<p>Dear ${f.recipient || '[RECIPIENT]'},</p>

<p>This letter serves as formal notice that you must <strong>immediately cease and desist</strong> from the following activity:</p>
<p><em>${f.description || '[DESCRIBE THE INFRINGING OR HARMFUL ACTIVITY IN DETAIL]'}</em></p>

${f.type === 'ip' || f.type === 'trademark' ? `
<p>The above-described activity constitutes infringement of intellectual property rights owned by <strong>${f.sender || '[SENDER]'}</strong>. These rights are protected under applicable federal and state law, including but not limited to the Copyright Act (17 U.S.C. § 101 et seq.)${f.type === 'trademark' ? ' and the Lanham Act (15 U.S.C. § 1051 et seq.)' : ''}.</p>
<p>My/Our rights in this intellectual property have been established through [registration/creation/use in commerce], and your unauthorized use constitutes willful infringement that has caused and continues to cause damages.</p>` : ''}

${f.type === 'harassment' ? `
<p>The above-described conduct constitutes harassment under applicable state and federal law. This behavior is unwelcome, unwanted, and is causing significant distress and harm.</p>
<p>You are hereby placed on notice that any further harassment will result in immediate legal action, including but not limited to seeking a restraining order and filing appropriate civil claims for damages.</p>` : ''}

${f.type === 'defamation' ? `
<p>The above-described statements are false, defamatory, and have been published to third parties, causing damage to my/our reputation and livelihood. These statements constitute defamation (libel/slander) under the laws of the State of ${f.state}.</p>
<p>You are hereby demanded to immediately remove, retract, and publicly correct any and all defamatory statements, and to refrain from making any further false statements.</p>` : ''}

${f.type === 'breach' ? `
<p>The above-described activity constitutes a material breach of the agreement between the parties dated [AGREEMENT DATE]. Specifically, you have violated the following provisions: [SPECIFY SECTIONS/CLAUSES].</p>
<p>You are hereby demanded to cure this breach immediately and to fulfill your obligations under the agreement.</p>` : ''}

${f.type === 'debt' ? `
<p>This letter is to demand payment of the outstanding debt in the amount of $[AMOUNT], which has been due and payable since [DUE DATE]. Despite previous requests, you have failed to remit payment.</p>
<p>You are hereby demanded to remit full payment within the timeframe specified below.</p>` : ''}

<h3>DEMAND</h3>
<p>I/We hereby demand that you:</p>
<ol>
<li><strong>Immediately cease and desist</strong> all activity described above;</li>
<li><strong>Confirm in writing</strong> within <strong>${f.demandDate || 'ten (10) business days'}</strong> of receipt of this letter that you have complied with all demands herein;</li>
<li><strong>Preserve all evidence</strong> related to the above-described activity, including but not limited to documents, communications, and electronic records.</li>
</ol>

<h3>CONSEQUENCES OF NON-COMPLIANCE</h3>
<p>If you fail to comply with the demands set forth in this letter, I/we will have no choice but to pursue all available legal remedies, which may include:</p>
<ul>
<li>Filing a lawsuit seeking monetary damages, including actual damages, statutory damages, and punitive damages;</li>
<li>Seeking injunctive relief from a court of competent jurisdiction;</li>
<li>Recovery of attorney's fees and costs of litigation;</li>
<li>Any other relief deemed appropriate by the court.</li>
</ul>

<p>This letter is written without prejudice to any and all rights and remedies, all of which are expressly reserved. Nothing in this letter shall be deemed an admission of any fact or a waiver of any right.</p>

<p>Govern yourself accordingly.</p>

<p>Sincerely,</p>
<p>________________________________<br/><strong>${f.sender || '[SENDER NAME]'}</strong><br/>${f.senderAddr || '[SENDER ADDRESS]'}</p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Cease & Desist Letter Generator" description="Generate cease and desist letters for IP infringement, harassment, defamation, and more.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Your Name / Company</label><input className="input-field" value={f.sender} onChange={e => u('sender', e.target.value)} /></div>
          <div><label className="label">Your Address</label><input className="input-field" value={f.senderAddr} onChange={e => u('senderAddr', e.target.value)} /></div>
          <div><label className="label">Recipient Name</label><input className="input-field" value={f.recipient} onChange={e => u('recipient', e.target.value)} /></div>
          <div><label className="label">Recipient Address</label><input className="input-field" value={f.recipientAddr} onChange={e => u('recipientAddr', e.target.value)} /></div>
          <div><label className="label">Type of Cease & Desist</label><select className="select-field" value={f.type} onChange={e => u('type', e.target.value)}>{Object.entries(types).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
          <div><label className="label">Description of Activity</label><textarea className="input-field" rows={4} value={f.description} onChange={e => u('description', e.target.value)} placeholder="Describe the specific infringing or harmful activity..." /></div>
          <div><label className="label">Compliance Deadline</label><input className="input-field" value={f.demandDate} onChange={e => u('demandDate', e.target.value)} placeholder="ten (10) business days" /></div>
          <div><label className="label">Governing State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Cease & Desist</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Cease-and-Desist.html', output, 'Cease and Desist Letter')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
