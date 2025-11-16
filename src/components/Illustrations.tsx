import { motion } from 'framer-motion';
export const HeroIllustration = ({ className }: { className?: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.4, ease: 'backOut' }}
    className={className}
  >
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <motion.rect
        x="50" y="50" width="200" height="150" rx="12"
        className="stroke-brand-accent"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
      <motion.g
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.circle
          cx="300" cy="100" r="40"
          className="fill-brand-accent/20 stroke-brand-accent"
          strokeWidth="2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' }}
        />
      </motion.g>
      <motion.path
        d="M70 180 Q 150 120, 230 180"
        className="stroke-foreground/50"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 1, ease: "easeInOut" }}
      />
      <motion.rect
        x="250" y="180" width="100" height="70" rx="8"
        className="fill-muted"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2, ease: 'easeOut' }}
      />
    </svg>
  </motion.div>
);
export const AboutIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M20 130 C 60 150, 140 150, 180 130 L 180 140 L 20 140 Z" className="fill-muted" />
    <motion.circle
      cx="100" cy="60" r="20"
      className="stroke-brand-accent"
      strokeWidth="2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    />
    <motion.path
      d="M80 90 C 90 110, 110 110, 120 90"
      className="stroke-foreground/80"
      strokeWidth="2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
    />
  </svg>
);
export const ContactIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <motion.path
      d="M20 50 L 100 110 L 180 50 L 180 150 L 20 150 Z"
      className="stroke-brand-accent"
      strokeWidth="2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    <motion.path
      d="M20 50 L 100 110 L 180 50"
      className="stroke-brand-accent"
      strokeWidth="2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
    />
    <motion.circle
      cx="150" cy="40" r="10"
      className="fill-brand-accent"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, delay: 1.5, ease: 'backOut' }}
      whileHover={{ scale: 1.2 }}
    >
      <animate
        attributeName="r"
        values="10;12;10"
        dur="1.5s"
        repeatCount="indefinite"
      />
    </motion.circle>
  </svg>
);