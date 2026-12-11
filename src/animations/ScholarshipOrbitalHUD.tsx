import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function ScholarshipOrbitalHUD() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 800"
      fill="none"
      className="pointer-events-none absolute top-1/2 left-1/2 z-[2] aspect-square -translate-x-1/4 -translate-y-1/2 opacity-55"
      style={{ width: 'min(96vw, 900px)' }}
    >
      <circle
        cx="400"
        cy="400"
        r="326"
        stroke="rgba(196, 218, 228, 0.12)"
        strokeWidth="1"
      />
      <circle
        cx="400"
        cy="400"
        r="286"
        stroke="rgba(196, 218, 228, 0.08)"
        strokeWidth="1"
        strokeDasharray="1 8"
      />

      <motion.g
        initial={false}
        animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
        transition={{ duration: 78, repeat: Infinity, ease: 'linear' }}
        style={{ transformBox: 'view-box', transformOrigin: '400px 400px' }}
      >
        <ellipse
          cx="400"
          cy="400"
          rx="344"
          ry="142"
          transform="rotate(-28 400 400)"
          stroke="rgba(229, 193, 113, 0.48)"
          strokeWidth="1.2"
          strokeDasharray="2 8"
        />
        <circle cx="727" cy="238" r="3" fill="#E8C879" />
        <circle cx="727" cy="238" r="8" stroke="rgba(232, 200, 121, 0.24)" />
      </motion.g>

      <motion.g
        initial={false}
        animate={{ rotate: prefersReducedMotion ? 0 : -360 }}
        transition={{ duration: 112, repeat: Infinity, ease: 'linear' }}
        style={{ transformBox: 'view-box', transformOrigin: '400px 400px' }}
      >
        <ellipse
          cx="400"
          cy="400"
          rx="270"
          ry="210"
          transform="rotate(36 400 400)"
          stroke="rgba(104, 181, 205, 0.28)"
          strokeWidth="1"
        />
        <circle cx="601" cy="193" r="2.5" fill="#79C6D9" />
      </motion.g>

      <path
        d="M105 505 C190 472 223 431 277 415"
        stroke="rgba(232, 200, 121, 0.2)"
        strokeWidth="1"
      />
      <circle cx="105" cy="505" r="2" fill="rgba(232, 200, 121, 0.72)" />
      <circle cx="277" cy="415" r="2" fill="rgba(121, 198, 217, 0.72)" />
      <path
        d="M400 64v20M400 716v20M64 400h20M716 400h20"
        stroke="rgba(213, 226, 231, 0.3)"
        strokeWidth="1"
      />
    </svg>
  );
}
