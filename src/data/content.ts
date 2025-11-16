export const profile = {
  name: "Ali Heydari",
  profession: "Full-Stack Developer & AI Enthusiast",
  location: "Tehran, Iran",
  bio: "I build AI-powered web apps that scale on the edge. Passionate about open-source, serverless, and making AI accessible.",
  email: "aliheydari1381doc@gmail.com",
  social: {
    github: "https://github.com/ali-hey-0",
  },
};
export const skills = [
  {
    category: "Frontend",
    technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    category: "Backend",
    technologies: ["Node.js", "Python", "FastAPI", "Hono", "Cloudflare Workers"],
  },
  {
    category: "AI/ML",
    technologies: ["Hugging Face", "LangChain", "RAG", "LLM Fine-Tuning", "Vector DBs"],
  },
  {
    category: "DevOps & Cloud",
    technologies: ["Cloudflare", "Docker", "CI/CD", "GitHub Actions", "Vercel"],
  },
];
export const projects = [
  {
    title: "Real-Time Chat Application",
    description: "A full-stack chat application enabling users to communicate in real-time, built with Node.js and Socket.io for instant messaging capabilities.",
    techStack: ["Node.js", "Express", "Socket.io", "JavaScript", "HTML/CSS"],
    githubUrl: "https://github.com/ali-hey-0/Real-time-chat-app",
    liveUrl: "#",
  },
  {
    title: "E-Commerce Platform",
    description: "A complete MERN stack e-commerce website featuring product listings, shopping cart, user authentication, and an admin panel for managing products.",
    techStack: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    githubUrl: "https://github.com/ali-hey-0/E-commerce-platform",
    liveUrl: "#",
  },
  {
    title: "Text Summarizer Chrome Extension",
    description: "A browser extension that uses NLP to summarize long articles and web pages, making it easier to consume content quickly.",
    techStack: ["JavaScript", "Chrome API", "NLP", "HTML/CSS"],
    githubUrl: "https://github.com/ali-hey-0/Text-summarizer-chrome-extension",
    liveUrl: "#",
  },
  {
    title: "Personal Blog & Portfolio",
    description: "This very website! A statically generated blog with dynamic features powered by serverless functions, showcasing my skills and projects.",
    techStack: ["React", "Vite", "Tailwind CSS", "Serverless Functions"],
    githubUrl: "https://github.com/ali-hey-0",
    liveUrl: "#",
  },
];
export const blogPosts = [
  {
    slug: "how-i-built-a-rag-system-with-cloudflare-workers",
    title: "How I Built a RAG System with Cloudflare Workers",
    summary: "A deep dive into creating a scalable, cost-effective Retrieval-Augmented Generation (RAG) system entirely on Cloudflare's serverless platform.",
    date: "2024-07-15",
    content: `
## The Challenge: Scalable AI on a Budget
Building powerful AI applications often comes with a hefty price tag and complex infrastructure. My goal was to create a RAG system that was not only performant but also incredibly cheap to run and scale. This is where the serverless paradigm, and specifically Cloudflare's ecosystem, shines.
### Core Components
1.  **Cloudflare Workers:** For the serverless compute logic.
2.  **Workers AI & Vectorize:** To store and query vector embeddings.
3.  **Hono:** A lightweight web framework for routing.
4.  **LangChain.js:** To orchestrate the RAG pipeline.
\`\`\`typescript
import { Hono } from 'hono';
import { Ai } from '@cloudflare/ai';
import { handle } from 'hono/vercel';
const app = new Hono().basePath('/api');
app.get('/chat', async (c) => {
  // ... RAG logic here
  return c.json({ message: 'Response from AI' });
});
export const GET = handle(app);
\`\`\`
## The Result
The final application is a testament to the power of edge computing. It's fast, globally available, and the operational cost is a fraction of traditional GPU-based hosting. This project solidified my belief in serverless as the future for many AI applications.
    `,
  },
  {
    slug: "fine-tuning-llms-on-hugging-face-in-2025",
    title: "Fine-Tuning LLMs on Hugging Face in 2025",
    summary: "A practical guide to fine-tuning modern Large Language Models using the latest tools and techniques from the Hugging Face ecosystem.",
    date: "2024-06-28",
    content: `
## Why Fine-Tune?
While pre-trained models are incredibly powerful, fine-tuning allows you to specialize them for your specific domain or task, leading to significantly better performance and more accurate outputs.
### Key Steps
1.  **Dataset Preparation:** Curating a high-quality dataset is 80% of the work.
2.  **Choosing a Base Model:** Selecting the right model size and architecture is crucial.
3.  **Using the \`transformers\` library:** The \`Trainer\` API simplifies the training loop.
4.  **Evaluation:** Measuring performance with metrics like BLEU, ROUGE, or perplexity.
\`\`\`python
from transformers import Trainer, TrainingArguments
training_args = TrainingArguments(
    output_dir='./results',
    num_train_epochs=3,
    per_device_train_batch_size=4,
)
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=tokenized_datasets["train"],
)
trainer.train()
\`\`\`
## Conclusion
Fine-tuning is more accessible than ever. With tools from Hugging Face, any developer can start creating specialized models to solve unique problems.
    `,
  },
  {
    slug: "from-zero-to-edge-ai-my-serverless-journey",
    title: "From Zero to Edge AI: My Serverless Journey",
    summary: "Reflections on my journey from traditional backend development to building and deploying AI applications on the serverless edge.",
    date: "2024-05-10",
    content: `
## A Paradigm Shift
Moving from monolithic backends to serverless functions was a huge mental shift. The idea of stateless, ephemeral compute that scales automatically was both exciting and daunting.
### What I Learned
*   **Think in Events:** Serverless architectures are often event-driven.
*   **Embrace Constraints:** Cold starts and execution limits force you to write efficient code.
*   **The Edge is Powerful:** Moving compute closer to the user is a game-changer for latency.
My journey has been one of continuous learning, and I'm more excited than ever about the potential of combining AI with serverless technology to build the next generation of applications.
    `,
  },
];