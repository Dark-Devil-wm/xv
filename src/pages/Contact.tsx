import { SEO } from '../components/SEO';
import { Mail, MessageCircle, Phone } from 'lucide-react';

export function Contact() {
  return (
    <>
      <SEO 
        title="Contact POWER ZONE GYM | Join the Best Gym in Lahore"
        description="Get in touch with us. Call, email, or message us on WhatsApp to book your free trial or ask about our fitness programs."
        keywords="contact gym Lahore, join gym Shahodi Garhi, personal trainer near me, fitness center contact, gym membership inquiry"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h1 className="text-5xl md:text-6xl font-black font-heading uppercase tracking-wider mb-6">Get In Touch</h1>
              <p className="text-lg text-zinc-400 mb-12">Have questions about our training programs or want to book a free trial? Send us a message and our team will get back to you.</p>

              <div className="space-y-6">
                <a 
                  href="https://wa.me/923044603006" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center p-6 bg-zinc-900 border border-white/10 hover:border-primary-500 rounded-sm transition-colors group"
                >
                  <div className="bg-[#25D366]/10 p-4 rounded-full mr-6 group-hover:bg-[#25D366]/20 transition-colors">
                    <MessageCircle className="h-8 w-8 text-[#25D366]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading uppercase mb-1">WhatsApp Us</h3>
                    <p className="text-zinc-400">Fastest way to get a response</p>
                  </div>
                </a>

                <div className="flex items-center p-6 bg-zinc-900 border border-white/10 rounded-sm">
                  <div className="bg-primary-500/10 p-4 rounded-full mr-6">
                    <Phone className="h-8 w-8 text-primary-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading uppercase mb-1">Call Us</h3>
                    <p className="text-zinc-400">0304 4603006</p>
                  </div>
                </div>

                <div className="flex items-center p-6 bg-zinc-900 border border-white/10 rounded-sm">
                  <div className="bg-brand-blue/10 p-4 rounded-full mr-6">
                    <Mail className="h-8 w-8 text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading uppercase mb-1">Email Us</h3>
                    <p className="text-zinc-400">info@powerzone.com.pk</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-white/10 p-8 rounded-sm">
              <h3 className="text-2xl font-bold font-heading uppercase mb-6 text-primary-500">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="0304 4603006"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-[#050505] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-primary-500 hover:bg-primary-500/90 text-white font-bold uppercase tracking-widest py-4 rounded-sm transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
