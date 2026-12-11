import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function RevealBlock({
  children,
  delay = 0,
  className = '',
  yOffset = 18,
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
