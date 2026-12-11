import { useScroll, useTransform, motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface StarNode {
  id: number;
  cx: string;
  cy: string;
  r: number;
  delay: string;
  tone: 'cyan' | 'gold' | 'violet';
}

const CONSTELLATION_NODES: StarNode[] = [
  { id: 1, cx: '12%', cy: '18%', r: 2.2, delay: '0s', tone: 'cyan' },
  { id: 2, cx: '24%', cy: '11%', r: 1.5, delay: '1.1s', tone: 'gold' },
  { id: 3, cx: '38%', cy: '22%', r: 1.8, delay: '2.2s', tone: 'cyan' },
  { id: 4, cx: '66%', cy: '14%', r: 2.4, delay: '0.7s', tone: 'gold' },
  { id: 5, cx: '82%', cy: '21%', r: 1.6, delay: '1.8s', tone: 'violet' },
  { id: 6, cx: '90%', cy: '36%', r: 2.1, delay: '2.9s', tone: 'cyan' },
  { id: 7, cx: '18%', cy: '52%', r: 1.7, delay: '1.5s', tone: 'violet' },
  { id: 8, cx: '74%', cy: '48%', r: 2.0, delay: '0.4s', tone: 'cyan' },
  { id: 9, cx: '28%', cy: '78%', r: 1.9, delay: '2.4s', tone: 'gold' },
  { id: 10, cx: '62%', cy: '72%', r: 1.5, delay: '1.2s', tone: 'cyan' },
  { id: 11, cx: '86%', cy: '82%', r: 2.2, delay: '3.1s', tone: 'gold' },
  { id: 12, cx: '47%', cy: '88%', r: 1.7, delay: '0.9s', tone: 'violet' },
];

const TONE_CLASS: Record<StarNode['tone'], string> = {
  cyan: 'fill-[#38BDF8]',
  gold: 'fill-[#F5C451]',
  violet: 'fill-[#8B5CF6]',
};

export function OrbitalBackdrop() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbitalParallaxY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base deep obsidian-to-midnight vertical wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 55% at 50% -10%, rgba(23, 45, 107, 0.2), transparent 65%), radial-gradient(ellipse 60% 42% at 85% 22%, rgba(56, 189, 248, 0.08), transparent 60%), radial-gradient(ellipse 52% 38% at 12% 65%, rgba(139, 92, 246, 0.06), transparent 65%), linear-gradient(180deg, #03050C 0%, #050916 48%, #03050C 100%)',
        }}
      />

      {/* Fine cartographic meridian grid */}
      <div className="atlas-grid-bg atlas-radial-mask absolute inset-0 opacity-75" />

      {/* 3D Perspective Horizon Floor Grid */}
      <div
        className="perspective-1200 absolute inset-x-0 bottom-0 h-[42vh] overflow-hidden opacity-45"
        aria-hidden="true"
      >
        <div
          className="atlas-grid-bg h-[160%] w-full origin-bottom"
          style={{
            transform: 'rotateX(68deg) translateY(18%)',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 82%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 82%)',
          }}
        />
      </div>

      {/* Moving atmospheric light field */}
      <div
        className="animate-aurora-drift absolute -top-36 left-1/2 h-[540px] w-[880px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 40% 45%, rgba(56, 189, 248, 0.12), rgba(59, 130, 246, 0.07) 42%, rgba(139, 92, 246, 0.05) 70%, transparent 100%)',
        }}
      />

      {/* Orbital Atlas Rings with gentle scroll parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbitalParallaxY }}
        className="absolute -top-24 left-1/2 h-[760px] w-[760px] -translate-x-1/2 sm:h-[980px] sm:w-[980px]"
      >
        <svg
          viewBox="0 0 800 800"
          className="h-full w-full opacity-55"
          fill="none"
        >
          {/* Outer dashed longitude arc */}
          <g className="origin-center animate-orbit-slow">
            <circle
              cx="400"
              cy="400"
              r="360"
              stroke="rgba(56, 189, 248, 0.14)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            <circle cx="400" cy="40" r="3.5" fill="#38BDF8" fillOpacity="0.7" />
            <circle cx="712" cy="580" r="2.5" fill="#F5C451" fillOpacity="0.65" />
          </g>

          {/* Mid elliptical inclination path */}
          <g className="origin-center animate-orbit-reverse">
            <ellipse
              cx="400"
              cy="400"
              rx="290"
              ry="168"
              transform="rotate(-18 400 400)"
              stroke="rgba(59, 130, 246, 0.18)"
              strokeWidth="1"
            />
            <circle cx="670" cy="312" r="3" fill="#38BDF8" fillOpacity="0.75" />
          </g>

          {/* Inner meridian ring */}
          <circle
            cx="400"
            cy="400"
            r="210"
            stroke="rgba(148, 163, 184, 0.1)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <ellipse
            cx="400"
            cy="400"
            rx="155"
            ry="290"
            transform="rotate(24 400 400)"
            stroke="rgba(139, 92, 246, 0.11)"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      {/* Constellation Coordinate Layer */}
      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        preserveAspectRatio="none"
      >
        <line
          x1="12%"
          y1="18%"
          x2="24%"
          y2="11%"
          stroke="rgba(56, 189, 248, 0.12)"
          strokeWidth="1"
        />
        <line
          x1="24%"
          y1="11%"
          x2="38%"
          y2="22%"
          stroke="rgba(56, 189, 248, 0.1)"
          strokeWidth="1"
        />
        <line
          x1="66%"
          y1="14%"
          x2="82%"
          y2="21%"
          stroke="rgba(245, 196, 81, 0.12)"
          strokeWidth="1"
        />
        <line
          x1="82%"
          y1="21%"
          x2="90%"
          y2="36%"
          stroke="rgba(139, 92, 246, 0.12)"
          strokeWidth="1"
        />
        {CONSTELLATION_NODES.map((node) => (
          <circle
            key={node.id}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            style={{ animationDelay: node.delay }}
            className={`${TONE_CLASS[node.tone]} animate-star-pulse`}
          />
        ))}
      </svg>
    </div>
  );
}
