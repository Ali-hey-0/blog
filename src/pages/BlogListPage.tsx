import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogPosts, profile } from '@/data/content';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Eye } from 'lucide-react';
import { formatDate, calculateReadingTime } from '@/lib/utils';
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
import { BlogFilters, BlogFiltersState } from '@/components/BlogFilters';
const POSTS_PER_PAGE = 6;
const getFiltersFromParams = (params: URLSearchParams): BlogFiltersState => {
  return {
    sort: (params.get('sort') as BlogFiltersState['sort']) || 'newest',
    categories: params.getAll('category'),
    tags: params.getAll('tag'),
  };
};
export function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState<BlogFiltersState>(getFiltersFromParams(searchParams));
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);
  const [quickViewPost, setQuickViewPost] = useState<(typeof blogPosts[0]) | null>(null);
  const allCategories = useMemo(() => Array.from(new Set(blogPosts.map(p => p.category))).sort(), []);
  const allTags = useMemo(() => Array.from(new Set(blogPosts.flatMap(p => p.tags))).sort(), []);
  const filteredPosts = useMemo(() => {
    let posts = blogPosts.filter(post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filters.categories.length > 0) {
      posts = posts.filter(post => filters.categories.includes(post.category));
    }
    if (filters.tags.length > 0) {
      posts = posts.filter(post => post.tags.some(tag => filters.tags.includes(tag)));
    }
    switch (filters.sort) {
      case 'oldest':
        posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case 'az':
        posts.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'za':
        posts.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'newest':
      default:
        posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
    }
    return posts;
  }, [searchQuery, filters]);
  const handleFilterChange = useCallback((newFilters: BlogFiltersState) => {
    setFilters(newFilters);
    setCurrentPage(1);
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete('category');
    newSearchParams.delete('tag');
    newSearchParams.delete('page');
    newFilters.categories.forEach(c => newSearchParams.append('category', c));
    newFilters.tags.forEach(t => newSearchParams.append('tag', t));
    if (newFilters.sort !== 'newest') {
      newSearchParams.set('sort', newFilters.sort);
    } else {
      newSearchParams.delete('sort');
    }
    setSearchParams(newSearchParams, { replace: true });
  }, [searchParams, setSearchParams]);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    setCurrentPage(1);
    const newSearchParams = new URLSearchParams(searchParams);
    if (query) {
      newSearchParams.set('q', query);
    } else {
      newSearchParams.delete('q');
    }
    newSearchParams.delete('page');
    setSearchParams(newSearchParams, { replace: true });
  };
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);
  useEffect(() => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (currentPage > 1) {
      newSearchParams.set('page', String(currentPage));
    } else {
      newSearchParams.delete('page');
    }
    setSearchParams(newSearchParams, { replace: true });
  }, [currentPage, setSearchParams, searchParams]);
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
    "name": "From the Blog",
    "description": "Exploring AI, web development, and the serverless edge. A collection of my thoughts and discoveries.",
    "url": "https://artisan-ai-blog.pages.dev/blog"
  };
  return (
    <>
      <Seo
        title={`Blog | ${profile.name}`}
        description="Exploring AI, web development, and the serverless edge. A collection of my thoughts and discoveries."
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
              From the Blog
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Exploring AI, web development, and the serverless edge. A collection of my thoughts and discoveries.
            </p>
          </motion.div>
          <div className="mt-12 max-w-4xl mx-auto space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search articles..."
                className="w-full pl-10"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
            <BlogFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              allCategories={allCategories}
              allTags={allTags}
            />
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
                      <AspectRatio ratio={16 / 9} className="bg-muted">
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="object-cover w-full h-full"
                          loading="lazy"
                        />
                      </AspectRatio>
                      {isRecent && (
                        <Badge className="absolute top-2 right-2 bg-brand-accent-secondary text-white">Recent</Badge>
                      )}
                    </Link>
                    <CardHeader>
                      <CardDescription>{post.category} • {formatDate(post.date)} • {readingTime} min read</CardDescription>
                      <CardTitle className="text-xl font-display leading-tight">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm line-clamp-3">{post.summary}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                      <Button asChild variant="ghost" className="group">
                        <Link to={`/blog/${post.slug}`}>
                          Read More <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setQuickViewPost(post)}>
                        <Eye className="mr-2 h-4 w-4" /> Quick View
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          {filteredPosts.length === 0 && (
            <div className="text-center mt-16">
              <p className="text-xl font-semibold text-foreground">No Posts Found</p>
              <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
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