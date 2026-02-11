import { Link, Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Breadcrumbs from './Breadcrumbs'
import SearchBar from './SearchBar'

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "EtchedLaw",
    "url": "https://etchedlaw.netlify.app",
    "description": "Free legal document generators and law reference tools",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://etchedlaw.netlify.app/tools?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Helmet>
        <title>EtchedLaw — Free Legal Document Generators & Law Tools</title>
        <meta name="description" content="Generate professional legal documents for free. NDA generator, LLC agreements, privacy policies, contract templates, and 25+ legal tools." />
        <link rel="canonical" href={`https://etchedlaw.netlify.app${location.pathname}`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Header */}
      <header className="bg-navy text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <svg className="w-8 h-8 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L20 8.5v7L12 19.82 4 15.5v-7L12 4.18zM12 6a1 1 0 00-.5.13l-5 3A1 1 0 006 10v4a1 1 0 00.5.87l5 3a1 1 0 001 0l5-3A1 1 0 0018 14v-4a1 1 0 00-.5-.87l-5-3A1 1 0 0012 6z"/></svg>
              <span className="text-xl font-bold font-heading tracking-tight">Etched<span className="text-gold">Law</span></span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link to="/tools" className="hover:text-gold transition-colors font-medium">Tools</Link>
              <Link to="/tools/legal-glossary" className="hover:text-gold transition-colors font-medium">Glossary</Link>
              <Link to="/blog" className="hover:text-gold transition-colors font-medium">Blog</Link>
              <Link to="/about" className="hover:text-gold transition-colors font-medium">About</Link>
              <SearchBar />
            </nav>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-navy-dark border-t border-navy-light">
            <div className="px-4 py-3 space-y-2">
              <Link to="/tools" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-gold">Tools</Link>
              <Link to="/tools/legal-glossary" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-gold">Glossary</Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-gold">Blog</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-2 hover:text-gold">About</Link>
              <div className="pt-2"><SearchBar /></div>
            </div>
          </div>
        )}
      </header>

      <Breadcrumbs />

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Disclaimer Banner */}
      <div className="bg-amber-50 border-t border-gold/30 py-3">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600 italic">
          ⚖️ <strong>Legal Disclaimer:</strong> EtchedLaw provides informational tools only. Nothing on this site constitutes legal advice. Consult a licensed attorney for your specific situation.
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-navy-dark text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-heading text-lg font-bold mb-4">Etched<span className="text-gold">Law</span></h3>
              <p className="text-sm text-gray-400">Free legal document generators and reference tools. Making legal resources accessible to everyone.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Document Generators</h4>
              <ul className="space-y-1 text-sm">
                <li><Link to="/tools/nda-generator" className="hover:text-gold transition-colors">NDA Generator</Link></li>
                <li><Link to="/tools/privacy-policy-generator" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
                <li><Link to="/tools/llc-operating-agreement" className="hover:text-gold transition-colors">LLC Agreement</Link></li>
                <li><Link to="/tools/freelance-contract-generator" className="hover:text-gold transition-colors">Freelance Contract</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Calculators</h4>
              <ul className="space-y-1 text-sm">
                <li><Link to="/tools/legal-fee-estimator" className="hover:text-gold transition-colors">Legal Fee Estimator</Link></li>
                <li><Link to="/tools/child-support-estimator" className="hover:text-gold transition-colors">Child Support</Link></li>
                <li><Link to="/tools/small-claims-calculator" className="hover:text-gold transition-colors">Small Claims</Link></li>
                <li><Link to="/tools/statute-of-limitations" className="hover:text-gold transition-colors">Statute of Limitations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Resources</h4>
              <ul className="space-y-1 text-sm">
                <li><Link to="/tools/legal-glossary" className="hover:text-gold transition-colors">Legal Glossary</Link></li>
                <li><Link to="/blog" className="hover:text-gold transition-colors">Legal Guides</Link></li>
                <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} EtchedLaw. All rights reserved. Not a law firm. Not a substitute for legal advice.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
