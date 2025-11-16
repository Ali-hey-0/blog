```typescript
<<<<<<< SEARCH
import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogPosts, profile } from '@/data/content';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Eye, ImageIcon } from 'lucide-react';
import { formatDate, calculateReadingTime } from '@/lib/utils';
import {
=======
import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogPosts, profile } from '@/data/content';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Eye, ImageIcon } from 'lucide-react';
import { formatDate, calculateReadingTime } from '@/lib/utils';
import {
>>>>>>> REPLACE
```
```typescript
<<<<<<< SEARCH
export function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState<BlogFiltersState>(getFiltersFromParams(searchParams));
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);
  const [quickViewPost, setQuickViewPost] = useState<(typeof blogPosts[0]) | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const allCategories = useMemo(() => Array.from(new Set(blogPosts.map(p => p.category))).sort(), []);
=======
export function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState<BlogFiltersState>(getFiltersFromParams(searchParams));
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);
  const [quickViewPost, setQuickViewPost] = useState<(typeof blogPosts[0]) | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const allCategories = useMemo(() => Array.from(new Set(blogPosts.map(p => p.category))).sort(), []);
>>>>>>> REPLACE
```
```typescript
<<<<<<< SEARCH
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
=======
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
>>>>>>> REPLACE
```