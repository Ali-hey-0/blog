import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Logo } from './Logo';
import { useCommandMenu } from '@/hooks/use-command-menu';
import { getNavLinks } from '@/data/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { open } = useCommandMenu();
  const { t } = useTranslation();
  const navLinks = getNavLinks(t);
  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <motion.div key={link.href} whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-secondary text-secondary-foreground'
                        : 'text-muted-foreground hover:bg-secondary/80 hover:text-secondary-foreground'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={open} className="hidden md:inline-flex" aria-label="Open command menu">
              <Search className="h-5 w-5" />
            </Button>
            <LanguageSwitcher />
            <ThemeToggle className="relative top-0 right-0" />
            <div className="md:hidden">
              <Button onClick={toggleMenu} variant="ghost" size="icon" aria-label="Toggle mobile menu">
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 left-0 w-full bg-background border-b"
          >
            <nav className="flex flex-col items-center space-y-2 px-4 py-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block w-full text-center px-3 py-2 rounded-md text-base font-medium transition-colors',
                      isActive
                        ? 'bg-secondary text-secondary-foreground'
                        : 'text-muted-foreground hover:bg-secondary/80 hover:text-secondary-foreground'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
               <Button variant="outline" onClick={() => { open(); setIsOpen(false); }} className="w-full mt-4">
                <Search className="mr-2 h-4 w-4" />
                Search...
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}