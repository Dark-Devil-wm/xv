import { useState } from 'react';
import { motion } from 'motion/react';
import { PenTool, Calendar, Zap, List, Plus, Search, Settings } from 'lucide-react';

const mockBlogs = [
  { title: 'The Ultimate Guide to Fat Loss in Lahore', status: 'Published', date: 'Oct 24, 2026', views: 342, rank: 3 },
  { title: '5 Reasons to Hire a Personal Trainer', status: 'Published', date: 'Oct 21, 2026', views: 890, rank: 1 },
  { title: 'Beginner Gym Routine for Women', status: 'Scheduled', date: 'Oct 28, 2026', views: 0, rank: '-' },
  { title: 'Affordable Diets for Bodybuilders', status: 'Draft', date: 'Oct 29, 2026', views: 0, rank: '-' },
];

export function BlogEngineOverview() {
  const [topic, setTopic] = useState('');
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">AI Blog Engine</h1>
          <p className="text-slate-400 mt-1">Automate your content marketing and rank for long-tail keywords.</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent hover:from-primary-500 hover:to-accent/80 rounded-lg text-sm font-medium text-white transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center">
          <Zap className="h-4 w-4 mr-2" />
          Auto-Generate Month
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Generator Sidebar */}
        <div className="glass-panel p-6 rounded-xl border border-white/5 space-y-6 h-fit">
          <h2 className="text-lg font-bold text-white flex items-center">
            <PenTool className="h-5 w-5 mr-3 text-primary-400" /> Single Post Generator
          </h2>
          
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300">Target Keyword / Topic</label>
            <input 
              type="text" 
              placeholder="e.g. beginner gym workout female" 
              className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-primary-500 transition-colors"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="space-y-3">
             <label className="text-sm font-medium text-slate-300">Content Type</label>
             <div className="grid grid-cols-2 gap-2">
                <button className="bg-primary-500/10 border border-primary-500/30 text-primary-400 text-sm py-2 rounded-md font-medium">How-To Guide</button>
                <button className="bg-dark-900 border border-white/10 text-slate-400 hover:text-white text-sm py-2 rounded-md transition-colors hover:border-white/30">Listicle</button>
                <button className="bg-dark-900 border border-white/10 text-slate-400 hover:text-white text-sm py-2 rounded-md transition-colors hover:border-white/30">Myth Busting</button>
                <button className="bg-dark-900 border border-white/10 text-slate-400 hover:text-white text-sm py-2 rounded-md transition-colors hover:border-white/30">Local Review</button>
             </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-300">SEO Settings</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-3 bg-dark-900 p-2 rounded-lg border border-white/5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none checked:bg-primary-500 border border-white/20 bg-dark-800" />
                <span className="text-sm text-slate-300">Auto Internal Linking</span>
              </label>
              <label className="flex items-center space-x-3 bg-dark-900 p-2 rounded-lg border border-white/5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none checked:bg-primary-500 border border-white/20 bg-dark-800" />
                <span className="text-sm text-slate-300">Generate FAQ Schema</span>
              </label>
            </div>
          </div>
          
          <button className="w-full px-4 py-3 bg-white text-dark-900 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">
            Generate SEO Article
          </button>
        </div>

        {/* Blog Post List */}
        <div className="lg:col-span-2 glass-panel rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-bold text-white text-lg flex items-center">
              <List className="h-5 w-5 mr-3 text-slate-400" /> Content Schedule
            </h2>
            <div className="flex bg-dark-900 border border-white/10 rounded-lg p-1">
              <button className="px-3 py-1 bg-white/10 rounded text-sm text-white font-medium">All Posts</button>
              <button className="px-3 py-1 rounded text-sm text-slate-400 hover:text-white transition-colors">Scheduled</button>
              <button className="px-3 py-1 rounded text-sm text-slate-400 hover:text-white transition-colors">Published</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-dark-900/50 text-xs uppercase tracking-wider text-slate-400 border-b border-white/5">
                  <th className="p-4 font-medium break-words max-w-[200px]">Article Title</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Traffic</th>
                  <th className="p-4 font-medium">Rank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {mockBlogs.map((blog, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors cursor-pointer group">
                    <td className="p-4 break-words max-w-[200px]">
                      <div className="font-medium text-slate-200 group-hover:text-primary-400 transition-colors">{blog.title}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${
                        blog.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                        blog.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                        'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                      }`}>
                        {blog.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-400">
                      {blog.date}
                    </td>
                    <td className="p-4 text-sm text-slate-300">
                      {blog.views}
                    </td>
                    <td className="p-4">
                      <span className={`text-sm font-bold ${blog.rank === 1 ? 'text-amber-400' : blog.rank !== '-' ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {blog.rank !== '-' ? `#${blog.rank}` : '-'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-white/5 text-center">
             <button className="text-primary-400 text-sm font-medium hover:text-primary-300 transition-colors">View All Content</button>
          </div>
        </div>

      </div>
    </div>
  );
}
