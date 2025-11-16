import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Filter, X } from 'lucide-react';
export interface BlogFiltersState {
  sort: 'newest' | 'oldest' | 'az' | 'za';
  categories: string[];
  tags: string[];
}
interface BlogFiltersProps {
  filters: BlogFiltersState;
  onFilterChange: (newFilters: BlogFiltersState) => void;
  allCategories: string[];
  allTags: string[];
}
export function BlogFilters({ filters, onFilterChange, allCategories, allTags }: BlogFiltersProps) {
  const { t } = useTranslation();
  const handleSortChange = (value: BlogFiltersState['sort']) => {
    onFilterChange({ ...filters, sort: value });
  };
  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
  };
  const handleTagToggle = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onFilterChange({ ...filters, tags: newTags });
  };
  const clearAllFilters = () => {
    onFilterChange({ sort: 'newest', categories: [], tags: [] });
  };
  const activeFilterCount = filters.categories.length + filters.tags.length;
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 p-4 border rounded-lg bg-card">
      <div className="flex items-center gap-2 font-semibold">
        <Filter className="h-5 w-5" />
        <span>{t('blogFilters.title')}</span>
      </div>
      <Separator orientation="vertical" className="h-6 hidden md:block" />
      {/* Sort Select */}
      <div className="flex items-center gap-2 w-full md:w-auto">
        <span className="text-sm text-muted-foreground">{t('blogFilters.sort')}</span>
        <Select value={filters.sort} onValueChange={handleSortChange}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder={t('blogFilters.sort')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">{t('blogFilters.sortOptions.newest')}</SelectItem>
            <SelectItem value="oldest">{t('blogFilters.sortOptions.oldest')}</SelectItem>
            <SelectItem value="az">{t('blogFilters.sortOptions.az')}</SelectItem>
            <SelectItem value="za">{t('blogFilters.sortOptions.za')}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {/* Categories Popover */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full md:w-auto">
            {t('blogFilters.categories')}
            {filters.categories.length > 0 && <span className="ml-2 rounded-full bg-brand-accent text-white px-2 py-0.5 text-xs">{filters.categories.length}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0">
          <div className="p-4 space-y-2">
            {allCategories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${category}`}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={() => handleCategoryToggle(category)}
                />
                <label htmlFor={`cat-${category}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {category}
                </label>
              </div>
            ))}
          </div>
          <Separator />
          <div className="p-2">
            <Button variant="ghost" size="sm" className="w-full justify-center" onClick={() => onFilterChange({ ...filters, categories: [] })}>
              {t('blogFilters.clear')}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      {/* Tags Popover */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full md:w-auto">
            {t('blogFilters.tags')}
            {filters.tags.length > 0 && <span className="ml-2 rounded-full bg-brand-accent text-white px-2 py-0.5 text-xs">{filters.tags.length}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0">
          <div className="p-4 space-y-2 max-h-64 overflow-y-auto">
            {allTags.map((tag) => (
              <div key={tag} className="flex items-center space-x-2">
                <Checkbox
                  id={`tag-${tag}`}
                  checked={filters.tags.includes(tag)}
                  onCheckedChange={() => handleTagToggle(tag)}
                />
                <label htmlFor={`tag-${tag}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {tag}
                </label>
              </div>
            ))}
          </div>
          <Separator />
          <div className="p-2">
            <Button variant="ghost" size="sm" className="w-full justify-center" onClick={() => onFilterChange({ ...filters, tags: [] })}>
              {t('blogFilters.clear')}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      {activeFilterCount > 0 && (
        <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-brand-accent hover:text-brand-accent-hover">
          <X className="mr-2 h-4 w-4" />
          {t('blogFilters.clearAll')}
        </Button>
      )}
    </div>
  );
}