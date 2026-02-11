import { Link } from 'react-router-dom'
import { toolsData } from '../data/tools'

export default function HomePage() {
  const featured = toolsData.slice(0, 6)
  
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
            Legal Documents,<br /><span className="text-gold">Etched in Clarity</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Generate professional legal documents, calculate fees, and research legal terms — all for free. 25+ tools built for individuals and small businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tools" className="btn-primary text-lg px-8 py-4 inline-block">
              Explore All Tools →
            </Link>
            <Link to="/tools/nda-generator" className="btn-secondary border-2 border-gold/30 text-lg px-8 py-4 inline-block">
              Try NDA Generator
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ['25+', 'Legal Tools'],
            ['100%', 'Free to Use'],
            ['200+', 'Glossary Terms'],
            ['50', 'US States Covered'],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="text-3xl font-bold text-gold font-heading">{num}</div>
              <div className="text-gray-600 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="section-title text-center mb-2">Popular Legal Tools</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">Generate real documents with proper legal language</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(tool => (
            <Link key={tool.slug} to={`/tools/${tool.slug}`} className="card group">
              <div className="text-3xl mb-3">{tool.icon}</div>
              <h3 className="text-lg font-bold text-navy group-hover:text-gold transition-colors font-heading">{tool.name}</h3>
              <p className="text-gray-600 text-sm mt-2">{tool.description}</p>
              <span className="text-gold font-semibold text-sm mt-3 inline-block">Use Tool →</span>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/tools" className="btn-primary">View All 25 Tools →</Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-heading text-center mb-12 text-white">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              ['1. Choose a Tool', 'Select from 25+ legal document generators, calculators, and reference tools.', '⚖️'],
              ['2. Fill in Details', 'Enter your specific information into our guided forms with clear instructions.', '✍️'],
              ['3. Download & Review', 'Get your generated document instantly. Always have it reviewed by an attorney.', '📄'],
            ].map(([title, desc, icon]) => (
              <div key={title as string} className="text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="text-xl font-bold text-gold mb-2 font-heading">{title}</h3>
                <p className="text-gray-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="section-title text-center mb-12">Tool Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card border-t-4 border-t-gold">
            <h3 className="text-xl font-bold text-navy font-heading mb-2">📄 Document Generators</h3>
            <p className="text-gray-600 mb-4">Generate NDAs, contracts, privacy policies, lease agreements, and more with proper legal language.</p>
            <Link to="/tools" className="text-gold font-semibold hover:underline">View Generators →</Link>
          </div>
          <div className="card border-t-4 border-t-navy">
            <h3 className="text-xl font-bold text-navy font-heading mb-2">🧮 Legal Calculators</h3>
            <p className="text-gray-600 mb-4">Calculate filing fees, child support, legal costs, statute of limitations, and patent timelines.</p>
            <Link to="/tools" className="text-gold font-semibold hover:underline">View Calculators →</Link>
          </div>
          <div className="card border-t-4 border-t-green-600">
            <h3 className="text-xl font-bold text-navy font-heading mb-2">📚 Reference Tools</h3>
            <p className="text-gray-600 mb-4">Search 200+ legal terms, check business name formats, and explore trademark guidance.</p>
            <Link to="/tools" className="text-gold font-semibold hover:underline">View References →</Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="bg-ivory-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Latest Legal Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { slug: 'complete-guide-to-ndas', title: 'The Complete Guide to Non-Disclosure Agreements', excerpt: 'Everything you need to know about NDAs — when you need one, key clauses, and common mistakes to avoid.' },
              { slug: 'starting-an-llc', title: 'Starting an LLC: A Step-by-Step Guide', excerpt: 'From choosing a name to filing paperwork, learn how to form an LLC in any state.' },
              { slug: 'understanding-privacy-laws', title: 'Understanding GDPR & CCPA for Small Businesses', excerpt: 'A plain-English breakdown of privacy regulations and what they mean for your business.' },
            ].map(post => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="card group">
                <h3 className="font-bold text-navy group-hover:text-gold transition-colors font-heading">{post.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{post.excerpt}</p>
                <span className="text-gold font-semibold text-sm mt-3 inline-block">Read More →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
