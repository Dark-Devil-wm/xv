import { motion } from 'motion/react';
import { 
  MapPin, 
  Map as MapIcon, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  Search,
  ExternalLink
} from 'lucide-react';

const mockLocations = [
  { 
    name: 'Gym in Model Town', 
    slug: '/gym-in-model-town', 
    ranking: 1, 
    status: 'Optimized',
    volume: 1200
  },
  { 
    name: 'Personal Trainer DHA', 
    slug: '/personal-trainer-dha', 
    ranking: 3, 
    status: 'Optimized',
    volume: 850
  },
  { 
    name: 'Affordable Gym Gulberg', 
    slug: '/affordable-gym-gulberg', 
    ranking: 12, 
    status: 'Needs Work',
    volume: 2100
  },
  { 
    name: 'Weight Loss Center Johar Town', 
    slug: '/weight-loss-johar-town', 
    ranking: 5, 
    status: 'Optimized',
    volume: 1500
  }
];

export function LocalSEO() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Local SEO Engine</h1>
          <p className="text-slate-400 mt-1">Dominate "Gym Near Me" searches with programmatic SEO pages.</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent hover:from-primary-500 hover:to-accent/80 rounded-lg text-sm font-medium text-white transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center">
          <MapIcon className="h-4 w-4 mr-2" />
          Generate Area Page
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl">
           <h2 className="text-lg font-bold text-white flex items-center mb-6">
             <MapPin className="h-5 w-5 mr-3 text-primary-400" /> Google Business Profile Sync
           </h2>
           <div className="space-y-4">
              <div className="flex justify-between items-center bg-dark-900 border border-white/5 p-4 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 mr-4">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white">POWER ZONE GYM</div>
                    <div className="text-sm text-slate-400">Shahodi Garhi, Lahore</div>
                  </div>
                </div>
                <button className="text-primary-400 text-sm font-medium hover:text-primary-300 flex items-center">
                  <RefreshCw className="h-4 w-4 mr-1" /> Sync
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-dark-900 border border-white/5 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-white mb-1">4.9 <span className="text-amber-400 text-sm">★★★★★</span></div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">128 Reviews</div>
                 </div>
                 <div className="bg-dark-900 border border-white/5 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-emerald-400 mb-1">+24%</div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Maps Views</div>
                 </div>
              </div>
           </div>
        </div>
        
        <div className="glass-panel p-6 rounded-xl">
           <h2 className="text-lg font-bold text-white flex items-center mb-6">
             <Search className="h-5 w-5 mr-3 text-primary-400" /> Local Schema Validator
           </h2>
           <div className="space-y-4">
              <div className="flex items-start bg-dark-900 border border-white/5 p-4 rounded-lg">
                 <CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3 shrink-0" />
                 <div>
                    <div className="font-bold text-white text-sm mb-1">LocalBusiness Schema Active</div>
                    <p className="text-xs text-slate-400">JSON-LD properly injected in homepage head.</p>
                 </div>
              </div>
              <div className="flex items-start bg-dark-900 border border-amber-500/30 p-4 rounded-lg">
                 <AlertTriangle className="h-5 w-5 text-amber-400 mr-3 shrink-0" />
                 <div>
                    <div className="font-bold text-white text-sm mb-1">Missing PriceRange in Schema</div>
                    <p className="text-xs text-slate-400 mb-2">Google recommends adding a price range to feature in premium snippets.</p>
                    <button className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded hover:bg-amber-500/30 transition-colors">Fix Now</button>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden mt-8">
         <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-bold text-white text-lg">Programmatic Area Pages</h2>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead>
               <tr className="bg-dark-900/50 text-xs uppercase tracking-wider text-slate-400 border-b border-white/5">
                  <th className="p-4 font-medium">Target Page</th>
                  <th className="p-4 font-medium">Search Vol</th>
                  <th className="p-4 font-medium">Rank</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
               {mockLocations.map((loc, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                     <div className="font-medium text-slate-200">{loc.name}</div>
                     <div className="text-xs text-slate-500">{loc.slug}</div>
                  </td>
                  <td className="p-4 text-sm text-slate-300">{loc.volume}</td>
                  <td className="p-4">
                     <span className={`text-sm font-bold ${loc.ranking <= 3 ? 'text-amber-400' : loc.ranking <= 10 ? 'text-emerald-400' : 'text-slate-400'}`}>
                        #{loc.ranking}
                     </span>
                  </td>
                  <td className="p-4">
                     <span className={`px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${
                        loc.status === 'Optimized' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                     }`}>
                        {loc.status}
                     </span>
                  </td>
                  <td className="p-4 flex gap-2">
                     <button className="text-primary-400 hover:text-primary-300 text-sm flex items-center"><ExternalLink className="h-4 w-4 mr-1"/> View</button>
                  </td>
                  </tr>
               ))}
            </tbody>
            </table>
         </div>
      </div>

    </div>
  );
}
