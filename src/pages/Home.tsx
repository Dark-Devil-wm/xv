import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2, Dumbbell, Users, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { FAQ } from '../components/FAQ';

export function Home() {
  return (
    <>
      <SEO 
        title="POWER ZONE GYM | Best Gym in Lahore for Fitness, Fat Loss & Muscle Gain"
        description="Join POWER ZONE GYM in Lahore for professional personal training, fat loss programs, muscle building workouts, and affordable gym memberships."
        keywords="gym in Lahore, gym in Shahodi Garhi, fitness center near me, best fitness gym in Lahore, weight loss training Punjab, personal trainer near me, affordable gym membership Lahore, bodybuilding gym Pakistan"
      />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
            alt="Gym weight lifting" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-black mb-6 leading-tight"
          >
            TRANSFORM YOUR <span className="text-primary-500">BODY</span>,<br/>
            TRANSFORM YOUR <span className="text-brand-blue">LIFE</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-300 font-light mb-10 max-w-2xl mx-auto"
          >
            Elite personal training, luxury equipment, and a community built to push you further. Marghzar Lahore's premium fitness destination.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/pricing" className="w-full sm:w-auto bg-primary-500 hover:bg-primary-500/90 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center">
              Join Now <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/contact" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center">
              Free Trial
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary-500 font-bold tracking-widest text-sm uppercase mb-2">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-black font-heading uppercase">Premium Fitness Services</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Strength Training in Lahore', desc: 'Build power and resilience with our state-of-the-art free weights and resistance machines.', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800' },
              { title: 'Fat Loss Programs', desc: 'Scientifically backed cardiovascular and HIIT routines to shred fat efficiently.', img: 'https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&q=80&w=800' },
              { title: 'Muscle Building Workouts', desc: 'Hypertrophy focused training plans designed by elite fitness professionals.', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800' }
            ].map((service, i) => (
              <div key={i} className="group relative overflow-hidden rounded-sm bg-zinc-900 border border-white/5">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold uppercase font-heading mb-2">{service.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <Link to="/about" className="text-primary-500 text-sm font-semibold uppercase tracking-wider flex items-center">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-primary-500 font-bold tracking-widest text-sm uppercase mb-2">Why Choose Us</h2>
              <h3 className="text-4xl md:text-5xl font-black font-heading uppercase mb-6">More Than Just A Gym</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed text-lg">
                We are more than just a place to sweat. Power Zone Gym provides the environment, the tools, and the expert guidance you need to smash your fitness goals safely and effectively.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Dumbbell, text: 'Modern & Advanced Equipment' },
                  { icon: Users, text: 'Certified Personal Trainers' },
                  { icon: CheckCircle2, text: 'Affordable Membership Plans' },
                  { icon: Clock, text: 'Clean Environment & Flexible Timings' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 bg-zinc-900/50 p-4 rounded-sm border border-white/5">
                    <div className="bg-primary-500/10 p-3 rounded-full">
                      <item.icon className="h-6 w-6 text-primary-500" />
                    </div>
                    <span className="font-semibold">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[3/4] rounded-sm overflow-hidden border border-white/10 relative z-10">
                 <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1000" alt="Gym training" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-500 z-0">
           <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover mix-blend-overlay opacity-20" alt="background" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-6xl font-black font-heading uppercase tracking-wider mb-6">Ready to Start?</h2>
          <p className="text-xl mb-10 font-medium">Join the best fitness gym in Lahore today and get your first session free.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/pricing" className="bg-background text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center hover:bg-zinc-900">
              View Memberships
            </Link>
            <a href="https://wa.me/923044603006" target="_blank" rel="noreferrer" className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
