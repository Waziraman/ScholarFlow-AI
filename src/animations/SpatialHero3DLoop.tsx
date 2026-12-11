import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { SpatialAtlas3D } from './SpatialAtlas3D';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface OrbitSceneCard {
  id: string;
  image: string;
  alt: string;
  tag: string;
  title: string;
  accent: 'cyan' | 'gold' | 'violet';
  positionClass: string;
}

const ORBIT_CARDS: OrbitSceneCard[] = [
  {
    id: 'campuses',
    image: '/images/china-campus-twilight.jpg',
    alt: 'Chinese research university campus pavilion at twilight',
    tag: 'CSC Type A & B',
    title: 'Chinese Universities',
    accent: 'cyan',
    positionClass: 'hero-3d-card-0',
  },
  {
    id: 'scholars',
    image: '/images/china-students-scholars.jpg',
    alt: 'International graduate students studying in a modern Chinese university library',
    tag: "Master's & PhD",
    title: 'Supervisor Research Fit',
    accent: 'gold',
    positionClass: 'hero-3d-card-1',
  },
  {
    id: 'routes',
    image: '/images/atlas-route-map.jpg',
    alt: '3D dark topographic route map connecting international applicants to China',
    tag: 'Human-Approved',
    title: 'Guided Applications',
    accent: 'violet',
    positionClass: 'hero-3d-card-2',
  },
];

const ACCENT_BORDER: Record<OrbitSceneCard['accent'], string> = {
  cyan: 'border-[#38BDF8]/40 text-[#38BDF8]',
  gold: 'border-[#F5C451]/40 text-[#F5C451]',
  violet: 'border-[#8B5CF6]/40 text-[#DDD6FE]',
};

export function SpatialHero3DLoop() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 140, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 140, damping: 24 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 14);
    rawTiltX.set(-ny * 10);
  };

  const handleMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-3d-stage relative mx-auto flex h-[340px] w-full max-w-[540px] items-center justify-center sm:h-[430px] lg:h-[500px]"
    >
      {/* Volumetric 3D orbital ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-gradient-to-tr from-[#38BDF8]/20 via-[#3B82F6]/12 to-[#F5C451]/16 blur-[72px] sm:h-[360px] sm:w-[360px]"
      />

      {/* Central Real-Time 3D Rotating China Globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[310px] w-[310px] sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px]">
          <SpatialAtlas3D />
        </div>
      </div>

      {/* Interactive Pointer-Tilted 3D Orbital Carousel */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
              }
        }
        className="preserve-3d relative flex h-full w-full items-center justify-center"
      >
        <div className="hero-3d-ring relative flex h-[140px] w-[176px] items-center justify-center sm:h-[164px] sm:w-[216px]">
          {ORBIT_CARDS.map((card) => (
            <div
              key={card.id}
              className={`${card.positionClass} absolute inset-0 overflow-hidden rounded-2xl border border-slate-300/25 bg-[#060B18]/92 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-md`}
            >
              <img
                src={card.image}
                alt={card.alt}
                decoding="async"
                loading="eager"
                className="h-full w-full object-cover object-center opacity-85"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050C] via-[#03050C]/35 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex flex-col items-start gap-1">
                <span
                  className={`font-mono-meta rounded-full border bg-[#03050C]/80 px-2 py-0.5 text-[9px] font-medium tracking-wider uppercase ${ACCENT_BORDER[card.accent]}`}
                >
                  {card.tag}
                </span>
                <span className="font-display text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                  {card.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
