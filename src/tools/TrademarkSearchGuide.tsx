import ToolLayout from '../components/ToolLayout'

export default function TrademarkSearchGuide() {
  return (
    <ToolLayout title="Trademark Search Guide" description="Step-by-step guide to conducting a comprehensive trademark search before filing.">
      <div className="max-w-3xl space-y-8">
        {[
          { step: 1, title: 'Define Your Mark', content: 'Clearly identify what you want to trademark: a word mark (text only), design mark (logo), or combination mark (text + design). Note the exact spelling, stylization, and any design elements.', tips: ['Keep your mark distinctive — avoid generic or descriptive terms', 'Consider how the mark will be used across different media', 'Identify the specific goods/services the mark will cover'] },
          { step: 2, title: 'Search the USPTO Database (TESS)', content: 'Visit the USPTO Trademark Electronic Search System (TESS) at tess2.uspto.gov. Conduct multiple searches:', tips: ['Search for exact matches of your proposed mark', 'Search for phonetic equivalents (similar-sounding marks)', 'Search for translations if your mark uses foreign words', 'Use both "Basic Word Mark Search" and "Word and/or Design Mark Search"'] },
          { step: 3, title: 'Check State Trademark Databases', content: 'Many businesses register trademarks at the state level. Check your state\'s Secretary of State website for state trademark registrations.', tips: ['Search each state where you plan to do business', 'State registrations may not appear in federal databases', 'Some states have online searchable databases'] },
          { step: 4, title: 'Search Common Law Trademarks', content: 'Not all trademarks are registered. Search for unregistered marks being used in commerce:', tips: ['Google search for the mark name', 'Search social media platforms', 'Check domain name registrations (WHOIS)', 'Search industry-specific directories and publications', 'Check business name registrations with state agencies'] },
          { step: 5, title: 'Analyze the Results', content: 'Review all search results for potential conflicts. Consider the "likelihood of confusion" standard:', tips: ['Similarity of the marks (sight, sound, meaning)', 'Similarity of the goods/services', 'Channels of trade (where products are sold)', 'Strength of the existing mark', 'Evidence of actual confusion'] },
          { step: 6, title: 'Classify Your Goods/Services', content: 'Identify the appropriate Nice Classification for your goods/services. The USPTO uses 45 classes (34 for goods, 11 for services).', tips: ['Use the USPTO ID Manual to find proper classifications', 'You can register in multiple classes (additional fees apply)', 'Be specific in your description of goods/services'] },
          { step: 7, title: 'Consider Professional Help', content: 'For high-value marks, consider hiring a trademark attorney or professional search firm:', tips: ['Comprehensive searches cost $300-$2,000', 'Attorney filing typically costs $750-$2,000+', 'Professional searches check databases you may not have access to', 'An attorney can assess likelihood of confusion more accurately'] },
          { step: 8, title: 'File Your Application', content: 'If your search is clear, file your trademark application with the USPTO:', tips: ['TEAS Plus application: $250/class (stricter requirements)', 'TEAS Standard application: $350/class', 'Processing takes 8-12 months typically', 'You can file based on "use in commerce" or "intent to use"', 'Respond to any Office Actions within 6 months'] },
        ].map(s => (
          <div key={s.step} className="card">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-bold shrink-0">{s.step}</div>
              <div>
                <h3 className="text-lg font-bold text-navy font-heading">{s.title}</h3>
                <p className="text-gray-700 mt-2">{s.content}</p>
                <ul className="mt-3 space-y-1">
                  {s.tips.map((t, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-gold">•</span>{t}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}

        <div className="card bg-navy text-white">
          <h3 className="text-lg font-bold font-heading text-gold mb-3">📊 Trademark Filing Costs Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-1 border-b border-white/20"><span>USPTO TEAS Plus Filing</span><span>$250/class</span></div>
            <div className="flex justify-between py-1 border-b border-white/20"><span>USPTO TEAS Standard Filing</span><span>$350/class</span></div>
            <div className="flex justify-between py-1 border-b border-white/20"><span>Professional Search</span><span>$300–$2,000</span></div>
            <div className="flex justify-between py-1 border-b border-white/20"><span>Attorney Fees</span><span>$750–$2,000+</span></div>
            <div className="flex justify-between py-1"><span>Maintenance (Years 5-6)</span><span>$225/class</span></div>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
