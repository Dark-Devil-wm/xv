import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { BlogPost as BlogPostType } from '../data/blogs';
import { ChevronLeft } from 'lucide-react';

export function BlogPost() {
  const { id } = useParams();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/blogs/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="py-32 text-center text-zinc-500 min-h-[60vh] flex items-center justify-center">Loading article...</div>;
  }

  if (!post) {
    return (
      <div className="py-32 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold font-heading uppercase mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-primary-500 uppercase tracking-wider font-semibold">Return to Blog</Link>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${post.title} | POWER ZONE GYM Blog`}
        description={post.metaDescription || post.excerpt}
        keywords={post.keywords}
      />
      
      {/* Article Schema for Google SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": post.title,
          "image": [post.image],
          "datePublished": new Date(post.date).toISOString(),
          "description": post.metaDescription || post.excerpt,
          "author": {
            "@type": "Organization",
            "name": "POWER ZONE GYM",
            "url": "https://powerzone.com.pk"
          }
        })
      }} />

      {post.faqs && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": post.faqs.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }} />
      )}

      <article className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center text-zinc-400 hover:text-white transition-colors mb-8 font-medium text-sm uppercase tracking-wider">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to all posts
          </Link>
          
          <div className="mb-10 text-center">
            <div className="inline-block bg-primary-500/20 text-primary-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {post.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-wider mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-zinc-500 uppercase tracking-widest text-sm">{post.date}</p>
          </div>

          <div className="aspect-[21/9] w-full overflow-hidden rounded-sm mb-12">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div 
            className="prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:uppercase prose-a:text-primary-500 hover:prose-a:text-primary-500/80 space-y-6 text-zinc-300"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          <div className="bg-zinc-900 border border-white/10 p-6 rounded-sm mt-16 mb-8 text-center">
            <h3 className="mt-0 text-primary-500 font-bold font-heading uppercase text-xl mb-4">Ready to Transform Your Body in Lahore?</h3>
            <p className="mb-6 text-zinc-400">Join POWER ZONE GYM today and get a personalized workout plan from our elite experts.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/pricing" className="bg-primary-500 hover:bg-primary-500/90 text-white px-8 py-3 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center no-underline">
                View Plans
              </Link>
              <a href="https://wa.me/923044603006" target="_blank" rel="noreferrer" className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center no-underline">
                Message Us
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
