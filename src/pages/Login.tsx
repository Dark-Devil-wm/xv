import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe, ArrowRight } from 'lucide-react';
import { useState, FormEvent } from 'react';

export function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none transform -translate-x-1/2 translate-y-1/2"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel w-full max-w-md p-8 rounded-2xl relative z-10 shadow-2xl border-white/10"
      >
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center">
            <Globe className="h-8 w-8 text-primary-400 mr-2" />
            <span className="font-display font-bold text-2xl text-white tracking-tight">GymRank<span className="text-primary-500">AI</span></span>
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-white text-center mb-2">Welcome back</h2>
        <p className="text-slate-400 text-center text-sm mb-8">Enter your details to access your dashboard.</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-primary-500 transition-colors"
              placeholder="owner@mygym.com"
            />
          </div>
          
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <a href="#" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">Forgot password?</a>
            </div>
            <input 
              type="password" 
              required
              className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-2.5 text-white outline-none focus:border-primary-500 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-primary-600 to-accent hover:from-primary-500 hover:to-accent/80 text-white rounded-lg px-4 py-3 font-bold mt-4 shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center disabled:opacity-70"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>Sign In <ArrowRight className="w-4 h-4 ml-2" /></>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          Don't have an account? <Link to="/signup" className="text-primary-400 font-medium hover:text-primary-300">Start 14-day free trial</Link>
        </div>
      </motion.div>
    </div>
  );
}
