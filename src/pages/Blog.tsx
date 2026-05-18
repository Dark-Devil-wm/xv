import { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { BlogPost } from '../data/blogs';

export function Blog() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <SEO 
        title="Fitness Blog | Training & Nutrition Guides by POWER ZONE GYM"
        description="Read the latest articles on fitness, weight loss, muscle gain strategy, and diet plans from the expert trainers at POWER ZONE GYM Lahore."
        keywords="fitness blog Pakistan, how to lose belly fat fast at gym, beginner workout plan for fat loss, gym diet plan for muscle gain, home vs gym workout which is better"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl md:text-6xl font-black font-heading uppercase tracking-wider mb-6">Fitness Blog</h1>
            <p className="text-lg text-zinc-400">Expert advice, workout routines, and nutrition guides to help you achieve your goals.</p>
          </div>

          {loading ? (
            <div className="text-center text-zinc-500">Loading articles...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((post) => (
                <article key={post.id} className="flex flex-col h-full bg-zinc-900 border border-white/5 rounded-sm overflow-hidden group">
                  <Link to={`/blog/${post.id}`} className="flex flex-col h-full">
                    <div className="aspect-[16/9] overflow-hidden relative shrink-0">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      />
                      <div className="absolute top-4 left-4 bg-primary-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm shadow-md">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-zinc-500 text-sm mb-3">{post.date}</p>
                      <h2 className="text-2xl font-bold font-heading uppercase mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-zinc-400 text-sm mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                      <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider mt-auto inline-flex items-center">
                        Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
