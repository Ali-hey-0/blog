import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { useCommandMenu } from '@/hooks/use-command-menu';
import { useTheme } from '@/hooks/use-theme';
import { getNavLinks } from '@/data/navigation';
import { blogPosts, getProfile } from '@/data/content';
import {
  Home,
  User,
  FolderKanban,
  BookText,
  Mail,
  Moon,
  Sun,
  Github,
  Send,
  LayoutGrid,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
export function CommandMenu() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isOpen, close } = useCommandMenu();
  const { isDark, toggleTheme } = useTheme();
  const profile = getProfile(t);
  const navLinks = getNavLinks(t);
  const categories = useMemo(() => {
    const uniqueCategories = new Set(blogPosts.map(p => p.category));
    return Array.from(uniqueCategories);
  }, []);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        useCommandMenu.getState().toggle();
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);
  const runCommand = (command: () => unknown) => {
    close();
    command();
  };
  return (
    <CommandDialog open={isOpen} onOpenChange={close}>
      <CommandInput placeholder={t('commandMenu.placeholder')} />
      <CommandList>
        <CommandEmpty>{t('commandMenu.noResults')}</CommandEmpty>
        <CommandGroup heading={t('commandMenu.navigation')}>
          {navLinks.map(({ href, label }) => (
            <CommandItem
              key={href}
              onSelect={() => runCommand(() => navigate(href))}
            >
              {label === t('nav.home') && <Home className="mr-2 h-4 w-4" />}
              {label === t('nav.about') && <User className="mr-2 h-4 w-4" />}
              {label === t('nav.projects') && <FolderKanban className="mr-2 h-4 w-4" />}
              {label === t('nav.blog') && <BookText className="mr-2 h-4 w-4" />}
              {label === t('nav.contact') && <Mail className="mr-2 h-4 w-4" />}
              <span>{label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t('commandMenu.categories')}>
          {categories.map((category) => (
            <CommandItem
              key={category}
              onSelect={() => runCommand(() => navigate(`/blog?category=${encodeURIComponent(category)}`))}
            >
              <LayoutGrid className="mr-2 h-4 w-4" />
              <span>{category}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t('commandMenu.blogPosts')}>
          {blogPosts.map((post) => (
            <CommandItem
              key={post.slug}
              onSelect={() => runCommand(() => navigate(`/blog/${post.slug}`))}
            >
              <BookText className="mr-2 h-4 w-4" />
              <span>{post.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t('commandMenu.actions')}>
          <CommandItem onSelect={() => runCommand(toggleTheme)}>
            {isDark ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
            <span>{t('commandMenu.toggleTheme')}</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t('commandMenu.social')}>
          <CommandItem onSelect={() => runCommand(() => window.open(profile.social.github, '_blank'))}>
            <Github className="mr-2 h-4 w-4" />
            <span>GitHub</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open(profile.social.telegram, '_blank'))}>
            <Send className="mr-2 h-4 w-4" />
            <span>Telegram</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}