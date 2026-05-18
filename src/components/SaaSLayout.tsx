import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Globe, 
  PenTool, 
  Search, 
  MapPin, 
  Activity, 
  Settings,
  Users,
  Bell,
  Search as SearchIcon,
  LogOut
} from 'lucide-react';

const sidebarLinks = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'AI Websites', icon: Globe, path: '/dashboard/sites' },
  { name: 'AI Blog Engine', icon: PenTool, path: '/dashboard/blogs' },
  { name: 'Keyword Research', icon: Search, path: '/dashboard/keywords' },
  { name: 'Local SEO', icon: MapPin, path: '/dashboard/local' },
  { name: 'SEO Optimizer', icon: Activity, path: '/dashboard/seo' },
  { name: 'Leads CRM', icon: Users, path: '/dashboard/leads' },
  { name: 'Admin', icon: Settings, path: '/dashboard/settings' },
];

export function SaaSLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden text-slate-300">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 glass-panel border-r border-white/5 flex flex-col z-20">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Globe className="h-6 w-6 text-primary-400 mr-2" />
          <span className="font-display font-bold text-xl text-white tracking-tight">GymRank<span className="text-primary-500">AI</span></span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {sidebarLinks.map((link) => {
            const isActive = location.pathname === link.path || (link.path !== '/dashboard' && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-500/10 text-primary-400 font-medium' 
                    : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                <link.icon className={`h-5 w-5 mr-3 ${isActive ? 'text-primary-400' : 'text-slate-500'}`} />
                {link.name}
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-white/5">
          <Link to="/settings" className="flex items-center px-3 py-2 text-sm text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
            <Settings className="h-5 w-5 mr-3 text-slate-500" />
            Settings
          </Link>
          <div className="flex items-center px-3 py-2 text-sm text-slate-400 cursor-pointer hover:text-white rounded-lg hover:bg-white/5 mt-1 transition-colors">
            <LogOut className="h-5 w-5 mr-3 text-slate-500" />
            Sign out
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl -z-10 mix-blend-screen pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 mix-blend-screen pointer-events-none transform -translate-x-1/2 translate-y-1/2"></div>
        
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 glass-panel border-b border-white/5 z-10 sticky top-0">
          <div className="flex items-center bg-dark-800 rounded-lg border border-white/5 px-3 py-1.5 w-64 focus-within:border-primary-500/50 transition-colors">
            <SearchIcon className="h-4 w-4 text-slate-500 mr-2" />
            <input 
              type="text" 
              placeholder="Search workspaces..." 
              className="bg-transparent border-none text-sm outline-none text-slate-300 w-full placeholder-slate-600"
            />
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full neon-border"></span>
            </button>
            <div className="flex items-center pl-4 border-l border-white/10 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-500 to-accent flex items-center justify-center text-white font-medium text-sm shadow-lg">
                JD
              </div>
              <span className="ml-3 text-sm font-medium text-slate-200">John Doe</span>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-8 z-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
