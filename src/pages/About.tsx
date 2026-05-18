import { SEO } from '../components/SEO';
import { Award, Target, Heart } from 'lucide-react';

export function About() {
  return (
    <>
      <SEO 
        title="About POWER ZONE GYM | Professional Gym Trainers in Lahore"
        description="Learn about our mission, our elite trainers, and why POWER ZONE GYM is the top rated fitness center in Marghzar Lahore."
        keywords="personal trainer in Lahore, best gym in Shahodi Garhi, muscle gain gym Pakistan, fitness coaching Punjab, gym mission"
      />
      
      {/* Header */}
      <section className="relative py-24 bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=2000" alt="About Gym" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black font-heading uppercase tracking-wider mb-4">About Us</h1>
          <p className="text-xl text-primary-500 font-medium uppercase tracking-widest">Professional Gym Trainers in Lahore</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black font-heading uppercase mb-6">Our Mission</h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                At POWER ZONE GYM, our mission is simple: to provide the highest quality fitness experience in Lahore. We believe that fitness is for everyone, whether you are a beginner looking to lose weight or a bodybuilder aiming for maximum muscle growth.
              </p>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Located in the heart of Marghzar Housing Scheme, we've built a sanctuary for those who are serious about their health. With our state-of-the-art equipment and elite certified trainers, we ensure every workout brings you one step closer to your goals.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-zinc-900 border border-white/5 p-6 text-center rounded-sm">
                  <Award className="h-8 w-8 text-primary-500 mx-auto mb-3" />
                  <h3 className="font-heading font-bold text-lg">Elite Trainers</h3>
                </div>
                <div className="bg-zinc-900 border border-white/5 p-6 text-center rounded-sm">
                  <Target className="h-8 w-8 text-primary-500 mx-auto mb-3" />
                  <h3 className="font-heading font-bold text-lg">Proven Results</h3>
                </div>
                <div className="bg-zinc-900 border border-white/5 p-6 text-center rounded-sm">
                  <Heart className="h-8 w-8 text-primary-500 mx-auto mb-3" />
                  <h3 className="font-heading font-bold text-lg">Welcoming Vibe</h3>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800" alt="Gym weights" className="rounded-sm object-cover h-full w-full" />
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" alt="Gym training" className="rounded-sm object-cover h-full w-full mt-8" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
