import { motion } from 'motion/react';
import { 
  Globe, 
  TrendingUp, 
  Users, 
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const trafficData = [
  { name: 'Mon', organic: 4000, direct: 2400 },
  { name: 'Tue', organic: 3000, direct: 1398 },
  { name: 'Wed', organic: 2000, direct: 9800 },
  { name: 'Thu', organic: 2780, direct: 3908 },
  { name: 'Fri', organic: 1890, direct: 4800 },
  { name: 'Sat', organic: 2390, direct: 3800 },
  { name: 'Sun', organic: 3490, direct: 4300 },
];

const keywordData = [
  { name: 'gym near me', pos: 3, prev: 5, vol: 12000 },
  { name: 'best gym in lahore', pos: 1, prev: 1, vol: 8500 },
  { name: 'fat loss gym', pos: 5, prev: 8, vol: 4200 },
  { name: 'personal trainer', pos: 12, prev: 15, vol: 6000 },
];

export function DashboardHome() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Overview</h1>
          <p className="text-slate-400 mt-1">Here's what's happening with your gym websites today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-dark-800 border border-white/10 hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
            Export Report
          </button>
          <button className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-sm font-medium text-white transition-colors shadow-[0_0_15px_rgba(79,70,229,0.5)]">
            + Generate Site
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Organic Traffic"
          value="45.2K"
          change="+12.5%"
          isPositive={true}
          icon={Globe}
          iconColor="text-blue-400"
          iconBg="bg-blue-400/10"
        />
        <MetricCard 
          title="Avg. Local Ranking"
          value="#3.2"
          change="+1.1"
          isPositive={true}
          icon={TrendingUp}
          iconColor="text-emerald-400"
          iconBg="bg-emerald-400/10"
        />
        <MetricCard 
          title="Leads Captured"
          value="284"
          change="-2.4%"
          isPositive={false}
          icon={Users}
          iconColor="text-primary-500"
          iconBg="bg-primary-500/10"
        />
        <MetricCard 
          title="Generated Pages"
          value="1,048"
          change="+12"
          isPositive={true}
          icon={Activity}
          iconColor="text-purple-400"
          iconBg="bg-purple-400/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Traffic Overview</h2>
            <select className="bg-dark-900 border border-white/10 text-sm rounded-md px-3 py-1 text-slate-300 outline-none focus:border-primary-500 transition-colors">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#ffffff10', borderRadius: '0.5rem', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="organic" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorOrganic)" />
                <Area type="monotone" dataKey="direct" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorDirect)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Panel */}
        <div className="glass-panel rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Top Local Keywords</h2>
            <button className="text-primary-400 text-sm hover:text-primary-300">View All</button>
          </div>
          <div className="space-y-4 flex-1">
            {keywordData.map((kw, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-dark-900 border border-white/5 rounded-lg hover:border-white/10 transition-colors">
                <div>
                  <div className="text-sm font-medium text-slate-200">{kw.name}</div>
                  <div className="text-xs text-slate-500 mt-1">Vol: {kw.vol.toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">#{kw.pos}</div>
                    <div className={`text-xs flex items-center justify-end mt-0.5 ${kw.pos < kw.prev ? 'text-emerald-400' : kw.pos > kw.prev ? 'text-rose-400' : 'text-slate-500'}`}>
                      {kw.pos < kw.prev ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : kw.pos > kw.prev ? <ArrowDownRight className="h-3 w-3 mr-0.5" /> : null}
                      {Math.abs(kw.prev - kw.pos) || '-'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-white/5">
            <button className="w-full py-2 bg-dark-900 hover:bg-white/5 rounded-lg text-sm text-primary-400 transition-colors border border-primary-500/20 hover:border-primary-500/50 flex items-center justify-center">
              <Search className="h-4 w-4 mr-2" /> Research New Keywords
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, change, isPositive, icon: Icon, iconColor, iconBg }: { title: string, value: string, change: string, isPositive: boolean, icon: any, iconColor: string, iconBg: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 rounded-xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg ${iconBg}`}>
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
      </div>
      <div className="flex items-center text-sm relative z-10">
        <span className={`inline-flex items-center font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
          {isPositive ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
          {change}
        </span>
        <span className="text-slate-500 ml-2">vs last month</span>
      </div>
    </motion.div>
  );
}
