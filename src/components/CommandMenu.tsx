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
import { navLinks } from '@/data/navigation';
import { blogPosts, profile } from '@/data/content';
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
export function CommandMenu() {
  const navigate = useNavigate();
  const { isOpen, close } = useCommandMenu();
  const { isDark, toggleTheme } = useTheme();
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
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {navLinks.map(({ href, label }) => (
            <CommandItem
              key={href}
              onSelect={() => runCommand(() => navigate(href))}
            >
              {label === 'Home' && <Home className="mr-2 h-4 w-4" />}
              {label === 'About' && <User className="mr-2 h-4 w-4" />}
              {label === 'Projects' && <FolderKanban className="mr-2 h-4 w-4" />}
              {label === 'Blog' && <BookText className="mr-2 h-4 w-4" />}
              {label === 'Contact' && <Mail className="mr-2 h-4 w-4" />}
              <span>{label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Categories">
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
        <CommandGroup heading="Blog Posts">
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
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => runCommand(toggleTheme)}>
            {isDark ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
            <span>Toggle Theme</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Social">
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