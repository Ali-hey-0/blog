import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogPosts, profile } from '@/data/content';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Eye, ImageIcon, X } from 'lucide-react';
import { formatDate, calculateReadingTime } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";

type BlogFiltersState = {
  category: string | null;
  sortBy: 'date-desc' | 'date-asc' | 'title-asc' | 'title-desc';
};

const POSTS_PER_PAGE = 9;

function getFiltersFromParams(params: URLSearchParams): BlogFiltersState {
  return {
    category: params.get('category'),
    sortBy: (params.get('sortBy') as BlogFiltersState['sortBy']) || 'date-desc',
  };
}

export function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState<BlogFiltersState>(getFiltersFromParams(searchParams));
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);
  const [quickViewPost, setQuickViewPost] = useState<(typeof blogPosts[0]) | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const allCategories = useMemo(() => Array.from(new Set(blogPosts.map(p => p.category))).sort(), []);

  const filteredAndSortedPosts = useMemo(() => {
    let posts = blogPosts.filter(post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filters.category) {
      posts = posts.filter(post => post.category === filters.category);
    }

    posts.sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'date-desc':
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

    return posts;
  }, [searchQuery, filters]);

  const totalPages = Math.ceil(filteredAndSortedPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredAndSortedPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  const updateURLParams = useCallback(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (filters.category) params.set('category', filters.category);
    if (filters.sortBy !== 'date-desc') params.set('sortBy', filters.sortBy);
    if (currentPage > 1) params.set('page', String(currentPage));
    setSearchParams(params, { replace: true });
  }, [searchQuery, filters, currentPage, setSearchParams]);

  useEffect(() => {
    updateURLParams();
  }, [updateURLParams]);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setFilters(getFiltersFromParams(searchParams));
    setCurrentPage(Number(searchParams.get('page')) || 1);
  }, [searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (key: keyof BlogFiltersState, value: string | null) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-accent">
          The AI Edge
        </h1>
        <p className="mt-4 text-lg md:text-xl text-center text-muted-foreground max-w-3xl mx-auto">
          Exploring the intersection of Full-Stack Development and Artificial Intelligence. Thoughts on serverless, edge computing, and building scalable AI-powered applications.
        </p>
      </motion.div>

      <div className="mt-12">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Input
              type="text"
              placeholder="Search articles..."
              className="pl-10"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-4">
            {/* This is a placeholder for a dropdown select component */}
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="bg-background border border-input rounded-md px-3 py-2"
            >
              <option value="date-desc">Newest</option>
              <option value="date-asc">Oldest</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant={filters.category === null ? 'default' : 'outline'}
            onClick={() => handleFilterChange('category', null)}
          >
            All
          </Button>
          {allCategories.map(category => (
            <Button
              key={category}
              variant={filters.category === category ? 'default' : 'outline'}
              onClick={() => handleFilterChange('category', category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {paginatedPosts.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
            {paginatedPosts.map((post, index) => {
              const readingTime = calculateReadingTime(post.content);
              const isRecent = new Date(post.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Last 30 days
              const imageError = imageErrors[post.slug];
              const handleImageError = () => {
                setImageErrors(prev => ({ ...prev, [post.slug]: true }));
              };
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
                        {imageError ? (
                          <div className="w-full h-full flex items-center justify-center bg-muted">
                            <ImageIcon className="h-12 w-12 text-muted-foreground" />
                          </div>
                        ) : (
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="object-cover w-full h-full"
                            loading="lazy"
                            onError={handleImageError}
                          />
                        )}
                      </AspectRatio>
                      {isRecent && (
                        <Badge className="absolute top-2 right-2 bg-brand-accent-secondary text-white">Recent</Badge>
                      )}
                    </Link>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="secondary">{post.category}</Badge>
                        <span>·</span>
                        <span>{formatDate(post.date)}</span>
                        <span>·</span>
                        <span>{readingTime} min read</span>
                      </div>
                      <CardTitle className="mt-2 text-xl font-bold group-hover:text-brand-primary transition-colors">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{post.summary}</CardDescription>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                      <Button asChild variant="ghost" size="sm">
                        <Link to={`/blog/${post.slug}`}>
                          Read More <ArrowRight className="ml-2 h-4 w-4" />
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
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-20"
          >
            <p className="text-xl text-muted-foreground">No posts found matching your criteria.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {totalPages > 1 && (
        <div className="mt-16 flex justify-center items-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <Button
              key={page}
              variant={currentPage === page ? 'default' : 'outline'}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </Button>
          ))}
        </div>
      )}

      <Dialog open={!!quickViewPost} onOpenChange={(open) => !open && setQuickViewPost(null)}>
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
          {quickViewPost && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{quickViewPost.title}</DialogTitle>
                <DialogDescription>
                  {formatDate(quickViewPost.date)} · {calculateReadingTime(quickViewPost.content)} min read
                </DialogDescription>
              </DialogHeader>
              <div className="flex-grow overflow-y-auto pr-4 -mr-4">
                <p className="mt-4 text-lg">{quickViewPost.summary}</p>
                <div className="mt-6 prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: quickViewPost.content.substring(0, 500) + '...' }} />
              </div>
              <div className="mt-4 pt-4 border-t">
                <Button asChild>
                  <Link to={`/blog/${quickViewPost.slug}`} onClick={() => setQuickViewPost(null)}>
                    Read Full Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
//