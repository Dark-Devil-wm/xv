import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';

export const blogPosts = [
  {
    id: 'best-workout-plan-beginners-lahore',
    title: 'Best Workout Plan for Beginners in Lahore',
    excerpt: 'Starting your fitness journey? Here is the ultimate gym workout plan for beginners in Lahore to build momentum and see results fast.',
    date: 'May 15, 2024',
    category: 'Workouts',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'how-to-lose-belly-fat-fast-naturally',
    title: 'How to Lose Belly Fat Fast Naturally',
    excerpt: 'Discover the most effective, science-backed methods to lose belly fat quickly and naturally without extreme diets.',
    date: 'May 10, 2024',
    category: 'Weight Loss',
    image: 'https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gym-diet-plan-muscle-gain',
    title: 'Gym Diet Plan for Muscle Gain',
    excerpt: 'What you eat is just as important as how you lift. Follow this comprehensive diet plan structured specifically for maximum muscle hypertrophy.',
    date: 'May 05, 2024',
    category: 'Nutrition',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'home-vs-gym-workout-which-is-better',
    title: 'Home vs Gym Workout: Which is Better?',
    excerpt: 'Debating whether to join a gym in Lahore or workout at home? We break down the pros and cons to help you decide.',
    date: 'May 01, 2024',
    category: 'Fitness Tips',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800'
  }
];

export function Blog() {
  return (
    <>
      <SEO 
        title="Fitness Blog | Training & Nutrition Guides by POWER ZONE GYM"
        description="Read the latest articles on fitness, weight loss, muscle gain strategy, and diet plans from the expert trainers at POWER ZONE GYM Lahore."
        keywords="fitness blog Lahore, gym workouts, weight loss tips, bodybuilding diet"
      />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl md:text-6xl font-black font-heading uppercase tracking-wider mb-6">Fitness Blog</h1>
            <p className="text-lg text-zinc-400">Expert advice, workout routines, and nutrition guides to help you achieve your goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-zinc-900 border border-white/5 rounded-sm overflow-hidden group">
                <Link to={`/blog/${post.id}`}>
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    <div className="absolute top-4 left-4 bg-brand-red text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-zinc-500 text-sm mb-3">{post.date}</p>
                    <h2 className="text-2xl font-bold font-heading uppercase mb-3 group-hover:text-brand-red transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="text-brand-red text-sm font-semibold uppercase tracking-wider">Read Article &rarr;</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
