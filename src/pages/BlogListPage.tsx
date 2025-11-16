import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogPosts, getProfile } from '@/data/content';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Eye } from 'lucide-react';
import { formatDate, calculateReadingTime } from '@/lib/utils';
import { cn } from '@/lib/utils';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/pagination';
import { Seo } from '@/components/Seo';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { BlogPostQuickView } from '@/components/BlogPostQuickView';
import { useTranslation } from 'react-i18next';
const POSTS_PER_PAGE = 6;
export function BlogListPage() {
  const { t } = useTranslation();
  const profile = getProfile(t);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);
  const [quickViewPost, setQuickViewPost] = useState<(typeof blogPosts[0]) | null>(null);
  const activeTag = searchParams.get('tag');
  const activeCategory = searchParams.get('category');
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogPosts.forEach(post => post.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags).sort();
  }, []);
  const allCategories = useMemo(() => {
    const categories = new Set<string>();
    blogPosts.forEach(post => categories.add(post.category));
    return Array.from(categories).sort();
  }, []);
  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = activeTag ? post.tags.includes(activeTag) : true;
      const matchesCategory = activeCategory ? post.category === activeCategory : true;
      return matchesSearch && matchesTag && matchesCategory;
    });
  }, [searchQuery, activeTag, activeCategory]);
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeTag, activeCategory]);
  useEffect(() => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (currentPage > 1) {
      newSearchParams.set('page', String(currentPage));
    } else {
      newSearchParams.delete('page');
    }
    setSearchParams(newSearchParams, { replace: true });
  }, [currentPage, setSearchParams, searchParams]);
  const handleFilterClick = (param: 'tag' | 'category', value: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    const currentVal = newSearchParams.get(param);
    if (currentVal === value) {
      newSearchParams.delete(param);
    } else {
      newSearchParams.set(param, value);
    }
    newSearchParams.delete('page');
    setSearchParams(newSearchParams);
  };
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    const newSearchParams = new URLSearchParams(searchParams);
    if (e.target.value) {
      newSearchParams.set('q', e.target.value);
    } else {
      newSearchParams.delete('q');
    }
    newSearchParams.delete('page');
    setSearchParams(newSearchParams, { replace: true });
  };
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    }
  };
  const renderPaginationItems = () => {
    const items = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(i); }} isActive={currentPage === i}>
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }
    } else {
      items.push(
        <PaginationItem key={1}>
          <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(1); }} isActive={currentPage === 1}>
            1
          </PaginationLink>
        </PaginationItem>
      );
      if (currentPage > 3) {
        items.push(<PaginationItem key="start-ellipsis"><PaginationEllipsis /></PaginationItem>);
      }
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      if (currentPage <= 2) {
        startPage = 2;
        endPage = 4;
      }
      if (currentPage >= totalPages - 1) {
        startPage = totalPages - 3;
        endPage = totalPages - 1;
      }
      for (let i = startPage; i <= endPage; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(i); }} isActive={currentPage === i}>
              {i}
            </PaginationLink>
          </PaginationItem>
        );
      }
      if (currentPage < totalPages - 2) {
        items.push(<PaginationItem key="end-ellipsis"><PaginationEllipsis /></PaginationItem>);
      }
      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink href="#" onClick={(e) => { e.preventDefault(); handlePageChange(totalPages); }} isActive={currentPage === totalPages}>
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }
    return items;
  };
  const blogPageSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": t('blogList.title'),
    "description": t('blogList.description'),
    "url": "https://artisan-ai-blog.pages.dev/blog"
  };
  return (
    <>
      <Seo
        title={`${t('nav.blog')} | ${profile.name}`}
        description={t('blogList.description')}
        schema={blogPageSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 md:py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground">
              {t('blogList.title')}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('blogList.description')}
            </p>
          </motion.div>
          <div className="mt-12 max-w-4xl mx-auto space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t('blogList.searchPlaceholder')}
                className="w-full pl-10"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {allCategories.map(category => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleFilterClick('category', category)}
                  className={cn(
                    "transition-all",
                    activeCategory === category && "bg-brand-accent hover:bg-brand-accent-hover text-white"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {allTags.map(tag => (
                <Badge
                  key={tag}
                  variant={activeTag === tag ? 'default' : 'secondary'}
                  onClick={() => handleFilterClick('tag', tag)}
                  className="cursor-pointer transition-all hover:scale-105"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
            {paginatedPosts.map((post, index) => {
              const readingTime = calculateReadingTime(post.content);
              const isRecent = new Date(post.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Last 30 days
              return (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02, boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' }}
                >
                  <Card className="h-full flex flex-col overflow-hidden">
                    <Link to={`/blog/${post.slug}`} className="block relative group">
                      <AspectRatio ratio={16 / 9}>
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                      {isRecent && (
                        <Badge className="absolute top-2 right-2 bg-brand-accent-secondary text-white">{t('blogList.recent')}</Badge>
                      )}
                    </Link>
                    <CardHeader>
                      <CardDescription>{post.category} • {formatDate(post.date)} • {t('blogPost.readingTime', { minutes: readingTime })}</CardDescription>
                      <CardTitle className="text-xl font-display leading-tight">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm line-clamp-3">{post.summary}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                      <Button asChild variant="ghost" className="group">
                        <Link to={`/blog/${post.slug}`}>
                          {t('blogList.readMore')} <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setQuickViewPost(post)}>
                        <Eye className="mr-2 h-4 w-4" /> {t('blogList.quickView')}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          {filteredPosts.length === 0 && (
            <div className="text-center mt-16">
              <p className="text-xl font-semibold text-foreground">{t('blogList.noPostsFound')}</p>
              <p className="text-muted-foreground mt-2">{t('blogList.noPostsDescription')}</p>
            </div>
          )}
          {totalPages > 1 && (
            <div className="mt-16">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }} className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''} />
                  </PaginationItem>
                  {renderPaginationItems()}
                  <PaginationItem>
                    <PaginationNext href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }} className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''} />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </div>
      <Dialog open={!!quickViewPost} onOpenChange={(isOpen) => !isOpen && setQuickViewPost(null)}>
        <DialogContent className="max-w-4xl w-full">
          {quickViewPost && (
            <>
              <DialogHeader>
                <DialogTitle className="sr-only">{quickViewPost.title}</DialogTitle>
              </DialogHeader>
              <BlogPostQuickView post={quickViewPost} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}