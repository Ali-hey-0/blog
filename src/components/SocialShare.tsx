import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import { motion } from 'framer-motion';
interface SocialShareProps {
  title: string;
  url: string;
}
export function SocialShare({ title, url }: SocialShareProps) {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);
  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
  };
  const copyToClipboard = () => {
    navigator.clipboard.writeText(url).then(() => {
      toast.success('Link copied to clipboard!');
    }, () => {
      toast.error('Failed to copy link.');
    });
  };
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground mr-2">Share:</span>
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <Button asChild variant="outline" size="icon" aria-label="Share on Twitter">
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer">
            <Twitter className="h-4 w-4" />
          </a>
        </Button>
      </motion.div>
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <Button asChild variant="outline" size="icon" aria-label="Share on LinkedIn">
          <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin className="h-4 w-4" />
          </a>
        </Button>
      </motion.div>
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <Button variant="outline" size="icon" onClick={copyToClipboard} aria-label="Copy link">
          <LinkIcon className="h-4 w-4" />
        </Button>
      </motion.div>
    </div>
  );
}