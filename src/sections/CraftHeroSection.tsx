import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TypewriterText } from '../animations/TypewriterText';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { WorkspaceTabId } from '../data/workspaceDemo';

interface CampusScene {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  tab: WorkspaceTabId;
  motionClass: string;
}

const SCENE_DURATION_MS = 4200;

const CAMPUS_SCENES: CampusScene[] = [
  {
    id: 'handshake',
    label: 'Campus Welcome',
    caption: 'International scholars greeting across global campuses',
    image: '/images/campus-handshake.jpg',
    alt: 'Diverse international graduate students smiling and shaking hands on a sunlit university plaza',
    tab: 'universities',
    motionClass: 'animate-campus-pan-left',
  },
  {
    id: 'talking',
    label: 'Student Life',
    caption: 'Graduate peers collaborating across research departments',
    image: '/images/campus-students-talking.jpg',
    alt: 'International graduate students walking and talking together outside a modern university pavilion',
    tab: 'professors',
    motionClass: 'animate-campus-pan-right',
  },
  {
    id: 'courtyard',
    label: 'Scholar Network',
    caption: 'Building academic connections at world-leading universities',
    image: '/images/campus-courtyard-group.jpg',
    alt: 'Groups of international scholars talking and shaking hands on university library steps',
    tab: 'scholarships',
    motionClass: 'animate-campus-zoom-in',
  },
];

const HEADLINE_LEAD_WORDS = ['Your', 'bridge', 'to', 'the'] as const;
const HEADLINE_ACCENT_WORDS = ['world’s', 'top', 'universities.'] as const;

const HERO_TYPEWRITER_LINES = [
  'Compare fully funded global scholarships in seconds.',
  'Check eligibility across countries before you apply.',
  'Find faculty labs & draft emails only you approve.',
  'Keep every transcript and dossier ready in one place.',
] as const;

interface CraftHeroSectionProps {
  onOpenWorkspaceTab: (tab: WorkspaceTabId) => void;
}

