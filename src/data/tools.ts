export interface Tool {
  slug: string
  name: string
  description: string
  category: 'generator' | 'calculator' | 'reference'
  icon: string
}

export const toolsData: Tool[] = [
  { slug: 'nda-generator', name: 'NDA Generator', description: 'Generate mutual or one-way Non-Disclosure Agreements with configurable parties and terms.', category: 'generator', icon: '🔒' },
  { slug: 'llc-operating-agreement', name: 'LLC Operating Agreement Builder', description: 'Create a comprehensive LLC operating agreement template for your business.', category: 'generator', icon: '🏢' },
  { slug: 'freelance-contract-generator', name: 'Freelance Contract Generator', description: 'Build professional freelance service contracts with scope, payment, and IP terms.', category: 'generator', icon: '✍️' },
  { slug: 'privacy-policy-generator', name: 'Privacy Policy Generator', description: 'Generate GDPR and CCPA compliant privacy policies for your website or app.', category: 'generator', icon: '🛡️' },
  { slug: 'terms-of-service-generator', name: 'Terms of Service Generator', description: 'Create comprehensive terms of service for websites and applications.', category: 'generator', icon: '📋' },
  { slug: 'cookie-policy-generator', name: 'Cookie Policy Generator', description: 'Generate cookie policies compliant with EU regulations and best practices.', category: 'generator', icon: '🍪' },
  { slug: 'non-compete-agreement', name: 'Non-Compete Agreement Builder', description: 'Create enforceable non-compete agreements with customizable restrictions.', category: 'generator', icon: '🚫' },
  { slug: 'employment-offer-letter', name: 'Employment Offer Letter Template', description: 'Generate professional employment offer letters with salary, benefits, and terms.', category: 'generator', icon: '💼' },
  { slug: 'independent-contractor-agreement', name: 'Independent Contractor Agreement', description: 'Build contractor agreements that clearly define the working relationship.', category: 'generator', icon: '🤝' },
  { slug: 'cease-and-desist', name: 'Cease & Desist Letter Generator', description: 'Generate cease and desist letters for IP infringement, harassment, and more.', category: 'generator', icon: '⛔' },
  { slug: 'power-of-attorney', name: 'Power of Attorney Form Guide', description: 'Guided power of attorney form creation with type selection and requirements.', category: 'generator', icon: '📜' },
  { slug: 'small-claims-calculator', name: 'Small Claims Court Calculator', description: 'Calculate small claims court limits, filing fees, and procedures by state.', category: 'calculator', icon: '⚖️' },
  { slug: 'statute-of-limitations', name: 'Statute of Limitations Lookup', description: 'Look up statute of limitations by state and case type for civil and criminal matters.', category: 'calculator', icon: '⏱️' },
  { slug: 'legal-fee-estimator', name: 'Legal Fee Estimator', description: 'Estimate attorney fees for common legal matters based on case type and location.', category: 'calculator', icon: '💰' },
  { slug: 'court-filing-fee-calculator', name: 'Court Filing Fee Calculator', description: 'Calculate court filing fees for various case types across different jurisdictions.', category: 'calculator', icon: '🏛️' },
  { slug: 'child-support-estimator', name: 'Child Support Estimator', description: 'Estimate child support payments based on income, custody, and state guidelines.', category: 'calculator', icon: '👶' },
  { slug: 'divorce-cost-calculator', name: 'Divorce Cost Calculator', description: 'Estimate total divorce costs including attorney fees, filing fees, and mediation.', category: 'calculator', icon: '💔' },
  { slug: 'will-checklist-generator', name: 'Will Checklist Generator', description: 'Generate a comprehensive checklist for creating your last will and testament.', category: 'generator', icon: '📝' },
  { slug: 'lease-agreement-builder', name: 'Lease Agreement Template Builder', description: 'Create residential lease agreements with customizable terms and clauses.', category: 'generator', icon: '🏠' },
  { slug: 'eviction-notice-generator', name: 'Eviction Notice Generator', description: 'Generate proper eviction notices with correct legal language and timelines.', category: 'generator', icon: '🚪' },
  { slug: 'business-name-checker', name: 'Business Name Availability Checker', description: 'Validate business name format and check availability requirements by state.', category: 'reference', icon: '🔍' },
  { slug: 'trademark-search-guide', name: 'Trademark Search Guide', description: 'Step-by-step guide to conducting a comprehensive trademark search.', category: 'reference', icon: '™️' },
  { slug: 'patent-timeline-calculator', name: 'Patent Timeline Calculator', description: 'Calculate patent application timelines, deadlines, and estimated approval dates.', category: 'calculator', icon: '⏳' },
  { slug: 'legal-glossary', name: 'Legal Terminology Glossary', description: 'Searchable glossary of 200+ legal terms with plain-English definitions.', category: 'reference', icon: '📖' },
  { slug: 'law-school-calculator', name: 'Law School Admissions Calculator', description: 'Estimate law school admission chances based on GPA and LSAT scores.', category: 'calculator', icon: '🎓' },
]

export const categories = {
  generator: { label: 'Document Generators', desc: 'Generate real legal documents with proper language' },
  calculator: { label: 'Legal Calculators', desc: 'Calculate fees, timelines, and estimates' },
  reference: { label: 'Reference Tools', desc: 'Legal research and reference guides' },
}
