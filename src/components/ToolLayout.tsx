import { type ReactNode } from 'react'
import { Helmet } from 'react-helmet-async'

interface Props {
  title: string
  description: string
  children: ReactNode
}

export default function ToolLayout({ title, description, children }: Props) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Helmet>
        <title>{title} — EtchedLaw</title>
        <meta name="description" content={description} />
      </Helmet>
      <h1 className="section-title">{title}</h1>
      <p className="text-gray-600 mb-6 text-lg">{description}</p>
      <div className="legal-disclaimer mb-8">
        ⚖️ <strong>Disclaimer:</strong> This tool generates template documents for informational purposes only. It is not a substitute for professional legal advice. Please have any legal document reviewed by a licensed attorney before use.
      </div>
      {children}
    </div>
  )
}
