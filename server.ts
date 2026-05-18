import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());

// Determine the path to the blogs JSON file
const blogsFilePath = path.join(process.cwd(), 'blogs.json');

// Initialize blogs.json if it doesn't exist
if (!fs.existsSync(blogsFilePath)) {
  const initialBlogs = [
    {
      id: 'best-workout-plan-beginners-lahore',
      title: 'Best Workout Plan for Beginners in Lahore',
      excerpt: 'Starting your fitness journey? Here is the ultimate gym workout plan for beginners in Lahore to build momentum and see results fast.',
      metaDescription: 'Learn the best beginner workout plan in Lahore for fat loss and muscle gain. Join POWER ZONE GYM for expert coaching.',
      keywords: 'beginner workout plan for fat loss, gym in Shahodi Garhi, fitness center near me, best workout routine for beginners in Punjab',
      date: 'May 15, 2024',
      category: 'Workouts',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
      content: `
        <p class="lead">Starting a fitness journey in Lahore can feel overwhelming, but the right workout plan makes all the difference. Whether your goal is weight loss or muscle gain, having a structured approach is essential.</p>
        
        <h2>Why You Need a Structured Plan</h2>
        <p>Walking into a gym without a plan often leads to wasted time and zero results. A structured workout plan ensures you target all major muscle groups and give your body enough time to recover.</p>
        
        <h2>3-Day Full Body Routine for Beginners</h2>
        <p>If you're joining a <strong>gym in Lahore</strong> for the first time, we recommend starting with a 3-day full-body split:</p>
        <ul>
          <li><strong>Day 1:</strong> Squats, Bench Press, Lat Pulldowns</li>
          <li><strong>Day 2:</strong> Rest or light cardio</li>
          <li><strong>Day 3:</strong> Deadlifts, Overhead Press, Seated Rows</li>
          <li><strong>Day 4:</strong> Rest</li>
          <li><strong>Day 5:</strong> Lunges, Incline Dumbbell Press, Pull-ups (or assisted)</li>
        </ul>
        
        <h2>Nutrition is Key</h2>
        <p>A workout plan is only as good as the diet fueling it. At <a href="/pricing">POWER ZONE GYM</a>, our plans include a free diet consultation to make sure you're eating right.</p>

        <h2>Ready to Start?</h2>
        <p>Don't wait for Monday. Visit our <a href="/location">location in Marghzar</a> and kickstart your fitness journey today!</p>
      `,
      faqs: [
        { question: "How many days a week should a beginner workout?", answer: "Beginners should aim for 3 to 4 days of structured training per week, allowing for adequate recovery in between sessions." },
        { question: "Is cardio necessary for beginners?", answer: "Yes, 15-20 minutes of light cardio is recommended for cardiovascular health and warming up before lifting weights." }
      ]
    },
    {
      id: 'how-to-lose-belly-fat-fast-naturally',
      title: 'How to Lose Belly Fat Fast in Lahore',
      excerpt: 'Discover the most effective, science-backed methods to lose belly fat quickly and naturally without extreme diets.',
      metaDescription: 'Want to lose belly fat fast? Follow our proven diet and workout strategies at POWER ZONE GYM in Lahore to shred fat efficiently.',
      keywords: 'lose belly fat Lahore, weight loss training Lahore, fat loss programs, flat stomach tips',
      date: 'May 10, 2024',
      category: 'Weight Loss',
      image: 'https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&q=80&w=800',
      content: `
        <p class="lead">Losing belly fat is one of the most common fitness goals for our members in Lahore. Fortunately, getting a flat stomach is entirely possible with the right approach to diet and training.</p>
        
        <h2>You Cannot Spot-Reduce Fat</h2>
        <p>The biggest myth in fitness is that doing 100 crunches a day will melt belly fat. Fat loss happens across your entire body through a caloric deficit.</p>
        
        <h2>The Fat Loss Formula</h2>
        <ol>
          <li><strong>Caloric Deficit:</strong> Consume fewer calories than you burn. Keep your protein intake high to preserve muscle.</li>
          <li><strong>Strength Training:</strong> Lifting weights builds lean muscle, which increases your resting metabolic rate. Check out our <a href="/services">fat loss programs</a>.</li>
          <li><strong>HIIT Cardio:</strong> High-Intensity Interval Training is incredibly effective at burning calories in a short amount of time.</li>
        </ol>
        
        <h2>Local Dietary Adjustments</h2>
        <p>In Lahore, our diets can be oil-heavy. Simple swaps, like opting for grilled chicken instead of fried, or reducing refined sugars in your chai, can make a massive difference.</p>
        
        <p>Need a customized plan? <a href="/contact">Contact our elite trainers</a> today to map out your fat loss journey.</p>
      `,
      faqs: [
        { question: "Can I lose belly fat in a week?", answer: "Healthy weight loss is 1-2 pounds per week. Drastic changes in a week are usually water weight, not true fat loss." },
        { question: "What is the best exercise for belly fat?", answer: "There is no single best exercise for belly fat. A combination of full-body strength training and a caloric deficit is the only way to lose fat." }
      ]
    },
    {
      id: 'gym-diet-plan-muscle-gain-lahore',
      title: 'Complete Gym Diet Plan for Muscle Gain',
      excerpt: 'What you eat is just as important as how you lift. Follow this comprehensive diet plan structured for maximum muscle hypertrophy.',
      metaDescription: 'Get the best muscle gain diet plan tailored for bodybuilders to build lean mass. Expert nutrition advice from elite personal trainers in Lahore.',
      keywords: 'muscle gain diet plan, bodybuilding food Lahore, how to gain muscle, protein diet plan',
      date: 'May 05, 2024',
      category: 'Nutrition',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
      content: `
        <p class="lead">If you're lifting heavy at the gym but not seeing growth, your diet is likely the culprit. To build muscle, you need to be in a caloric surplus with adequate protein.</p>
        
        <h2>The Macro Breakdown</h2>
        <p>For muscle gain, your daily calories should ideally be split into:</p>
        <ul>
          <li><strong>Protein:</strong> 1.6g to 2.2g per kg of bodyweight. Essential for muscle repair.</li>
          <li><strong>Carbs:</strong> Provide the energy required for intense strength training.</li>
          <li><strong>Fats:</strong> Vital for hormone production, including testosterone.</li>
        </ul>
        
        <h2>Sample Muscle Building Day</h2>
        <ul>
          <li><strong>Breakfast:</strong> 4 egg whites, 2 whole eggs, oatmeal with peanut butter.</li>
          <li><strong>Lunch:</strong> Grilled chicken breast, basmati rice, mixed vegetables.</li>
          <li><strong>Pre-Workout:</strong> Banana and black coffee.</li>
          <li><strong>Post-Workout:</strong> Whey protein shake, dates.</li>
          <li><strong>Dinner:</strong> Lean beef or fish, sweet potatoes.</li>
        </ul>
        
        <p>Every body is different. At <a href="/">POWER ZONE GYM</a>, our <a href="/about">certified personal trainers</a> create personalized nutritional strategies based on your specific metabolism and goals.</p>
      `
    },
    {
      id: 'home-vs-gym-workout-lahore',
      title: 'Home vs Gym Workout: Which is Better in Lahore?',
      excerpt: 'Debating whether to join a gym in Lahore or workout at home? We break down the pros and cons to help you decide.',
      metaDescription: 'Find out if working out at home or joining a gym in Lahore is better for you. Compare equipment, motivation, and costs.',
      keywords: 'home vs gym, gym in Lahore, affordable fitness gym Lahore, gym membership prices',
      date: 'May 01, 2024',
      category: 'Fitness Tips',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800',
      content: `
        <p class="lead">With the rise of home workouts, many people in Lahore wonder if paying for a gym membership is still worth it. The answer depends heavily on your goals and motivation levels.</p>
  
        <h2>The Case for Home Workouts</h2>
        <p>Home workouts are convenient and free. If your goal is just to get your heart rate up for 20 minutes a day, bodyweight exercises at home might suffice.</p>
  
        <h2>The Power of the Gym Environment</h2>
        <p>However, there are three main reasons why a gym membership at a place like <a href="/">POWER ZONE GYM</a> yields superior results:</p>
        <ol>
          <li><strong>Progressive Overload:</strong> You simply cannot replicate a gym's range of dumbbells, barbells, and machines at home. Progressive overload (lifting heavier over time) is required to build muscle.</li>
          <li><strong>The Atmosphere:</strong> Stepping into a gym surrounded by people working hard instantly shifts your mindset.</li>
          <li><strong>Expert Guidance:</strong> Getting form corrections from our <a href="/about">elite trainers</a> prevents injuries that commonly occur at home.</li>
        </ol>
  
        <p>Check out our <a href="/pricing">affordable gym memberships</a> and see the difference a premium environment makes.</p>
      `
    }
  ];
  fs.writeFileSync(blogsFilePath, JSON.stringify(initialBlogs, null, 2));
}

