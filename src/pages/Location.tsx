import { SEO } from '../components/SEO';
import { MapPin, Navigation, Clock } from 'lucide-react';

export function Location() {
  return (
    <>
      <SEO 
        title="Best Gym in Lahore | POWER ZONE GYM Location & Directions"
        description="Find our premium gym located in Marghzar Housing Scheme, Lahore. Get directions and view our operating hours."
        keywords="gym near me, best gym in Shahodi Garhi, gym location Lahore, fitness center address, fitness center near me, bodybuilding gym in Punjab"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl md:text-6xl font-black font-heading uppercase tracking-wider mb-6">Our Location</h1>
            <p className="text-lg text-zinc-400">Conveniently located in Marghzar Housing Scheme, Lahore.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-zinc-900 border border-white/10 p-8 rounded-sm">
                <div className="flex items-start mb-6">
                  <MapPin className="h-6 w-6 text-primary-500 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold font-heading uppercase mb-2">Address</h3>
                    <p className="text-zinc-400">
                      Marghzar Housing Scheme<br />
                      Lahore, Punjab 54000<br />
                      Pakistan
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center text-sm font-semibold text-primary-500 hover:text-white transition-colors"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="bg-zinc-900 border border-white/10 p-8 rounded-sm">
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-primary-500 mr-4 mt-1 flex-shrink-0" />
                  <div className="w-full">
                    <h3 className="text-xl font-bold font-heading uppercase mb-4">Opening Hours</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                      <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Monday - Friday</span>
                        <span className="text-white">6:00 AM - 11:00 PM</span>
                      </li>
                      <li className="flex justify-between border-b border-white/5 pb-2">
                        <span>Saturday</span>
                        <span className="text-white">6:00 AM - 10:00 PM</span>
                      </li>
                      <li className="flex justify-between pb-2">
                        <span>Sunday</span>
                        <span className="text-base font-medium text-primary-500">Closed</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="w-full h-full min-h-[400px] bg-zinc-800 rounded-sm overflow-hidden border border-white/10 relative">
                {/* Fallback map embed, replace with real Google Maps iframe if needed */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13609.689849206124!2d74.24647311145618!3d31.485108422453535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903d6d026bcbb%3A0xf5140d3a5ce3a633!2sMarghzar%20Housing%20Scheme%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1714578129035!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
