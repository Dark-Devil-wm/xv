import { motion } from 'motion/react';
import { 
  Activity,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Search,
  Zap
} from 'lucide-react';

export function SEOOptimizer() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">AI SEO Optimizer</h1>
          <p className="text-slate-400 mt-1">Audit and automatically fix SEO issues across all generated websites.</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent hover:from-primary-500 hover:to-accent/80 rounded-lg text-sm font-medium text-white transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center">
          <Zap className="h-4 w-4 mr-2" />
          Run Global Audit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-panel p-6 rounded-xl flex items-center col-span-1">
            <div className="w-24 h-24 rounded-full border-8 border-emerald-500 flex items-center justify-center mr-6 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
               <span className="text-2xl font-bold font-display text-white">92</span>
            </div>
            <div>
               <h3 className="text-lg font-bold text-white mb-1">Global Health Score</h3>
               <p className="text-xs text-slate-400">Based on 3 active websites and 1,048 generated pages.</p>
            </div>
         </div>
         
         <div className="glass-panel p-6 rounded-xl col-span-2">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Urgent Fixes Recommended</h3>
            <div className="space-y-3">
               <div className="flex items-center justify-between p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                  <div className="flex items-center">
                     <AlertTriangle className="h-5 w-5 text-rose-400 mr-3" />
                     <div>
                        <div className="text-sm font-medium text-rose-100">Missing H1 Tags on 3 location pages (Flex Ladies Gym)</div>
                     </div>
                  </div>
                  <button className="px-3 py-1.5 bg-rose-500/20 text-rose-400 rounded text-xs font-bold hover:bg-rose-500/30 transition-colors">Fix with AI</button>
               </div>
               
               <div className="flex items-center justify-between p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <div className="flex items-center">
                     <AlertTriangle className="h-5 w-5 text-amber-400 mr-3" />
                     <div>
                        <div className="text-sm font-medium text-amber-100">Meta descriptions too long on 12 blog posts</div>
                     </div>
                  </div>
                  <button className="px-3 py-1.5 bg-amber-500/20 text-amber-400 rounded text-xs font-bold hover:bg-amber-500/30 transition-colors">Fix with AI</button>
               </div>
            </div>
         </div>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden mt-8">
         <div className="p-6 border-b border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl mix-blend-screen pointer-events-none transform translate-x-1/3 -translate-y-1/2"></div>
            <h2 className="text-xl font-bold font-display text-white mb-2">Automated Rules</h2>
            <p className="text-sm text-slate-400">Let GymRank AI automatically optimize your pages in the background.</p>
         </div>
         
         <div className="divide-y divide-white/5">
            <div className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
               <div>
                  <h3 className="font-bold text-white mb-1">Dynamic Keyword Insertion</h3>
                  <p className="text-sm text-slate-400 w-3/4">Automatically swaps generic words for high-intent local keywords in H2s and H3s based on real-time search volume.</p>
               </div>
               <div className="w-12 h-6 bg-primary-500 rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
               </div>
            </div>
            
            <div className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
               <div>
                  <h3 className="font-bold text-white mb-1">Auto-Internal Linking Engine</h3>
                  <p className="text-sm text-slate-400 w-3/4">Scans new blog posts and automatically hyperlinks relevant keywords to your money pages (Services, Pricing, Location).</p>
               </div>
               <div className="w-12 h-6 bg-primary-500 rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
               </div>
            </div>
            
            <div className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors opacity-75">
               <div>
                  <h3 className="font-bold text-white mb-1 flex items-center">Image Alt-Text Generation <span className="ml-2 text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white uppercase tracking-wider">Processing</span></h3>
                  <p className="text-sm text-slate-400 w-3/4">Uses AI vision to scan all uploaded images and generates SEO-rich alt text containing local keywords.</p>
               </div>
               <div className="flex gap-2">
                   <button className="px-3 py-1.5 bg-dark-900 border border-white/10 rounded-md text-xs text-slate-300 flex items-center">
                     <Activity className="h-3 w-3 mr-1" /> View Logs
                   </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
