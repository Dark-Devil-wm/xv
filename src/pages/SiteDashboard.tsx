import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { 
  Globe, 
  Settings, 
  PenTool, 
  Activity, 
  ExternalLink,
  Smartphone,
  Monitor,
  Code,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

export function SiteDashboard() {
  const { id } = useParams();
  const [view, setView] = useState('desktop');
  const [tab, setTab] = useState('preview');

  return (
    <div className="flex flex-col h-full -mx-8 -my-8 absolute inset-0 bg-dark-900">
      {/* Top Header */}
      <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 glass-panel z-10 shrink-0">
        <div className="flex items-center space-x-4">
          <Link to="/dashboard/sites" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">← Back to Sites</Link>
          <div className="h-4 w-px bg-white/10"></div>
          <div className="flex items-center text-sm">
            <Globe className="h-4 w-4 text-primary-400 mr-2" />
            <span className="font-bold text-white mr-2">POWER ZONE GYM</span>
            <span className="px-2 py-0.5 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 rounded text-xs">Live</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {tab === 'preview' && (
            <div className="flex bg-dark-900 border border-white/10 rounded-lg p-1 mr-4">
              <button 
                onClick={() => setView('desktop')}
                className={`p-1.5 rounded-md transition-colors ${view === 'desktop' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Monitor className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setView('mobile')}
                className={`p-1.5 rounded-md transition-colors ${view === 'mobile' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
          )}
          
          <button className="px-4 py-2 bg-dark-800 border border-white/10 hover:bg-white/5 rounded-lg text-sm font-medium transition-colors flex items-center">
            <RefreshCw className="h-4 w-4 mr-2" /> Sync SEO
          </button>
          <button className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-sm font-medium text-white transition-colors border border-primary-500/50 shadow-[0_0_15px_rgba(79,70,229,0.3)] flex items-center">
            <ExternalLink className="h-4 w-4 mr-2" /> View Live Site
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Settings */}
        <div className="w-72 glass-panel border-r border-white/5 flex flex-col shrink-0 overflow-y-auto">
          <div className="p-4 border-b border-white/5">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Site Control</div>
            <div className="space-y-1">
              <button onClick={() => setTab('preview')} className={`w-full flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${tab === 'preview' ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5'}`}>
                <Globe className="h-4 w-4 mr-3" /> Preview
              </button>
              <button onClick={() => setTab('seo')} className={`w-full flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${tab === 'seo' ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5'}`}>
                <Activity className="h-4 w-4 mr-3" /> Local SEO Score
              </button>
              <button onClick={() => setTab('content')} className={`w-full flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${tab === 'content' ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5'}`}>
                <PenTool className="h-4 w-4 mr-3" /> Auto-Content
              </button>
              <button onClick={() => setTab('schema')} className={`w-full flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${tab === 'schema' ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5'}`}>
                <Code className="h-4 w-4 mr-3" /> Schema & Meta
              </button>
              <button onClick={() => setTab('settings')} className={`w-full flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${tab === 'settings' ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5'}`}>
                <Settings className="h-4 w-4 mr-3" /> Settings
              </button>
            </div>
          </div>

          <div className="p-4 border-b border-white/5 space-y-4">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Automations</div>
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-300">Auto Blog Posting</div>
              <div className="w-10 h-5 bg-primary-500 rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-300">Local Schema Sync</div>
              <div className="w-10 h-5 bg-primary-500 rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between opacity-50">
              <div className="text-sm text-slate-400 flex items-center">Google Maps Index <span className="ml-2 text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white">Pro</span></div>
               <div className="w-10 h-5 bg-dark-700 rounded-full relative">
                <div className="absolute left-1 top-1 w-3 h-3 bg-slate-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Area */}
        <div className="flex-1 bg-black/40 overflow-hidden flex flex-col relative">
          
          {tab === 'preview' && (
            <div className="flex-1 p-6 flex flex-col items-center justify-center overflow-auto">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`w-full bg-white rounded-t-xl overflow-hidden shadow-2xl transition-all duration-300 transform origin-top ${view === 'mobile' ? 'max-w-[375px]' : 'max-w-5xl'} h-full mt-auto mb-0`}
              >
                {/* Mockup Top Bar */}
                <div className="h-10 bg-zinc-200 border-b border-zinc-300 flex items-center px-4 w-full">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="mx-auto flex-1 max-w-sm px-4">
                    <div className="bg-white rounded-md h-6 w-full flex items-center justify-center text-[10px] text-zinc-500 font-mono border border-zinc-300">
                      powerzone.fitness
                    </div>
                  </div>
                </div>
                {/* Mockup Content area */}
                <div className="w-full h-full bg-zinc-50 relative">
                  <div className="absolute inset-0 p-8 text-black">
                     <h1 className="text-4xl font-bold uppercase truncate mb-4">POWER ZONE GYM</h1>
                     <p className="text-zinc-600 mb-8 max-w-lg">Ranked #1 for "Best Gym in Lahore". Come experience our elite training facility and professional fitness coaches.</p>
                     
                     <div className="grid grid-cols-2 gap-4 max-w-lg">
                        <div className="bg-zinc-100 p-4 rounded-lg border border-zinc-200">
                           <h3 className="font-bold mb-1">Fat Loss Programs</h3>
                           <p className="text-sm text-zinc-500">Optimized for local leads looking to lose weight.</p>
                        </div>
                        <div className="bg-zinc-100 p-4 rounded-lg border border-zinc-200">
                           <h3 className="font-bold mb-1">Muscle Gain</h3>
                           <p className="text-sm text-zinc-500">Heavy lifting zones and bodybuilder coaching.</p>
                        </div>
                     </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {tab === 'seo' && (
            <div className="p-8 h-full overflow-y-auto w-full max-w-4xl mx-auto">
               <h2 className="text-2xl font-bold font-display text-white mb-6">Local SEO Audit</h2>
               
               <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="glass-panel p-6 rounded-xl border-emerald-500/30 text-center">
                     <div className="text-4xl font-bold text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">92/100</div>
                     <div className="text-sm text-slate-400 mt-2">Overall SEO Score</div>
                  </div>
                  <div className="glass-panel p-6 rounded-xl text-center">
                     <div className="text-4xl font-bold text-white">#1</div>
                     <div className="text-sm text-slate-400 mt-2">Local Map Pack</div>
                  </div>
                  <div className="glass-panel p-6 rounded-xl text-center">
                     <div className="flex flex-col items-center justify-center">
                        <div className="flex items-center text-emerald-400 mb-1"><CheckCircle2 className="h-5 w-5 mr-1" /> Perfect</div>
                        <div className="flex items-center text-emerald-400 mb-1"><CheckCircle2 className="h-5 w-5 mr-1" /> Fast</div>
                        <div className="flex items-center text-emerald-400"><CheckCircle2 className="h-5 w-5 mr-1" /> Valid</div>
                     </div>
                  </div>
               </div>

               <div className="glass-panel rounded-xl overflow-hidden mb-6">
                  <div className="p-4 border-b border-white/5 bg-white/5 font-bold">On-Page Optimizer</div>
                  <div className="p-6 space-y-4">
                     <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <div>
                           <div className="font-medium text-white mb-1">H1 Tags Structure</div>
                           <div className="text-sm text-slate-400">Ensuring single H1 tag with target keyword.</div>
                        </div>
                        <span className="text-emerald-400 flex items-center text-sm font-medium"><CheckCircle2 className="w-4 h-4 mr-1" /> Optimized</span>
                     </div>
                     <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <div>
                           <div className="font-medium text-white mb-1">Keyword Density</div>
                           <div className="text-sm text-slate-400">Targeting "best gym in Lahore" (Found 12 times).</div>
                        </div>
                        <span className="text-emerald-400 flex items-center text-sm font-medium"><CheckCircle2 className="w-4 h-4 mr-1" /> Perfect (2.4%)</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <div>
                           <div className="font-medium text-white mb-1">Internal Linking</div>
                           <div className="text-sm text-slate-400">Connecting blog posts to Money pages.</div>
                        </div>
                        <span className="text-emerald-400 flex items-center text-sm font-medium"><CheckCircle2 className="w-4 h-4 mr-1" /> 48 Links Active</span>
                     </div>
                  </div>
               </div>
            </div>
          )}
          
          {tab !== 'preview' && tab !== 'seo' && (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-500">Select another module or View Live Site.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
