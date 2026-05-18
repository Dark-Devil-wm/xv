import { SEO } from '../components/SEO';
import { Dumbbell, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Services() {
  const services = [
    { title: 'Strength Training', desc: 'Build power and resilience with our state-of-the-art free weights and resistance machines.', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800' },
    { title: 'Fat Loss Programs', desc: 'Scientifically backed cardiovascular and HIIT routines to shred fat efficiently.', img: 'https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&q=80&w=800' },
    { title: 'Muscle Building', desc: 'Hypertrophy focused training plans designed by elite fitness professionals.', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800' },
    { title: 'CrossFit & Conditioning', desc: 'High-intensity functional training to improve your overall athletic performance and stamina.', img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&q=80&w=800' },
    { title: 'Personal Training', desc: '1-on-1 expert guidance tailored to your specific goals, ensuring maximum results.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800' },
    { title: 'Nutrition Coaching', desc: 'Custom meal plans and dietary advice to fuel your body and complement your training.', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <>
      <SEO 
        title="Fitness Gym Services in Lahore | POWER ZONE GYM"
        description="Discover premium fitness services at POWER ZONE GYM Lahore including strength training, fat loss programs, personal training and more."
        keywords="gym services Lahore, personal trainer Lahore, weight loss programs, crossfit gym Pakistan, fitness coaching near me"
      />
      
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary-500 font-bold tracking-widest text-sm uppercase mb-2">Our Expertise</h2>
            <h1 className="text-4xl md:text-6xl font-black font-heading uppercase">Premium Services</h1>
            <p className="text-xl text-zinc-400 mt-6 max-w-2xl mx-auto">
              Everything you need to transform your body under one roof. Expert trainers, modern equipment, and proven programs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, i) => (
              <div key={i} className="group relative overflow-hidden rounded-sm bg-zinc-900 border border-white/5">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold uppercase font-heading mb-2">{service.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-zinc-900 p-8 md:p-12 border border-primary-500/20 rounded-sm text-center">
            <h3 className="text-3xl font-black font-heading uppercase mb-4">Not sure where to start?</h3>
            <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
              Book a free consultation with one of our expert trainers to discuss your goals and find the perfect program.
            </p>
            <Link to="/contact" className="bg-primary-500 hover:bg-primary-500/90 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center">
              Book Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
