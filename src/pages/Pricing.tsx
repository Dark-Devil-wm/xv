import { SEO } from '../components/SEO';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Pricing() {
  const plans = [
    {
      name: "Monthly Plan",
      price: "Rs. 5,000",
      description: "Perfect for getting started",
      features: [
        "Full Gym Access",
        "Free Diet Plan Consultation",
        "Locker Usage",
        "Flexible Timings"
      ]
    },
    {
      name: "3-Month Plan",
      price: "Rs. 13,500",
      description: "Save more with our quarterly plan",
      features: [
        "Everything in Monthly",
        "1 Personal Training Session",
        "Dedicated Workout Routine",
        "Priority Support"
      ],
      popular: true
    },
    {
      name: "Yearly Plan",
      price: "Rs. 45,000",
      description: "Best value for serious athletes",
      features: [
        "Everything in 3-Month",
        "Free Gym Merchandise",
        "Unlimited Fitness Assessments",
        "Guest Passes (2/month)"
      ]
    }
  ];

  return (
    <>
      <SEO 
        title="Gym Membership Plans in Lahore | Affordable Pricing at POWER ZONE GYM"
        description="Explore our cheap gym plans in Lahore. Monthly, 3-month, and yearly affordable fitness memberships available."
        keywords="cheap gym in Lahore, affordable fitness gym Lahore, gym membership prices, affordable gym near me, cheap gym near Shahodi Garhi"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl md:text-6xl font-black font-heading uppercase tracking-wider mb-6">Membership Plans</h1>
            <p className="text-lg text-zinc-400">Affordable gym memberships with no hidden fees. Start your fitness journey in Lahore today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div 
                key={i} 
                className={`relative bg-zinc-900 border ${plan.popular ? 'border-primary-500' : 'border-white/10'} p-8 rounded-sm flex flex-col pt-12`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-black font-heading uppercase mb-2">{plan.name}</h3>
                <p className="text-zinc-400 text-sm mb-6">{plan.description}</p>
                <div className="text-4xl font-bold mb-8 text-primary-500">{plan.price}<span className="text-lg text-zinc-500 font-normal"> /term</span></div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center text-sm text-zinc-300">
                      <Check className="h-5 w-5 text-primary-500 mr-3 flex-shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/contact" 
                  className={`w-full py-4 text-center rounded-sm font-bold uppercase tracking-widest transition-colors ${plan.popular ? 'bg-primary-500 hover:bg-primary-500/90 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                >
                  Choose Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
