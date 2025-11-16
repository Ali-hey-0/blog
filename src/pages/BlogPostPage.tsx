import { useParams, Link } from 'react-router-dom';
import { blogPosts, profile } from '@/data/content';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';interface Button {id?: string | number;

  [key: string]: unknown;
}interface ButtonProps {children?: React.ReactNode;className?: string;style?: React.CSSProperties;[key: string]: unknown;}interface Button {id?: string | number;[key: string]: unknown;}interface ButtonProps {children?: React.ReactNode;className?: string;style?: React.CSSProperties;[key: string]: unknown;}export function BlogPostPage() {const { slug } = useParams();const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl font-display font-bold">Post not found</h1>
        <p className="mt-4 text-muted-foreground">
          Sorry, we couldn't find the post you're looking for.
        </p>
        <Button asChild variant="link" className="mt-6">
          <Link to="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>
      </div>);

  }
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-16 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>

          <Button asChild variant="ghost" className="mb-8">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to all posts
            </Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`https://github.com/${profile.social.github.split('/').pop()}.png`} alt={profile.name} />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{profile.name}</span>
            </div>
            <span>•</span>
            <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </motion.div>
        <article className="prose dark:prose-invert prose-lg max-w-none mt-12 prose-headings:font-display prose-a:text-brand-accent hover:prose-a:text-brand-accent-hover prose-code:before:content-none prose-code:after:content-none">
          <style>{`
            .prose pre {
              background-color: #1E1E1E;
              color: #D4D4D4;
              padding: 1.5rem;
              border-radius: 0.5rem;
              overflow-x: auto;
            }
            .prose code {
              font-family: 'JetBrains Mono', monospace;
              background-color: hsl(var(--muted));
              padding: 0.2em 0.4em;
              margin: 0;
              font-size: 85%;
              border-radius: 0.3rem;
            }
            .prose pre code {
              background-color: transparent;
              padding: 0;
              margin: 0;
              font-size: inherit;
              color: inherit;
            }
          `}</style>
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/<h2>/g, '<h2 class="font-display">').replace(/<h3>/g, '<h3 class="font-display">') }} />
        </article>
      </div>
    </div>);

}