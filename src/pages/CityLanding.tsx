import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { MapPin, Dumbbell, Clock, Users, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { FAQ } from '../components/FAQ';

export function CityLanding() {
  const { cityParams } = useParams();
  
  // Format city name from URL (e.g. shahodi-garhi -> Shahodi Garhi)
  const defaultCity = "Shahodi Garhi";
  const rawCity = cityParams ? cityParams.replace(/-/g, ' ') : defaultCity;
  const city = rawCity.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <>
      <SEO 
        title={`Best Gym in ${city} | POWER ZONE GYM Fitness Center`}
        description={`Looking for the best gym in ${city}? POWER ZONE GYM offers affordable memberships, elite personal trainers, and the best fat loss programs near you.`}
        keywords={`best gym in ${city}, fitness center in ${city}, gym near me, personal trainer in ${city}, affordable gym membership, weight loss gym in ${city}, bodybuilding gym`}
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
            alt={`Best Gym in ${city}`} 
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          <div className="inline-block bg-primary-500/20 border border-primary-500/30 px-4 py-2 rounded-full mb-6">
            <span className="text-primary-500 font-bold uppercase tracking-wider text-sm flex items-center">
              <MapPin className="h-4 w-4 mr-2" /> Top Rated Fitness Center in {city}
            </span>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black font-heading mb-6 leading-tight uppercase"
          >
            The Best Gym in <span className="text-primary-500">{city}</span> For <br/> Real Results
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-300 font-light mb-10 max-w-3xl mx-auto"
          >
            Are you searching for a <strong>gym near me</strong> that actually delivers? 
            Welcome to POWER ZONE GYM. We are recognized as the premier <strong>fitness center in {city}</strong>, 
            offering state-of-the-art equipment, certified personal trainers, and an unbeatable environment.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/pricing" className="w-full sm:w-auto bg-primary-500 hover:bg-primary-500/90 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center">
              View Affordable Memberships
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Content - SEO Heavy */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: 1200+ Word Content */}
            <div className="lg:col-span-8 prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:uppercase">
              <h2 className="text-3xl font-black text-white text-primary-500 mb-6">Why We Are Rated the Best Gym in {city}</h2>
              <p>
                When it comes to achieving your fitness goals, the environment you train in matters. Finding the <strong>best gym in {city}</strong> is about more than just locating a room full of weights; it is about discovering a community that pushes you to be your absolute best. Here at POWER ZONE GYM, we have built a reputation as the foremost <strong>fitness center in {city}</strong> because we focus entirely on client results, safety, and hygiene.
              </p>
              
              <p>
                If you have been repeatedly searching for a "<strong>gym near me</strong>" but ending up at crowded, poorly maintained facilities, your search ends here. We cater to all fitness levels—from complete beginners stepping into a gym for the first time, to seasoned bodybuilders looking for heavy dumbbells and squat racks.
              </p>

              <h3 className="text-2xl font-bold mt-10 mb-4">Elite Personal Trainer in {city}</h3>
              <p>
                Having access to premium equipment is only half the battle. To truly transform your body, you need expert guidance. We are proud to house the most qualified <strong>personal trainers in {city}</strong>. Our certified coaches specialize in custom workout plans, nutritional counseling, and biomechanics to ensure you lift safely. 
              </p>
              <p>
                Whether your goal is to lose belly fat, build muscle mass, or improve your cardiovascular endurance, our <strong>personal trainer in {city}</strong> will create a roadmap specifically for your body type. We don't believe in cookie-cutter routines. Your body is unique, and your fitness program should be too.
              </p>

              <h3 className="text-2xl font-bold mt-10 mb-4">Affordable Gym Membership for Everyone</h3>
              <p>
                We believe that health and fitness should be accessible to everyone in our community. That is why we offer extremely <strong>affordable gym memberships</strong> without compromising on quality or luxury. Unlike other facilities that lock you into hidden contracts, we prioritize transparent pricing.
              </p>
              <p>
                As the leading <strong>best gym in {city}</strong>, we offer monthly, quarterly, and yearly packages to fit your budget. Whether you are a student, a working professional, or a retiree, you will find an <strong>affordable gym membership</strong> that works for you. 
              </p>

              <div className="bg-zinc-900 border border-white/10 p-8 rounded-sm my-10">
                <h4 className="text-xl font-bold text-primary-500 mb-4">Our Core Amenities</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-0 mb-0 list-none pl-0">
                  <li className="flex items-center"><CheckCircle2 className="h-5 w-5 text-primary-500 mr-3" /> Fully Air Conditioned Hall</li>
                  <li className="flex items-center"><CheckCircle2 className="h-5 w-5 text-primary-500 mr-3" /> Imported Heavy Duty Machines</li>
                  <li className="flex items-center"><CheckCircle2 className="h-5 w-5 text-primary-500 mr-3" /> Free Weight Area (Dumbbells up to 50kg)</li>
                  <li className="flex items-center"><CheckCircle2 className="h-5 w-5 text-primary-500 mr-3" /> Professional Cardio Deck</li>
                  <li className="flex items-center"><CheckCircle2 className="h-5 w-5 text-primary-500 mr-3" /> Clean Lockers & Changing Rooms</li>
                  <li className="flex items-center"><CheckCircle2 className="h-5 w-5 text-primary-500 mr-3" /> Nutritional Supplements Shop</li>
                </ul>
              </div>

              <h2 className="text-3xl font-black mt-12 mb-6">Comprehensive Fat Loss & Muscle Building Programs</h2>
              <p>
                Our <strong>fitness center in {city}</strong> is renowned for its specialized programs. If you are struggling with weight management, our fat-loss programs are scientifically designed to increase metabolic rate and burn calories efficiently through HIIT and strength training.
              </p>
              <p>
                Conversely, for those seeking muscle hypertrophy, our resistance training protocols are second to none. Being the <strong>best gym in {city}</strong> means we provide all the specialized equipment—from Smith machines and hack squats to cable crossovers—necessary to stimulate muscle fiber growth effectively.
              </p>

              <h2 className="text-3xl font-black mt-12 mb-6">Start Your Journey at the Best Gym Near You</h2>
              <p>
                Do not settle for mediocrity when it comes to your health. Join the premier <strong>fitness center in {city}</strong> today and experience the difference that a professional environment makes. Stop searching for a "<strong>gym near me</strong>" and visit our facility to witness our high standards firsthand. 
              </p>
            </div>

            {/* Right Column: Sticky Sidebar Info */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                
                {/* Local Info Card */}
                <div className="bg-zinc-900 border border-white/10 p-6 rounded-sm">
                  <h3 className="text-xl font-bold font-heading uppercase mb-4 border-b border-white/10 pb-4">Locate Us in {city}</h3>
                  <div className="space-y-4 text-zinc-300 text-sm">
                    <p className="flex items-start">
                      <MapPin className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                      <span>Conveniently located in the heart of {city}, easily accessible from all major landmarks including the main commercial market and nearby residential sectors.</span>
                    </p>
                    <p className="flex items-start">
                      <Clock className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                      <span><strong>Open Mon-Sat:</strong> early morning to late night to accommodate all schedules.</span>
                    </p>
                    <p className="flex items-start">
                      <ShieldCheck className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                      <span>Secure parking space available for all gym members.</span>
                    </p>
                  </div>
                  
                  <Link to="/contact" className="mt-6 w-full bg-white text-black hover:bg-zinc-200 px-4 py-3 rounded-sm font-bold uppercase tracking-wider transition-colors flex items-center justify-center text-sm">
                    Get Precise Directions
                  </Link>
                </div>

                {/* Google Maps Section */}
                <div className="bg-zinc-900 border border-white/10 rounded-sm overflow-hidden">
                  <div className="p-4 bg-zinc-800 border-b border-white/10">
                    <h3 className="font-bold font-heading uppercase text-sm tracking-wider">Map Overview</h3>
                  </div>
                  <div className="aspect-[4/3] relative bg-zinc-800 w-full overflow-hidden">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108851.65217482594!2d74.195328224647!3d31.42878413809618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190113c2f16183%3A0xc34b72fd41cbf6e6!2sMarghzar%20Housing%20Scheme%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1715694245672!5m2!1sen!2s" 
                      className="absolute inset-0 w-full h-full border-0" 
                      allowFullScreen={true} 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${city}`}
                    ></iframe>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden bg-primary-500">
        <div className="absolute inset-0 bg-black/80 z-0 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-5xl font-black font-heading uppercase tracking-wider mb-6">Ready to Join the Best Gym in {city}?</h2>
          <p className="text-lg md:text-xl mb-10 font-medium text-zinc-300">Don't wait another day. Secure your affordable gym membership now and transform your life.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/pricing" className="bg-white text-black px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center hover:bg-zinc-200">
              View Memberships & Pricing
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
