import { useParams, Link } from 'react-router-dom';
import { blogPosts, getProfile } from '@/data/content';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Send, Loader2, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDate, calculateReadingTime } from '@/lib/utils';
import { Seo } from '@/components/Seo';
import { useEffect, useState, useCallback } from 'react';
import type { Comment } from "../../shared/types";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { SocialShare } from '@/components/SocialShare';
import { RelatedPosts } from '@/components/RelatedPosts';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { useTranslation } from 'react-i18next';
const commentSchema = z.object({
  author: z.string().min(2, { message: "Name must be at least 2 characters." }),
  content: z.string().min(5, { message: "Comment must be at least 5 characters." })
});
const CommentSkeleton = () => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-4 w-24" />
      </div>
      <Skeleton className="h-4 w-20" />
    </CardHeader>
    <CardContent className="space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </CardContent>
  </Card>
);
export function BlogPostPage() {
  const { t } = useTranslation();
  const profile = getProfile(t);
  const { slug } = useParams<{slug: string;}>();
  const post = blogPosts.find((p) => p.slug === slug);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof commentSchema>>({
    resolver: zodResolver(commentSchema),
    defaultValues: { author: "", content: "" }
  });
  const fetchComments = useCallback(async () => {
    if (!slug) return;
    setIsLoadingComments(true);
    try {
      const response = await fetch(`/api/comments/${slug}`);
      const result = await response.json();
      if (result.success) {
        setComments(result.data.sort((a: Comment, b: Comment) => b.timestamp - a.timestamp));
      } else {
        toast.error("Failed to load comments.");
      }
    } catch (error) {
      toast.error("An error occurred while fetching comments.");
    } finally {
      setIsLoadingComments(false);
    }
  }, [slug]);
  useEffect(() => {
    fetchComments();
  }, [fetchComments]);
  const onCommentSubmit = useCallback(async (values: z.infer<typeof commentSchema>) => {
    if (!slug) return;
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/comments/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Something went wrong.');
      }
      toast.success("Comment posted!");
      form.reset();
      fetchComments();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
      toast.error("Failed to post comment", { description: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  }, [slug, form, fetchComments]);
  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl font-display font-bold">{t('blogPost.postNotFound')}</h1>
        <p className="mt-4 text-muted-foreground">
          {t('blogPost.postNotFoundDescription')}
        </p>
        <Button asChild variant="link" className="mt-6">
          <Link to="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('blogPost.backToBlog')}
          </Link>
        </Button>
      </div>);
  }
  const readingTime = calculateReadingTime(post.content);
  const blogPostSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.summary,
    "datePublished": new Date(post.date).toISOString(),
    "image": post.imageUrl,
    "author": {
      "@type": "Person",
      "name": profile.name,
      "url": "https://artisan-ai-blog.pages.dev/about"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Artisan AI Blog",
      "logo": {
        "@type": "ImageObject",
        "url": "https://artisan-ai-blog.pages.dev/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://artisan-ai-blog.pages.dev/blog/${post.slug}`
    }
  };
  return (
    <>
      <ReadingProgressBar />
      <Seo
        title={`${post.title} | ${profile.name}`}
        description={post.summary}
        schema={blogPostSchema}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 md:py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('blogPost.backToAllPosts')}
              </Link>
            </Button>
            <div className="mb-8 overflow-hidden rounded-lg">
              <AspectRatio ratio={16 / 9}>
                <img src={post.imageUrl} alt={post.title} className="object-cover w-full h-full" />
              </AspectRatio>
            </div>
            <Link to={`/blog?category=${encodeURIComponent(post.category)}`}>
              <Badge className="mb-4">{post.category}</Badge>
            </Link>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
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
              <span>{t('blogPost.readingTime', { minutes: readingTime })}</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) =>
                <Link to={`/blog?tag=${encodeURIComponent(tag)}`} key={tag}>
                    <Badge variant="secondary" className="hover:bg-primary/10 transition-colors">{tag}</Badge>
                  </Link>
                )}
              </div>
              <SocialShare title={post.title} url={window.location.href} />
            </div>
          </motion.div>
          <article className="prose dark:prose-invert prose-xl max-w-none mt-12 prose-headings:font-display prose-headings:scroll-mt-24 prose-a:text-brand-accent hover:prose-a:text-brand-accent-hover prose-code:before:content-none prose-code:after:content-none prose-p:leading-relaxed">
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
          <Separator className="my-16" />
          <RelatedPosts currentPostSlug={post.slug} tags={post.tags} />
          <Separator className="my-16" />
          <section id="comments" className="space-y-8">
            <h2 className="text-3xl font-display font-bold flex items-center gap-3">
              <MessageSquare className="h-7 w-7 text-brand-accent-secondary" />
              {t('blogPost.commentsTitle', { count: !isLoadingComments ? comments.length : 0 })}
            </h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-display">{t('blogPost.leaveCommentTitle')}</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onCommentSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="author"
                      render={({ field }) =>
                      <FormItem>
                          <FormLabel>{t('blogPost.form.nameLabel')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('blogPost.form.namePlaceholder')} {...field} disabled={isSubmitting} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      } />
                    <FormField
                      control={form.control}
                      name="content"
                      render={({ field }) =>
                      <FormItem>
                          <FormLabel>{t('blogPost.form.commentLabel')}</FormLabel>
                          <FormControl>
                            <Textarea placeholder={t('blogPost.form.commentPlaceholder')} {...field} disabled={isSubmitting} rows={4} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      } />
                    <Button type="submit" className="group bg-brand-accent hover:bg-brand-accent-hover text-white" disabled={isSubmitting}>
                      {isSubmitting ?
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('blogPost.form.submittingButton')}</> :
                      <>{t('blogPost.form.submitButton')} <Send className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></>
                      }
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
            <div className="space-y-6">
              {isLoadingComments ? (
                <>
                  <CommentSkeleton />
                  <CommentSkeleton />
                  <CommentSkeleton />
                </>
              ) : comments.length > 0 ? (
                comments.map((comment) =>
                  <motion.div key={comment.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{comment.author.charAt(0).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <p className="font-semibold">{comment.author}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{formatDate(new Date(comment.timestamp).toISOString())}</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-foreground/90 whitespace-pre-wrap">{comment.content}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              ) : (
                <div className="text-center text-muted-foreground py-8">{t('blogPost.form.firstComment')}</div>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}