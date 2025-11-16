import { Github, Mail, Feather, Send } from 'lucide-react';
import { profile } from '@/data/content';
import { motion } from 'framer-motion';
export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-lg font-bold font-display">
            <Feather className="text-brand-accent h-5 w-5" />
            Artisan AI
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
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground space-y-2">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
          <p>Built with ❤️ at Cloudflare</p>
        </div>
      </div>
    </footer>
  );
}