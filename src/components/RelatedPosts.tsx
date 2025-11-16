import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '@/data/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
interface RelatedPostsProps {
  currentPostSlug: string;
  tags: string[];
}
export function RelatedPosts({ currentPostSlug, tags }: RelatedPostsProps) {
  const { t } = useTranslation();
  const related = blogPosts
    .filter(
      (post) =>
        post.slug !== currentPostSlug &&
        post.tags.some((tag) => tags.includes(tag))
    )
    .slice(0, 3);
  if (related.length === 0) {
    return null;
  }
  return (
    <section className="mt-16 space-y-8">
      <h2 className="text-3xl font-display font-bold flex items-center gap-3">
        <BookOpen className="h-7 w-7 text-brand-accent-secondary" />
        {t('relatedPosts.title')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {related.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.03 }}
          >
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl font-display leading-tight">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{formatDate(post.date)}</p>
              </CardContent>
              <CardContent>
                <Button asChild variant="ghost" className="group p-0 h-auto">
                  <Link to={`/blog/${post.slug}`}>
                    {t('blogList.readMore')} <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}