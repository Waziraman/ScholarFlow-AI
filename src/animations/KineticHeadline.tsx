import { motion } from 'motion/react';

interface KineticHeadlineProps {
  lines: string[];
  className?: string;
  accentLastLine?: boolean;
}

export function KineticHeadline({
  lines,
  className = '',
  accentLastLine = true,
}: KineticHeadlineProps) {
  return (
    <h1 className={className}>
      {lines.map((line, index) => {
        const isLast = index === lines.length - 1;
        return (
          <span key={line} className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.08 + index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`block ${
                accentLastLine && isLast
                  ? 'bg-gradient-to-r from-[#F8FAFC] via-[#38BDF8] to-[#F5C451] bg-clip-text text-transparent'
                  : 'text-[#F8FAFC]'
              }`}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}
