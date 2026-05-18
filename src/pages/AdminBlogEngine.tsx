import { useState, useEffect, FormEvent } from 'react';
import { SEO } from '../components/SEO';
import { Settings, PenTool, RefreshCw, Trash2, Check, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { BlogPost } from '../data/blogs'; // Interface

export function AdminBlogEngine() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('Fitness Tips');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/blogs');
      const data = await res.json();
      setBlogs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!keyword) return;
    
    setGenerating(true);
    try {
      const res = await fetch('/api/blogs/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, category })
      });
      if (res.ok) {
        setKeyword('');
        fetchBlogs();
      } else {
        alert('Failed to generate blog');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog?')) return;
    try {
      await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      fetchBlogs();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <SEO 
        title="Admin Dashboard | Blog Engine Settings"
        description="Private portal for automated blog generation"
      />
      
      <div className="bg-transparent pb-12 relative w-full h-full">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-black font-heading uppercase text-white flex items-center gap-3">
                <LayoutDashboard className="text-primary-500 h-8 w-8" />
                SEO Traffic Engine
              </h1>
              <p className="text-zinc-400 mt-2">Generate and manage fully-optimized blogs for local traffic.</p>
            </div>
            <div className="flex items-center gap-3 bg-zinc-900 px-4 py-2 rounded-full border border-white/10 uppercase tracking-widest text-xs font-bold text-white">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              System Online
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Generator Form */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-zinc-900 border border-white/10 rounded-sm p-6">
                <h2 className="text-xl font-bold font-heading uppercase flex items-center mb-6">
                  <PenTool className="h-5 w-5 text-primary-500 mr-2" />
                  AI Blog Generator
                </h2>
                
                <form onSubmit={handleGenerate} className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 font-bold mb-2">Target Keyword</label>
                    <input 
                      type="text" 
                      value={keyword}
                      onChange={e => setKeyword(e.target.value)}
                      placeholder="e.g. gym in Shahodi Garhi" 
                      className="w-full bg-black border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 font-bold mb-2">Category</label>
                    <select 
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    >
                      <option value="Fitness Tips">Fitness Tips</option>
                      <option value="Workouts">Workouts</option>
                      <option value="Nutrition">Nutrition</option>
                      <option value="Weight Loss">Weight Loss</option>
                    </select>
                  </div>
                  
                  <div className="pt-2">
                    <button 
                      type="submit" 
                      disabled={generating}
                      className="w-full bg-primary-500 hover:bg-primary-500/90 text-white font-bold uppercase tracking-widest py-4 rounded-sm transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                    >
                      {generating ? (
                        <>
                          <RefreshCw className="h-5 w-5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        'Generate Article'
                      )}
                    </button>
                    <p className="text-xs text-zinc-500 mt-3 text-center">Uses Gemini AI to write 1200+ words of SEO optimized content including internal links & FAQ schemas.</p>
                  </div>
                </form>
              </div>

              {/* Keyword Ideas */}
              <div className="bg-zinc-900 border border-white/10 rounded-sm p-6 sticky top-24">
                 <h2 className="text-sm font-bold font-heading uppercase text-white mb-4">Trending Low-Competition Keywords</h2>
                 <div className="flex flex-wrap gap-2">
                    {[
                      "fat loss diet plan pakistani",
                      "first day at gym what to do",
                      "affordable gym in Shahodi Garhi",
                      "skinny guy bulking workout",
                      "beginner gym workout plan female",
                      "how to reduce thigh fat",
                      "personal trainer cost in Lahore"
                    ].map(kw => (
                       <button
                         key={kw}
                         onClick={() => setKeyword(kw)}
                         className="text-left text-xs bg-black border border-white/5 hover:border-primary-500 px-3 py-2 rounded-sm text-zinc-300 transition-colors"
                       >
                          {kw}
                       </button>
                    ))}
                 </div>
              </div>
            </div>

            {/* Right Column: Published Blogs */}
            <div className="lg:col-span-2">
              <div className="bg-zinc-900 border border-white/10 rounded-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold font-heading uppercase flex items-center">
                    <Settings className="h-5 w-5 text-primary-500 mr-2" />
                    Published Articles ({blogs.length})
                  </h2>
                  <button onClick={fetchBlogs} className="text-zinc-400 hover:text-white p-2" title="Refresh">
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
                
                {loading ? (
                  <div className="flex justify-center p-12">
                    <RefreshCw className="h-8 w-8 text-primary-500 animate-spin" />
                  </div>
                ) : blogs.length === 0 ? (
                  <div className="text-center py-12 text-zinc-500 border border-dashed border-white/10 rounded-sm">
                    No articles found. Generate your first one to get started!
                  </div>
                ) : (
                  <div className="space-y-4">
                    {blogs.map((blog, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={blog.id} 
                        className="bg-black border border-white/10 p-5 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-white/30 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-primary-500 uppercase tracking-wider">{blog.category}</span>
                            <span className="text-xs text-zinc-500">• {blog.date}</span>
                            {blog.id.includes('lahore') || blog.id.includes('shahodi') ? (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30 uppercase">
                                Local SEO
                              </span>
                            ) : null}
                          </div>
                          <h3 className="text-lg font-bold text-white truncate">{blog.title}</h3>
                          <p className="text-zinc-400 text-sm mt-1 mb-2 line-clamp-1">{blog.keywords}</p>
                        </div>
                        <div className="flex space-x-2 shrink-0">
                          <a href={`/blog/${blog.id}`} target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-wider text-white hover:text-primary-500 px-3 py-2 bg-zinc-900 border border-white/10 rounded-sm">
                            View
                          </a>
                          <button onClick={() => handleDelete(blog.id)} className="text-zinc-400 hover:text-red-500 p-2 bg-zinc-900 border border-white/10 rounded-sm transition-colors">
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </>
  );
}
