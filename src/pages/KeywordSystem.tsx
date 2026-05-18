import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles, Filter, Download, Plus, LayoutList } from 'lucide-react';

const mockKeywords = [
  { term: 'best gym in lahore for weight loss', intent: 'Commercial', volume: 2400, kd: 12, cpc: 0.85, type: 'Local' },
  { term: 'ladies timing gym near me', intent: 'Transactional', volume: 1800, kd: 8, cpc: 1.20, type: 'Local' },
  { term: 'affordable personal trainer package', intent: 'Commercial', volume: 850, kd: 15, cpc: 2.10, type: 'Long-Tail' },
  { term: 'how to reduce belly fat in 30 days gym routine', intent: 'Informational', volume: 4500, kd: 22, cpc: 0.15, type: 'Long-Tail' },
  { fitness: 'skinny guy bulking workout plan pdf', intent: 'Informational', volume: 1200, kd: 9, cpc: 0.30, type: 'Beginner' },
  { term: 'gym membership fees in model town', intent: 'Transactional', volume: 900, kd: 5, cpc: 1.05, type: 'Local' },
];

export function KeywordSystem() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Keyword Research</h1>
          <p className="text-slate-400 mt-1">Discover high-intent, low-competition keywords for your fitness business.</p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-primary-600 to-accent opacity-50"></div>
        
        <div className="flex gap-4">
          <div className="flex-1 bg-dark-900 border border-white/10 rounded-lg flex items-center px-4 py-3 focus-within:border-primary-500 transition-colors">
            <Search className="h-5 w-5 text-slate-500 mr-3" />
            <input 
              type="text"
              placeholder="Enter a seed keyword (e.g. gym, fitness, weight loss)..." 
              className="bg-transparent border-none outline-none text-white w-full placeholder-slate-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button 
            className="px-6 py-3 bg-white text-dark-900 hover:bg-slate-200 rounded-lg font-bold flex items-center transition-colors"
          >
            Analyze
          </button>
          <button 
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 rounded-lg font-medium text-white shadow-[0_0_15px_rgba(79,70,229,0.4)] flex items-center transition-colors"
          >
            <Sparkles className="h-5 w-5 mr-2" /> AI Magic Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-xl flex items-center">
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400 mr-4">
             <LayoutList className="h-6 w-6" />
          </div>
          <div>
            <div className="text-slate-400 text-sm font-medium">Keywords Found</div>
            <div className="text-2xl font-bold text-white">4,281</div>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl flex items-center">
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 mr-4">
             <Filter className="h-6 w-6" />
          </div>
          <div>
            <div className="text-slate-400 text-sm font-medium">Low Difficulty (KD &lt; 20)</div>
            <div className="text-2xl font-bold text-white">834</div>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl flex items-center">
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400 mr-4">
             <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <div className="text-slate-400 text-sm font-medium">AI Suggestions Saved</div>
            <div className="text-2xl font-bold text-white">125</div>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-bold text-white text-lg">Results</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-dark-900 border border-white/10 rounded-md text-sm text-slate-300 flex items-center">
              <Filter className="h-4 w-4 mr-2" /> Filters
            </button>
            <button className="px-3 py-1.5 bg-dark-900 border border-white/10 rounded-md text-sm text-slate-300 flex items-center">
              <Download className="h-4 w-4 mr-2" /> Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-900/50 text-xs uppercase tracking-wider text-slate-400 border-b border-white/5">
                <th className="p-4 font-medium">Keyword / Phrase</th>
                <th className="p-4 font-medium">Intent</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Volume</th>
                <th className="p-4 font-medium">KD (0-100)</th>
                <th className="p-4 font-medium">CPC</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockKeywords.map((kw, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-slate-200">{kw.term || kw.fitness}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                      kw.intent === 'Commercial' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      kw.intent === 'Transactional' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                      'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {kw.intent}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-xs text-slate-400 bg-dark-900 px-2 py-1 rounded border border-white/10">{kw.type}</span>
                  </td>
                  <td className="p-4 text-sm font-medium text-slate-300">
                    {kw.volume.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                       <div className="w-12 bg-dark-800 rounded-full h-2 overflow-hidden">
                          <div className={`h-full ${kw.kd < 15 ? 'bg-emerald-400' : kw.kd < 30 ? 'bg-amber-400' : 'bg-rose-400'}`} style={{ width: `${kw.kd}%` }}></div>
                       </div>
                       <span className="text-sm font-bold text-slate-300">{kw.kd}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-slate-400">
                    ${kw.cpc.toFixed(2)}
                  </td>
                  <td className="p-4">
                     <button className="p-1.5 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 rounded transition-colors group relative">
                        <Plus className="h-4 w-4" />
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-dark-900 border border-white/10 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Add to List</span>
                     </button>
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
