import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function PrivacyPolicyGenerator() {
  const [f, setF] = useState({ company: '', website: '', email: '', country: 'US', gdpr: true, ccpa: true, collectsEmail: true, collectsPayment: true, collectsAnalytics: true, collectsCookies: true, collectsLocation: false, thirdParties: 'Google Analytics, Stripe', dataRetention: '2 years', minorAge: '13' })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `
<h2>PRIVACY POLICY</h2>
<p><strong>Last Updated: ${today()}</strong></p>
<p><strong>${f.company || '[COMPANY NAME]'}</strong> ("we," "us," or "our") operates <strong>${f.website || '[WEBSITE URL]'}</strong>. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>

<h3>1. INFORMATION WE COLLECT</h3>
<p>We may collect the following types of information:</p>
<h4>1.1 Personal Information</h4>
<ul>
${f.collectsEmail ? '<li>Name and email address</li>' : ''}
${f.collectsPayment ? '<li>Payment and billing information</li>' : ''}
<li>Contact information you voluntarily provide</li>
</ul>
<h4>1.2 Automatically Collected Information</h4>
<ul>
${f.collectsAnalytics ? '<li>IP address, browser type, operating system</li>' : ''}
${f.collectsCookies ? '<li>Cookies and tracking technologies</li>' : ''}
${f.collectsLocation ? '<li>Approximate geographic location</li>' : ''}
<li>Pages visited, time spent, referring URLs</li>
</ul>

<h3>2. HOW WE USE YOUR INFORMATION</h3>
<p>We use the collected information for the following purposes:</p>
<ul>
<li>To provide, maintain, and improve our services</li>
<li>To process transactions and send related communications</li>
<li>To respond to your inquiries and provide customer support</li>
<li>To send periodic emails regarding updates or promotions (with opt-out)</li>
<li>To monitor and analyze usage trends and preferences</li>
<li>To detect, prevent, and address technical issues and security threats</li>
</ul>

<h3>3. LEGAL BASIS FOR PROCESSING (GDPR)</h3>
${f.gdpr ? `<p>If you are located in the European Economic Area (EEA), our legal bases for processing your personal data include:</p>
<ul>
<li><strong>Consent:</strong> You have given clear consent for us to process your personal data for a specific purpose.</li>
<li><strong>Contract:</strong> Processing is necessary for the performance of a contract with you.</li>
<li><strong>Legitimate Interests:</strong> Processing is necessary for our legitimate interests, provided those interests are not overridden by your rights.</li>
<li><strong>Legal Obligation:</strong> Processing is necessary for compliance with a legal obligation.</li>
</ul>` : '<p>Not applicable.</p>'}

<h3>4. SHARING OF INFORMATION</h3>
<p>We may share your information with:</p>
<ul>
<li><strong>Service Providers:</strong> ${f.thirdParties || 'Third-party vendors who assist in operating our website'}</li>
<li><strong>Legal Requirements:</strong> When required by law, subpoena, or governmental request</li>
<li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
</ul>
<p>We do not sell your personal information to third parties.</p>

<h3>5. DATA RETENTION</h3>
<p>We retain your personal information for <strong>${f.dataRetention}</strong> or as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.</p>

<h3>6. COOKIES AND TRACKING</h3>
${f.collectsCookies ? `<p>We use cookies and similar tracking technologies to track activity on our website. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some portions of our website may not function properly.</p>
<p>Types of cookies we use:</p>
<ul>
<li><strong>Essential Cookies:</strong> Required for the website to function</li>
<li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the website</li>
<li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
</ul>` : '<p>We do not use cookies on this website.</p>'}

${f.gdpr ? `<h3>7. YOUR RIGHTS UNDER GDPR</h3>
<p>If you are a resident of the EEA, you have the following data protection rights:</p>
<ul>
<li><strong>Right of Access:</strong> Request copies of your personal data</li>
<li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
<li><strong>Right to Erasure:</strong> Request deletion of your personal data</li>
<li><strong>Right to Restrict Processing:</strong> Request restriction of processing</li>
<li><strong>Right to Data Portability:</strong> Request transfer of your data</li>
<li><strong>Right to Object:</strong> Object to processing of your personal data</li>
<li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
</ul>
<p>To exercise these rights, contact us at <strong>${f.email || '[EMAIL]'}</strong>. We will respond within 30 days.</p>` : ''}

${f.ccpa ? `<h3>${f.gdpr ? '8' : '7'}. YOUR RIGHTS UNDER CCPA</h3>
<p>If you are a California resident, you have the following rights under the California Consumer Privacy Act:</p>
<ul>
<li><strong>Right to Know:</strong> Request disclosure of personal information collected about you</li>
<li><strong>Right to Delete:</strong> Request deletion of your personal information</li>
<li><strong>Right to Opt-Out:</strong> Opt out of the sale of personal information (we do not sell personal information)</li>
<li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your rights</li>
</ul>
<p>To exercise these rights, contact us at <strong>${f.email || '[EMAIL]'}</strong>.</p>` : ''}

<h3>CHILDREN'S PRIVACY</h3>
<p>Our website is not intended for children under the age of <strong>${f.minorAge}</strong>. We do not knowingly collect personal information from children under ${f.minorAge}. If you believe we have collected such information, please contact us immediately.</p>

<h3>SECURITY</h3>
<p>We implement reasonable administrative, technical, and physical safeguards to protect your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure.</p>

<h3>CHANGES TO THIS POLICY</h3>
<p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.</p>

<h3>CONTACT US</h3>
<p>If you have questions about this Privacy Policy, please contact us at:<br/>
<strong>${f.company || '[COMPANY NAME]'}</strong><br/>
Email: <strong>${f.email || '[EMAIL]'}</strong><br/>
Website: <strong>${f.website || '[WEBSITE]'}</strong></p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Privacy Policy Generator" description="Generate GDPR and CCPA compliant privacy policies for your website or app.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Company/Website Name</label><input className="input-field" value={f.company} onChange={e => u('company', e.target.value)} placeholder="My Company Inc." /></div>
          <div><label className="label">Website URL</label><input className="input-field" value={f.website} onChange={e => u('website', e.target.value)} placeholder="https://example.com" /></div>
          <div><label className="label">Contact Email</label><input className="input-field" value={f.email} onChange={e => u('email', e.target.value)} placeholder="privacy@example.com" /></div>
          <div className="space-y-2">
            <label className="label">Compliance</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.gdpr} onChange={e => u('gdpr', e.target.checked)} className="w-4 h-4" /><span className="text-sm">GDPR (EU users)</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.ccpa} onChange={e => u('ccpa', e.target.checked)} className="w-4 h-4" /><span className="text-sm">CCPA (California users)</span></label>
          </div>
          <div className="space-y-2">
            <label className="label">Data Collected</label>
            {[['collectsEmail','Email/Name'],['collectsPayment','Payment Info'],['collectsAnalytics','Analytics'],['collectsCookies','Cookies'],['collectsLocation','Location']].map(([k,l]) => (
              <label key={k} className="flex items-center gap-2"><input type="checkbox" checked={f[k as keyof typeof f] as boolean} onChange={e => u(k, e.target.checked)} className="w-4 h-4" /><span className="text-sm">{l}</span></label>
            ))}
          </div>
          <div><label className="label">Third-Party Services</label><input className="input-field" value={f.thirdParties} onChange={e => u('thirdParties', e.target.value)} /></div>
          <div><label className="label">Data Retention Period</label><input className="input-field" value={f.dataRetention} onChange={e => u('dataRetention', e.target.value)} /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Privacy Policy</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Privacy-Policy.html', output, 'Privacy Policy')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button>
          </div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
