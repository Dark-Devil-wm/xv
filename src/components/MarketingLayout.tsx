import { Outlet, Link } from 'react-router-dom';
import { Globe } from 'lucide-react';

export function MarketingLayout() {
  return (
    <div className="min-h-screen bg-dark-900 text-slate-300 font-sans selection:bg-primary-500 selection:text-white flex flex-col">
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between relative z-50">
        <Link to="/" className="flex items-center">
          <Globe className="h-8 w-8 text-primary-400 mr-2" />
          <span className="font-display font-bold text-2xl text-white tracking-tight">GymRank<span className="text-primary-500">AI</span></span>
        </Link>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link to="/about" className="text-slate-300 hover:text-white transition-colors">About</Link>
          <Link to="/services" className="text-slate-300 hover:text-white transition-colors">Services</Link>
          <Link to="/pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</Link>
          <Link to="/blog" className="text-slate-300 hover:text-white transition-colors">Blog</Link>
          <Link to="/gym" className="text-slate-300 hover:text-white transition-colors">Live Demo</Link>
          <div className="flex items-center space-x-4 border-l border-white/10 pl-8">
            <Link to="/login" className="text-slate-300 hover:text-white transition-colors">Log in</Link>
            <Link to="/signup" className="px-5 py-2.5 bg-white text-dark-900 hover:bg-slate-200 rounded-lg font-bold transition-colors">
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>
      
      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-[#0b1120] border-t border-white/5 py-12 text-center mt-auto">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center mb-6">
            <Globe className="h-6 w-6 text-primary-400 mr-2" />
            <span className="font-display font-bold text-xl text-white tracking-tight">GymRank<span className="text-primary-500">AI</span></span>
          </div>
          <p className="text-slate-500 text-sm">© {(new Date().getFullYear())} GymRank AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
