import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail, Settings } from 'lucide-react';
import logoUrl from '../../assets/images/power_zone_logo_1779090931505.png';

export function Footer() {
  return (
    <footer className="bg-[#020202] pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <img src={logoUrl} alt="POWER ZONE" className="h-10 w-10 object-contain" />
              <span className="font-heading font-bold text-2xl tracking-wider">POWER ZONE</span>
            </Link>
            <p className="text-zinc-400 mb-6 font-light leading-relaxed">
              Transform your body at Lahore's most premium fitness center. Expert coaching, luxury equipment, and elite atmosphere.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-zinc-400 hover:text-primary-500 transition-colors">About Us</Link></li>
              <li><Link to="/pricing" className="text-zinc-400 hover:text-primary-500 transition-colors">Membership Plans</Link></li>
              <li><Link to="/location" className="text-zinc-400 hover:text-primary-500 transition-colors">Location</Link></li>
              <li><Link to="/blog" className="text-zinc-400 hover:text-primary-500 transition-colors">Fitness Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-4 text-zinc-400">
              <li>Personal Training</li>
              <li>Weight Loss Programs</li>
              <li>Muscle Building</li>
              <li>Group Classes</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary-500 mr-3 mt-1 flex-shrink-0" />
                <span className="text-zinc-400">Marghzar Housing Scheme, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-primary-500 mr-3 flex-shrink-0" />
                <span className="text-zinc-400">0304 4603006</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-primary-500 mr-3 flex-shrink-0" />
                <span className="text-zinc-400">info@powerzone.com.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
          <p>&copy; {new Date().getFullYear()} POWER ZONE GYM. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/about" className="hover:text-primary-500 transition-colors">Privacy</Link>
            <Link to="/admin" className="hover:text-primary-500 transition-colors flex items-center gap-1">
              <Settings className="h-3 w-3" /> System Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