function getBlogs() {
  const data = fs.readFileSync(blogsFilePath, 'utf8');
  return JSON.parse(data);
}

function saveBlogs(blogs: any[]) {
  fs.writeFileSync(blogsFilePath, JSON.stringify(blogs, null, 2));
}

// API Routes
app.get('/api/blogs', (req, res) => {
  res.json(getBlogs());
});

app.get('/api/blogs/:id', (req, res) => {
  const blogs = getBlogs();
  const blog = blogs.find((b: any) => b.id === req.params.id);
  if (blog) {
    res.json(blog);
  } else {
    res.status(404).json({ error: 'Blog not found' });
  }
});

app.delete('/api/blogs/:id', (req, res) => {
  let blogs = getBlogs();
  blogs = blogs.filter((b: any) => b.id !== req.params.id);
  saveBlogs(blogs);
  res.json({ success: true });
});

app.post('/api/blogs/generate', async (req, res) => {
  try {
    const { keyword, category } = req.body;
    if (!keyword) {
      return res.status(400).json({ error: 'Keyword is required' });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // We explicitly supply system instructions to return JSON containing title, description, content, tags, schema
    const prompt = `
You are an expert SEO blog writer for a fitness website (POWER ZONE GYM in Lahore).
Write a high-ranking SEO article targeting the keyword: "${keyword}".

Requirements:
- 1500 words
- Beginner-friendly
- Include H2, H3 structure (avoid H1 inside content, use H2 for main sections)
- Add keyword naturally throughout article
- Include:
  - workout tips
  - nutrition advice
  - FAQ section
  - internal links to /pricing, /location, /contact
- Optimize for Google featured snippets
- Add a strong call-to-action for joining the gym
- Tone: professional fitness coach
- Goal: rank on Google and bring gym leads

Output format MUST be EXACTLY this JSON structure:
{
  "title": "String - SEO optimized title",
  "id": "String - URL friendly slug (e.g. best-workout-plan)",
  "excerpt": "String - 2 sentence catchy excerpt",
  "metaDescription": "String - 160 characters max SEO description",
  "keywords": "String - comma separated SEO keywords",
  "content": "String - Full HTML article with <p>, <h2>, <h3>, <ul>, etc.",
  "faqs": [
    { "question": "Question 1", "answer": "Answer 1" }
  ]
}`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        }
    });

    const resultText = response.text || "{}";
    const generatedData = JSON.parse(resultText);

    // Add standard fields
    generatedData.date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    generatedData.category = category || 'Fitness Tips';
    // Use a placeholder image based on category
    generatedData.image = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800';

    const blogs = getBlogs();
    blogs.unshift(generatedData); // Add to beginning
    saveBlogs(blogs);

    res.json(generatedData);
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ error: 'Failed to generate blog', details: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
