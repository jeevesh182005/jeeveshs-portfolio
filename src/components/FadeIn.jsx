import { motion } from 'framer-motion';

export default function FadeIn({ children, className = '', delay = 0, y = 34, as: Component = motion.div }) {
  return (
    <Component
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </Component>
  );
}
