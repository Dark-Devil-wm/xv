import { SEO } from '../components/SEO';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "How do I choose the best gym in Lahore?",
    answer: "Look for a gym with certified personal trainers, clean facilities, modern equipment, and flexible timings. POWER ZONE GYM in Marghzar Lahore offers all this along with premium coaching."
  },
  {
    question: "What is included in the gym membership?",
    answer: "Our memberships include full access to all fitness equipment, locker usage, free initial diet consultation, and flexible hours. Yearly plans also include guest passes."
  },
  {
    question: "Do you offer personal training in Lahore?",
    answer: "Yes! We have elite certified personal trainers who provide 1-on-1 coaching, customized workout routines, and dedicated diet plans tailored to your goals."
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, we offer a free trial session for new members so you can experience our luxury equipment and atmosphere before joining."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-500 font-bold tracking-widest text-sm uppercase mb-2">Got Questions?</h2>
          <h3 className="text-4xl md:text-5xl font-black font-heading uppercase">Frequently Asked Questions</h3>
        </div>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-zinc-900 border border-white/10 p-6 rounded-sm">
              <h4 className="text-xl font-bold font-heading uppercase flex items-start mb-3">
                <HelpCircle className="h-6 w-6 text-primary-500 mr-3 flex-shrink-0" />
                {faq.question}
              </h4>
              <p className="text-zinc-400 leading-relaxed ml-9">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* FAQ Schema for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })
      }} />
    </section>
  );
}
