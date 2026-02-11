import { useState } from 'react'
import ToolLayout from '../components/ToolLayout'
import { downloadHTML, today } from '../utils/helpers'

export default function CookiePolicyGenerator() {
  const [f, setF] = useState({ company: '', website: '', email: '', essential: true, analytics: true, marketing: false, thirdParty: 'Google Analytics' })
  const u = (k: string, v: any) => setF({...f, [k]: v})
  const [output, setOutput] = useState('')

  function generate() {
    const doc = `<h2>COOKIE POLICY</h2>
<p><strong>Last Updated: ${today()}</strong></p>
<p>This Cookie Policy explains how <strong>${f.company || '[COMPANY]'}</strong> ("we," "us," or "our") uses cookies and similar technologies on <strong>${f.website || '[WEBSITE]'}</strong>.</p>

<h3>1. WHAT ARE COOKIES?</h3>
<p>Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners. Cookies can be "persistent" (remaining on your device until deleted) or "session" (deleted when you close your browser).</p>

<h3>2. COOKIES WE USE</h3>
${f.essential ? `<h4>Essential Cookies</h4><p>These cookies are strictly necessary for the website to function. They enable core functionality such as security, network management, and accessibility. You cannot opt out of these cookies.</p>
<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><tr><th>Cookie</th><th>Purpose</th><th>Duration</th></tr>
<tr><td>session_id</td><td>Maintains user session</td><td>Session</td></tr>
<tr><td>csrf_token</td><td>Security - prevents cross-site request forgery</td><td>Session</td></tr>
<tr><td>cookie_consent</td><td>Stores your cookie preferences</td><td>1 year</td></tr></table>` : ''}

${f.analytics ? `<h4>Analytics Cookies</h4><p>These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.</p>
<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><tr><th>Cookie</th><th>Purpose</th><th>Duration</th></tr>
<tr><td>_ga</td><td>Google Analytics - distinguishes users</td><td>2 years</td></tr>
<tr><td>_ga_*</td><td>Google Analytics - maintains session state</td><td>2 years</td></tr>
<tr><td>_gid</td><td>Google Analytics - distinguishes users</td><td>24 hours</td></tr></table>` : ''}

${f.marketing ? `<h4>Marketing Cookies</h4><p>These cookies track your online activity to help advertisers deliver more relevant advertising or to limit how many times you see an ad.</p>
<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><tr><th>Cookie</th><th>Purpose</th><th>Duration</th></tr>
<tr><td>_fbp</td><td>Facebook - tracks visits across websites</td><td>3 months</td></tr>
<tr><td>ads/ga-audiences</td><td>Google Ads - remarketing</td><td>Session</td></tr></table>` : ''}

<h3>3. THIRD-PARTY COOKIES</h3>
<p>We use the following third-party services that may set cookies: <strong>${f.thirdParty || 'None'}</strong>. These third parties have their own privacy policies addressing how they use the information they collect.</p>

<h3>4. MANAGING COOKIES</h3>
<p>You can control and manage cookies in the following ways:</p>
<ul>
<li><strong>Browser Settings:</strong> Most browsers allow you to refuse or delete cookies through settings</li>
<li><strong>Our Cookie Banner:</strong> When you first visit our site, you can choose which cookie categories to accept</li>
<li><strong>Opt-Out Links:</strong> Google Analytics opt-out: <em>tools.google.com/dlpage/gaoptout</em></li>
</ul>
<p>Please note that disabling cookies may affect the functionality of this website.</p>

<h3>5. UPDATES TO THIS POLICY</h3>
<p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>

<h3>6. CONTACT US</h3>
<p>If you have questions about our use of cookies, contact us at: <strong>${f.email || '[EMAIL]'}</strong></p>`
    setOutput(doc)
  }

  return (
    <ToolLayout title="Cookie Policy Generator" description="Generate cookie policies compliant with EU regulations and best practices.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div><label className="label">Company Name</label><input className="input-field" value={f.company} onChange={e => u('company', e.target.value)} /></div>
          <div><label className="label">Website URL</label><input className="input-field" value={f.website} onChange={e => u('website', e.target.value)} /></div>
          <div><label className="label">Contact Email</label><input className="input-field" value={f.email} onChange={e => u('email', e.target.value)} /></div>
          <div className="space-y-2">
            <label className="label">Cookie Types Used</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.essential} onChange={e => u('essential', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Essential Cookies</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.analytics} onChange={e => u('analytics', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Analytics Cookies</span></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.marketing} onChange={e => u('marketing', e.target.checked)} className="w-4 h-4" /><span className="text-sm">Marketing Cookies</span></label>
          </div>
          <div><label className="label">Third-Party Services</label><input className="input-field" value={f.thirdParty} onChange={e => u('thirdParty', e.target.value)} /></div>
          <button onClick={generate} className="btn-primary w-full">Generate Cookie Policy</button>
        </div>
        {output && <div>
          <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-navy font-heading">Generated Document</h3>
            <button onClick={() => downloadHTML('Cookie-Policy.html', output, 'Cookie Policy')} className="btn-secondary text-sm py-2 px-4">⬇ Download</button></div>
          <div className="document-output text-sm max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: output }} />
        </div>}
      </div>
    </ToolLayout>
  )
}
