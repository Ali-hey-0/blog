import { motion } from 'framer-motion';
export const Logo = () => {
  const svgVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: 'easeInOut',
      },
    },
  };
  const textVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        delay: 0.5,
      },
    },
  };
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <motion.svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        variants={svgVariants}
        initial="hidden"
        animate="visible"
        className="transition-transform duration-300 group-hover:scale-110"
      >
        {/* Outer A shape */}
        <motion.path
          d="M12 2L2 22H22L12 2Z"
          className="stroke-brand-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={pathVariants}
        />
        {/* Inner spark/circuit */}
        <motion.path
          d="M12 7V12L15 14"
          className="stroke-brand-accent-secondary"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={pathVariants}
        />
      </motion.svg>
      <motion.span
        className="text-xl font-bold font-display text-foreground"
        variants={textVariants}
        initial="hidden"
        animate="visible"
      >
        Artisan AI
      </motion.span>
    </div>
  );
};