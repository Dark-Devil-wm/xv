import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, ArrowRight, Zap, Target, BarChart, CheckCircle2 } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-900 text-slate-300 font-sans selection:bg-primary-500 selection:text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary-600/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute top-48 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>

      {/* Nav */}
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center">
          <Globe className="h-8 w-8 text-primary-400 mr-2" />
          <span className="font-display font-bold text-2xl text-white tracking-tight">GymRank<span className="text-primary-500">AI</span></span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
          <Link to="/login" className="text-slate-300 hover:text-white transition-colors">Log in</Link>
          <Link to="/login" className="px-5 py-2.5 bg-white text-dark-900 hover:bg-slate-200 rounded-lg font-bold transition-colors">
            Start Free Trial
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="container mx-auto px-6 pt-32 pb-24 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8">
            <Zap className="w-4 h-4 mr-2" /> The #1 SEO Operating System for Gyms
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter leading-tight mb-8 max-w-4xl mx-auto">
            Build Gym Websites That <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent">Actually Rank & Convert.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Stop losing leads to competitors. GymRank AI automatically generates SEO-optimized local pages, writes high-ranking fitness blogs, and captures leads for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login" className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent hover:from-primary-500 hover:to-accent/80 text-white rounded-xl font-bold text-lg shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all flex items-center">
              Generate Your Gym Site <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <p className="text-sm text-slate-500 sm:ml-4">No credit card required • 14-day free trial</p>
          </div>
        </motion.div>

        {/* Dashboard Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="glass-panel border-white/10 rounded-2xl p-2 shadow-2xl relative z-10 bg-dark-900/80">
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent z-20 pointer-events-none rounded-2xl h-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000" 
              alt="GymRank AI Dashboard" 
              className="w-full rounded-xl opacity-80"
              style={{ filter: "hue-rotate(200deg) saturate(1.5) contrast(1.1)" }}
            />
          </div>
        </motion.div>
      </main>

      {/* Features */}
      <section className="py-24 bg-dark-900 border-t border-white/5 relative z-10" id="features">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Everything you need to dominate local SEO.</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">We've automated the entire technical SEO process so you can focus on training clients.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="glass-panel p-8 rounded-2xl">
              <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center text-primary-400 mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Local SEO Pages</h3>
              <p className="text-slate-400 leading-relaxed">Instantly generate programmatic landing pages targeting "gym near me" and specific local neighborhoods with embedded Google Maps.</p>
            </div>
            
            <div className="glass-panel p-8 rounded-2xl">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Auto AI Blog Engine</h3>
              <p className="text-slate-400 leading-relaxed">Let AI write and schedule highly-optimized fitness articles for fat loss and muscle gain to pull in informational search traffic effortlessly.</p>
            </div>
            
            <div className="glass-panel p-8 rounded-2xl">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Conversion-Optimized</h3>
              <p className="text-slate-400 leading-relaxed">Built-in lead capture forms, WhatsApp widgets, and high-converting CTA sections designed specifically to turn web traffic into gym walk-ins.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
