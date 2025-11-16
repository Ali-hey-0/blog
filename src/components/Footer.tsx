import { Github, Mail, Send } from 'lucide-react';
import { profile } from '@/data/content';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { Separator } from './ui/separator';
export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              A personal blog and portfolio for Ali Heydari, a Full-Stack Developer and AI Enthusiast.
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <motion.a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              <Github className="h-6 w-6" />
            </motion.a>
            <motion.a
              href={profile.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Telegram"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              <Send className="h-6 w-6" />
            </motion.a>
            <motion.a
              href={`mailto:${profile.email}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              <Mail className="h-6 w-6" />
            </motion.a>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left text-sm text-muted-foreground space-y-2 sm:space-y-0">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
          <p>Built with ❤️ at Cloudflare</p>
        </div>
      </div>
    </footer>
  );
}