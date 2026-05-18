import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Globe, MoreVertical, ExternalLink, Settings, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockSites = [
  { id: 1, name: 'POWER ZONE GYM', location: 'Lahore', url: 'powerzone.fitness', status: 'Live', seoScore: 92, lastUpdated: '2 hours ago' },
  { id: 2, name: 'Iron Core Fitness', location: 'Karachi', url: 'ironcore.pk', status: 'Building', seoScore: 0, lastUpdated: 'Just now' },
  { id: 3, name: 'Flex Ladies Gym', location: 'Islamabad', url: 'flexladies.pk', status: 'Live', seoScore: 88, lastUpdated: '1 day ago' },
];

export function SitesOverview() {
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">AI Websites</h1>
          <p className="text-slate-400 mt-1">Manage and generate new SEO-optimized gym websites.</p>
        </div>
        <button 
          onClick={() => setIsGenerating(true)}
          className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent hover:from-primary-500 hover:to-accent/80 rounded-lg text-sm font-medium text-white transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Generate New Site
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockSites.map((site) => (
          <motion.div key={site.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel rounded-xl overflow-hidden group border-white/5 hover:border-primary-500/50 transition-colors">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-dark-900 rounded-lg border border-white/5">
                  <Globe className="h-6 w-6 text-primary-400" />
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${site.status === 'Live' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20' : 'bg-amber-400/10 text-amber-400 border border-amber-400/20'}`}>
                    {site.status}
                  </span>
                  <button className="text-slate-500 hover:text-white transition-colors">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1">{site.name}</h3>
              <p className="text-sm text-slate-400 mb-4">{site.location}</p>
              
              <div className="flex items-center justify-between text-sm py-4 border-t border-b border-white/5 my-4">
                <div className="flex flex-col">
                  <span className="text-slate-500 text-xs uppercase font-medium">SEO Score</span>
                  <span className={`text-lg font-bold mt-1 ${site.seoScore > 90 ? 'text-emerald-400' : site.seoScore > 70 ? 'text-amber-400' : 'text-slate-400'}`}>
                    {site.seoScore > 0 ? site.seoScore : '-'}
                  </span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-slate-500 text-xs uppercase font-medium">Last Updated</span>
                  <span className="text-sm font-medium text-slate-300 mt-1">{site.lastUpdated}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Link to={`/dashboard/sites/${site.id}`} className="flex-1 bg-dark-900 border border-white/10 hover:bg-white/5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center">
                  <Settings className="h-4 w-4 mr-2" /> Manage
                </Link>
                <button className="flex-1 bg-dark-900 border border-white/10 hover:bg-white/5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center text-primary-400">
                  <ExternalLink className="h-4 w-4 mr-2" /> View Live
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {isGenerating && (
        <div className="fixed inset-0 bg-dark-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel border-primary-500/30 w-full max-w-2xl rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(99,102,241,0.2)]">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold font-display text-white flex items-center">
                  <Sparkles className="h-6 w-6 text-accent mr-3" /> Generator Setup
                </h2>
                <p className="text-sm text-slate-400 mt-1">Configure your new AI SEO gym website.</p>
              </div>
              <button onClick={() => setIsGenerating(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Gym Name</label>
                  <input type="text" className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-primary-500 transition-colors" placeholder="e.g. Iron Core Fitness" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Target City</label>
                  <input type="text" className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-primary-500 transition-colors" placeholder="e.g. Lahore" />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300">Primary Services (comma separated)</label>
                <input type="text" className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-primary-500 transition-colors" placeholder="Weight Loss, Personal Training, Heavy Weights" />
              </div>

              <div className="space-y-3 pt-2">
                <label className="text-sm font-medium text-slate-300">AI Modules to Activate</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center space-x-3 bg-dark-900 p-3 rounded-lg border border-primary-500/30 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none checked:bg-primary-500 border border-white/20 bg-dark-800" />
                    <span className="text-sm text-white">Local SEO Pages</span>
                  </label>
                  <label className="flex items-center space-x-3 bg-dark-900 p-3 rounded-lg border border-primary-500/30 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none checked:bg-primary-500 border border-white/20 bg-dark-800" />
                    <span className="text-sm text-white">Auto Blog Engine</span>
                  </label>
                  <label className="flex items-center space-x-3 bg-dark-900 p-3 rounded-lg border border-primary-500/30 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded appearance-none checked:bg-primary-500 border border-white/20 bg-dark-800" />
                    <span className="text-sm text-white">Lead Gen Forms</span>
                  </label>
                  <label className="flex items-center space-x-3 bg-dark-900 p-3 rounded-lg border border-white/10 opacity-70 cursor-not-allowed">
                    <input type="checkbox" disabled className="w-4 h-4 rounded appearance-none border border-white/10 bg-dark-800" />
                    <span className="text-sm text-slate-400">WhatsApp CRM (Pro)</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-white/10 bg-dark-900/50 flex justify-end gap-3">
              <button onClick={() => setIsGenerating(false)} className="px-5 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors">Cancel</button>
              <button onClick={() => setIsGenerating(false)} className="px-5 py-2.5 bg-primary-600 hover:bg-primary-500 rounded-lg text-sm font-medium text-white transition-colors shadow-[0_0_15px_rgba(79,70,229,0.4)]">
                Launch AI Generator
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
