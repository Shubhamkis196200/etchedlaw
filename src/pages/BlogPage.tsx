import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { blogPosts } from '../data/blog'

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>Legal Guides & Articles — EtchedLaw Blog</title>
        <meta name="description" content="Expert legal guides on contracts, business law, privacy, and more. Plain-English explanations of complex legal topics." />
      </Helmet>
      <h1 className="section-title">Legal Guides & Articles</h1>
      <p className="text-gray-600 text-lg mb-10">Expert advice and comprehensive guides on legal topics that matter to you.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map(post => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="card group h-full flex flex-col">
            <div className="flex-1">
              <div className="text-xs text-gold font-semibold uppercase tracking-wide mb-2">{post.category}</div>
              <h2 className="text-xl font-bold text-navy group-hover:text-gold transition-colors font-heading mb-3">{post.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
