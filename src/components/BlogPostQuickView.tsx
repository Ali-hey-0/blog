import { blogPosts, getProfile } from '@/data/content';
import { useTranslation } from 'react-i18next';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDate, calculateReadingTime } from '@/lib/utils';
import { Link } from 'react-router-dom';
interface BlogPostQuickViewProps {
  post: typeof blogPosts[0];
}
export function BlogPostQuickView({ post }: BlogPostQuickViewProps) {
  const { t } = useTranslation();
  const profile = getProfile(t);
  const readingTime = calculateReadingTime(post.content);
  return (
    <ScrollArea className="h-[80vh] pr-6">
      <div className="max-w-4xl mx-auto py-8">
        <Link to={`/blog?category=${encodeURIComponent(post.category)}`}>
          <Badge className="mb-4">{post.category}</Badge>
        </Link>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={`https://github.com/${profile.social.github.split('/').pop()}.png`} alt={`${profile.name}'s GitHub avatar`} />
              <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{profile.name}</span>
          </div>
          <span>•</span>
          <span>{formatDate(post.date)}</span>
          <span>•</span>
          <span>{readingTime} min read</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link to={`/blog?tag=${encodeURIComponent(tag)}`} key={tag}>
              <Badge variant="secondary" className="hover:bg-primary/10 transition-colors">{tag}</Badge>
            </Link>
          ))}
        </div>
        <article className="prose dark:prose-invert prose-lg max-w-none mt-8 prose-headings:font-display prose-a:text-brand-accent hover:prose-a:text-brand-accent-hover prose-code:before:content-none prose-code:after:content-none prose-p:leading-relaxed">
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
            .prose ul, .prose ol {
              padding-left: 1.75rem;
            }
            .prose li {
              margin-top: 0.5em;
              margin-bottom: 0.5em;
            }
            .prose li > p {
              margin-top: 0.25em;
              margin-bottom: 0.25em;
            }
          `}</style>
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/<h2>/g, '<h2 class="font-display">').replace(/<h3>/g, '<h3 class="font-display">') }} />
        </article>
      </div>
    </ScrollArea>
  );
}