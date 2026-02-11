import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function TermsOfServiceGenerator() {
  const [f, setF] = useState({ company: '', website: '', email: '', state: 'Delaware', allowsUserContent: true, hasSubscription: false, hasRefund: true, refundDays: '30', minAge: '18', arbitration: true })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `
<h2>TERMS OF SERVICE</h2>
<p><strong>Effective Date: ${today()}</strong></p>
<p>Welcome to <strong>${f.website || '[WEBSITE]'}</strong>. These Terms of Service ("Terms") govern your access to and use of the website and services provided by <strong>${f.company || '[COMPANY]'}</strong> ("Company," "we," "us," or "our").</p>
<p>By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access the Service.</p>

<h3>1. ACCOUNTS</h3>
<p>When you create an account with us, you must provide accurate, complete, and current information. You are responsible for safeguarding your password and for all activities that occur under your account. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</p>

<h3>2. ACCEPTABLE USE</h3>
<p>You agree not to use the Service to:</p>
<ul>
<li>Violate any applicable law, regulation, or third-party rights</li>
<li>Upload or transmit viruses, malware, or other malicious code</li>
<li>Engage in unauthorized data collection or scraping</li>
<li>Impersonate any person or entity</li>
<li>Interfere with or disrupt the Service or servers</li>
<li>Attempt to gain unauthorized access to any part of the Service</li>
</ul>

${f.allowsUserContent ? `<h3>3. USER CONTENT</h3>
<p>You retain ownership of content you submit to the Service ("User Content"). By submitting User Content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display such content in connection with operating the Service.</p>
<p>You represent that you own or have the necessary rights to submit User Content and that it does not violate any third-party rights.</p>
<p>We reserve the right to remove any User Content that violates these Terms or is otherwise objectionable, at our sole discretion.</p>` : ''}

<h3>${f.allowsUserContent ? '4' : '3'}. INTELLECTUAL PROPERTY</h3>
<p>The Service and its original content (excluding User Content), features, and functionality are and will remain the exclusive property of <strong>${f.company || '[COMPANY]'}</strong>. The Service is protected by copyright, trademark, and other laws. Our trademarks may not be used without our prior written consent.</p>

${f.hasSubscription ? `<h3>SUBSCRIPTIONS AND BILLING</h3>
<p>Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring basis. Billing cycles are set on a monthly or annual basis, depending on the subscription plan you select.</p>
<p>You may cancel your subscription at any time. Cancellation will take effect at the end of the current billing period.</p>` : ''}

${f.hasRefund ? `<h3>REFUND POLICY</h3>
<p>If you are not satisfied with the Service, you may request a refund within <strong>${f.refundDays} days</strong> of your purchase. Refund requests should be sent to <strong>${f.email || '[EMAIL]'}</strong>.</p>` : ''}

<h3>TERMINATION</h3>
<p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason, including breach of these Terms. Upon termination, your right to use the Service will immediately cease.</p>

<h3>LIMITATION OF LIABILITY</h3>
<p>IN NO EVENT SHALL ${(f.company || '[COMPANY]').toUpperCase()}, ITS DIRECTORS, EMPLOYEES, PARTNERS, AGENTS, SUPPLIERS, OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR USE OF THE SERVICE.</p>

<h3>DISCLAIMER</h3>
<p>THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>

${f.arbitration ? `<h3>DISPUTE RESOLUTION</h3>
<p>Any disputes arising from these Terms shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. The arbitration shall take place in the State of <strong>${f.state}</strong>. Each party shall bear its own costs of arbitration.</p>
<p><strong>CLASS ACTION WAIVER:</strong> You agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated, or representative action.</p>` : ''}

<h3>GOVERNING LAW</h3>
<p>These Terms shall be governed by the laws of the State of <strong>${f.state}</strong>, without regard to its conflict of law provisions.</p>

<h3>CHANGES TO TERMS</h3>
<p>We reserve the right to modify or replace these Terms at any time. Material changes will be notified at least 30 days prior to becoming effective. Continued use of the Service after changes constitutes acceptance of the new Terms.</p>

<h3>AGE REQUIREMENT</h3>
<p>You must be at least <strong>${f.minAge} years old</strong> to use this Service.</p>

<h3>CONTACT US</h3>
<p>If you have questions about these Terms, contact us at: <strong>${f.email || '[EMAIL]'}</strong></p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Terms of Service Generator" description="Create comprehensive terms of service for your website or application.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Company Name</label><input className="input-field" value={f.company} onChange={e => u('company', e.target.value)} placeholder="My Company Inc." /></div>
          <div><label className="label">Website URL</label><input className="input-field" value={f.website} onChange={e => u('website', e.target.value)} placeholder="https://example.com" /></div>
          <div><label className="label">Contact Email</label><input className="input-field" value={f.email} onChange={e => u('email', e.target.value)} /></div>
          <div><label className="label">Governing State</label><input className="input-field" value={f.state} onChange={e => u('state', e.target.value)} /></div>
          <div><label className="label">Minimum Age</label><input className="input-field" value={f.minAge} onChange={e => u('minAge', e.target.value)} /></div>
          <div className="space-y-2">
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.allowsUserContent} onChange={e => u('allowsUserContent', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Allows User Content</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.hasSubscription} onChange={e => u('hasSubscription', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Has Subscription/Billing</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.hasRefund} onChange={e => u('hasRefund', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Include Refund Policy</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.arbitration} onChange={e => u('arbitration', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Binding Arbitration Clause</span></label>
          </div>
          {f.hasRefund && <div><label className="label">Refund Period (days)</label><input className="input-field" value={f.refundDays} onChange={e => u('refundDays', e.target.value)} /></div>}
          <button onClick={generate} className="btn-primary w-full">Generate Terms of Service</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Terms-of-Service.html', output, 'Terms of Service')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button>
          </div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
