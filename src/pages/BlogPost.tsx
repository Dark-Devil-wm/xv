import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { blogPosts } from './Blog';
import { ChevronLeft } from 'lucide-react';

export function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="py-32 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold font-heading uppercase mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-brand-red uppercase tracking-wider font-semibold">Return to Blog</Link>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${post.title} | POWER ZONE GYM Blog`}
        description={post.excerpt}
      />
      
      <article className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center text-zinc-400 hover:text-white transition-colors mb-8 font-medium text-sm uppercase tracking-wider">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to all posts
          </Link>
          
          <div className="mb-10 text-center">
            <div className="inline-block bg-brand-red/20 text-brand-red px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {post.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-wider mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-zinc-500 uppercase tracking-widest text-sm">{post.date}</p>
          </div>

          <div className="aspect-[21/9] w-full overflow-hidden rounded-sm mb-12">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Dummy Content For Demonstration */}
          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:uppercase prose-a:text-brand-red hover:prose-a:text-brand-red/80 space-y-6 text-zinc-300">
            <p className="lead text-xl text-white font-medium">
              {post.excerpt}
            </p>
            
            <h2>Introduction</h2>
            <p>
              When starting your fitness journey, the amount of information out there can be overwhelming. As the best gym in Lahore, POWER ZONE GYM receives countless questions daily from beginners unsure of where to start. This guide breaks down the essential components of a successful routine.
            </p>

            <h2>Why Consistency Beats Intensity</h2>
            <p>
              Many beginners make the mistake of going too hard during their first week, experiencing severe muscle soreness (DOMS), and quitting. The key to long-term success in fat loss and muscle gain is consistency. Aim for 3-4 days a week of manageable workouts rather than 6 days of exhausting sessions.
            </p>

            <h2>Basic Structure of a Workout</h2>
            <ul>
              <li><strong>Warm-up (5-10 mins):</strong> Essential for injury prevention. Use a treadmill or stationary bike.</li>
              <li><strong>Compound Movements (20-30 mins):</strong> Exercises like squats, deadlifts, and bench presses that work multiple muscle groups.</li>
              <li><strong>Isolation Movements (15-20 mins):</strong> Targeted exercises for specific muscles (bicep curls, leg extensions).</li>
              <li><strong>Cool-down (5 mins):</strong> Stretching to aid recovery.</li>
            </ul>

            <div className="bg-zinc-900 border border-white/10 p-6 rounded-sm my-8">
              <h3 className="mt-0 text-brand-red font-bold font-heading uppercase text-xl mb-2">Ready to start your journey?</h3>
              <p className="mb-4 text-sm">Join POWER ZONE GYM today and get a personalized workout plan from our certified trainers.</p>
              <Link to="/contact" className="inline-block bg-white text-black px-6 py-2 rounded-sm font-bold uppercase tracking-wider text-sm hover:bg-zinc-200 transition-colors no-underline">
                Book Free Trial
              </Link>
            </div>

            <h2>Frequently Asked Questions</h2>
            <h3>How long should my workout last?</h3>
            <p>For most beginners, 45 to 60 minutes of focused effort is more than enough. Quality over quantity always wins.</p>

            <h3>What if I don't know how to use the machines?</h3>
            <p>Our trainers are always on the gym floor ready to assist you. Never hesitate to ask for form checks – it prevents injuries and maximizes results.</p>
          </div>
        </div>
      </article>
    </>
  );
}
