import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { toolsData, categories } from '../data/tools'

export default function ToolsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>All Legal Tools — EtchedLaw</title>
        <meta name="description" content="25+ free legal tools: document generators, calculators, and reference guides." />
      </Helmet>
      <h1 className="section-title">All Legal Tools</h1>
      <p className="text-gray-600 text-lg mb-10">25 free tools to help you with legal documents, calculations, and research.</p>

      {(Object.keys(categories) as Array<keyof typeof categories>).map(cat => (
        <div key={cat} className="mb-12">
          <h2 className="text-2xl font-bold text-navy font-heading mb-2">{categories[cat].label}</h2>
          <p className="text-gray-600 mb-6">{categories[cat].desc}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {toolsData.filter(t => t.category === cat).map(tool => (
              <Link key={tool.slug} to={`/tools/${tool.slug}`} className="card group flex gap-4 items-start">
                <span className="text-2xl">{tool.icon}</span>
                <div>
                  <h3 className="font-bold text-navy group-hover:text-gold transition-colors">{tool.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{tool.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
