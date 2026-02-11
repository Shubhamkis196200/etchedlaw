import { useParams, Navigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { blogPosts } from '../data/blog'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) return <Navigate to="/blog" />

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": new Date(post.date).toISOString(),
    "author": { "@type": "Organization", "name": "EtchedLaw" },
    "publisher": { "@type": "Organization", "name": "EtchedLaw" },
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>{post.title} — EtchedLaw</title>
        <meta name="description" content={post.excerpt} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="text-center mb-8">
        <Link to="/blog" className="text-gold hover:underline text-sm font-semibold mb-4 inline-block">← Back to Blog</Link>
        <div className="text-xs text-gold font-semibold uppercase tracking-wide mb-3">{post.category}</div>
        <h1 className="text-4xl md:text-5xl font-bold text-navy font-heading mb-4">{post.title}</h1>
        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>

      <div className="prose prose-lg max-w-none">
        <style>{`
          .prose h2 { font-family: 'Libre Baskerville', serif; color: #1A237E; font-size: 1.75rem; font-weight: bold; margin-top: 2.5rem; margin-bottom: 1rem; }
          .prose h3 { font-family: 'Libre Baskerville', serif; color: #1A237E; font-size: 1.35rem; font-weight: bold; margin-top: 2rem; margin-bottom: 0.75rem; }
          .prose h4 { font-family: 'Libre Baskerville', serif; color: #1A237E; font-size: 1.15rem; font-weight: bold; margin-top: 1.5rem; margin-bottom: 0.5rem; }
          .prose p { margin-bottom: 1.25rem; line-height: 1.8; color: #1a1a1a; }
          .prose ul, .prose ol { margin-bottom: 1.25rem; padding-left: 1.5rem; }
          .prose li { margin-bottom: 0.5rem; }
          .prose blockquote { border-left: 4px solid #B8860B; padding-left: 1.5rem; margin: 1.5rem 0; font-style: italic; color: #555; background: #FAFAF5; padding: 1rem 1.5rem; border-radius: 0 8px 8px 0; }
          .prose strong { color: #1A237E; font-weight: 600; }
          .prose a { color: #B8860B; text-decoration: underline; }
          .prose a:hover { color: #8B6508; }
        `}</style>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>

      <div className="mt-12 pt-8 border-t">
        <h3 className="text-xl font-bold text-navy font-heading mb-4">Related Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/tools" className="card group">
            <h4 className="font-bold text-navy group-hover:text-gold transition-colors">Browse All Legal Tools</h4>
            <p className="text-sm text-gray-600 mt-1">25+ free document generators and calculators</p>
          </Link>
          <Link to="/tools/legal-glossary" className="card group">
            <h4 className="font-bold text-navy group-hover:text-gold transition-colors">Legal Glossary</h4>
            <p className="text-sm text-gray-600 mt-1">Understand legal terminology in plain English</p>
          </Link>
        </div>
      </div>
    </article>
  )
}