export function CraftHeroSection({ onOpenWorkspaceTab }: CraftHeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  const currentScene = CAMPUS_SCENES[sceneIdx];

  useEffect(() => {
    CAMPUS_SCENES.forEach((scene) => {
      const preload = new Image();
      preload.src = scene.image;
    });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % CAMPUS_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPlaying]);

  const handleExploreWorkspace = () => {
    onOpenWorkspaceTab(currentScene.tab);
    const el = document.getElementById('preview');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100svh-64px)] flex-col overflow-hidden bg-[#0D241F]"
    >
      {/* Layer 0: Full-Bleed Continuously Animated University Campus Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentScene.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: '3.5%', scale: 1.04 }
            }
            animate={{ opacity: 1, x: '0%', scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: '-3.5%', scale: 1.02 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={currentScene.image}
              alt={currentScene.alt}
              decoding="async"
              loading="eager"
              className={`h-full w-full object-cover object-center ${
                prefersReducedMotion || !isPlaying ? '' : currentScene.motionClass
              }`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Minimal light veil so background motion stays vividly visible while text remains crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(6, 18, 15, 0.34) 0%, rgba(6, 18, 15, 0.18) 60%, rgba(6, 18, 15, 0.36) 100%)',
          }}
        />
      </div>

      {/* Layer 10: Transparent Centered Foreground Over the Animated Campus */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full flex-col items-center bg-transparent"
        >
          <span className="font-mono-meta inline-flex items-center gap-2 rounded-full border border-[#FFD166]/55 bg-black/25 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFE08A] uppercase backdrop-blur-[2px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD166]" aria-hidden="true" />
            ScholarshipFlow AI · Study Abroad
          </span>

          <h1
            aria-label="Your bridge to the world’s top universities."
            className="perspective-1200 font-display relative mt-5 max-w-4xl text-[clamp(2.15rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
          >
            <span
              aria-hidden="true"
              className="relative inline-flex flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-1.5"
            >
              {/* Left Half: glides smoothly in from the LEFT side over 5 seconds */}
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -260, skewX: 8, scale: 0.94, filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, x: 0, skewX: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 5,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em]"
              >
                {HEADLINE_LEAD_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 2.2,
                      delay: 0.1 + idx * 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="hero-text-shadow inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.span>

              {/* Center Convergence Spark — flashes right as Left & Right halves lock together at 5s */}
              {!prefersReducedMotion ? (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 2, 2.5],
                    opacity: [0, 0.95, 0],
                  }}
                  transition={{
                    duration: 1.0,
                    delay: 4.85,
                    ease: 'easeOut',
                  }}
                  className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,244,196,0.95) 0%, rgba(255,209,102,0.5) 42%, rgba(255,209,102,0) 72%)',
                  }}
                />
              ) : null}

              {/* Right Half: glides smoothly in from the RIGHT side over 5 seconds */}
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 260, skewX: -8, scale: 0.94, filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, x: 0, skewX: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 5,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em] pb-2"
              >
                {HEADLINE_ACCENT_WORDS.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 2.2,
                      delay: 0.1 + idx * 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      prefersReducedMotion ? 'hero-text-shadow text-[#FFD166]' : 'hero-gold-shimmer'
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}

                {/* Animated golden bridge arc drawn right after the two halves unite at 5s */}
                <svg
                  viewBox="0 0 360 22"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1 bottom-0 left-1 h-3.5 w-[calc(100%-0.5rem)] overflow-visible"
                >
                  <motion.path
                    d="M 4 17 Q 180 -3 356 17"
                    stroke="#FFD166"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.95 }}
                    transition={{ duration: 0.9, delay: 5.05, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {!prefersReducedMotion ? (
                    <motion.path
                      d="M 4 17 Q 180 -3 356 17"
                      stroke="#FFF8DC"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.18, pathOffset: 0, opacity: 0 }}
                      animate={{
                        pathOffset: [0, 0.85, 0],
                        opacity: [0, 1, 0.9, 1, 0],
                      }}
                      transition={{
                        duration: 3.4,
                        delay: 5.9,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  ) : null}
                </svg>
              </motion.span>
            </span>
          </h1>

          {/* Smooth Typewriter Core Value Line */}
          <p className="hero-text-shadow mt-5 min-h-[3.5rem] max-w-[46ch] text-base font-medium leading-relaxed text-[#FAF7F2] sm:text-xl">
            <TypewriterText
              phrases={HERO_TYPEWRITER_LINES}
              mode="loop"
              typingSpeedMs={34}
              deletingSpeedMs={19}
              pauseMs={2300}
              caretClassName="bg-[#FFD166]"
            />
          </p>

          {/* Clean Centered Dual CTAs */}
          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={handleExploreWorkspace}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#EAB348] px-7 py-3 text-sm font-semibold text-[#0D241F] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5C65D] sm:w-auto"
            >
              <span>Explore Workspace</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <a
              href="#countries"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/55 bg-black/20 px-7 py-3 text-sm font-semibold text-white backdrop-blur-[2px] transition-colors hover:border-[#FFD166] hover:bg-black/35 sm:w-auto"
            >
              <span>Browse Countries</span>
            </a>
          </div>

          {/* Honest 1-line micro-trust */}
          <div className="hero-text-shadow mt-6 inline-flex items-center justify-center gap-2 text-xs font-medium text-[#F2F7F5] sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#4FD1A5]" aria-hidden="true" />
            <span>You approve every email &amp; form — nothing sends automatically.</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scene Selector Bar (transparent overlay edge, never blocks center) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pb-5 sm:px-6 lg:px-8">
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/25 bg-black/30 p-1.5 backdrop-blur-sm">
          {CAMPUS_SCENES.map((scene, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                aria-pressed={active}
                className={`relative min-h-[34px] overflow-hidden rounded-full px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#FAF7F2] text-[#0D241F]'
                    : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`}
              >
                <span className="relative z-10">{scene.label}</span>
                {active && isPlaying && !prefersReducedMotion ? (
                  <motion.span
                    key={`${scene.id}-progress`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SCENE_DURATION_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: '0% 50%' }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#EAB348]"
                  />
                ) : null}
              </button>
            );
          })}
          {!prefersReducedMotion ? (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause campus slideshow' : 'Play campus slideshow'}
              aria-pressed={isPlaying}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#FFD166] transition-colors hover:bg-white/15"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          ) : null}
        </div>

        <span className="hero-text-shadow font-mono-meta hidden rounded-full border border-white/20 bg-black/25 px-3.5 py-1.5 text-[11px] text-white backdrop-blur-sm sm:inline-block">
          {currentScene.caption}
        </span>
      </div>
    </section>
  );
}
