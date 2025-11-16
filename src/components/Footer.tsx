import { Github, Mail, Send } from 'lucide-react';
import { getProfile } from '@/data/content';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { NewsletterSignup } from './NewsletterSignup';
import { useTranslation } from 'react-i18next';
export function Footer() {
  const { t } = useTranslation();
  const profile = getProfile(t);
  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="flex flex-col items-center lg:items-start">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground text-center lg:text-left max-w-xs">
              {t('footer.description')}
            </p>
          </div>
          <div className="flex justify-center items-start">
            <NewsletterSignup />
          </div>
          <div className="flex flex-col items-center lg:items-end">
            <h3 className="font-display text-lg font-semibold">{t('footer.connect')}</h3>
            <div className="flex items-center space-x-6 mt-4">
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
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground space-y-2">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}