import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface StoryBeat {
  id: number;
  code: string;
  label: string;
  caption: string;
  cardEyebrow: string;
  cardTitle: string;
  cardDetail: string;
  cardPosition: 'top-left' | 'bottom-left' | 'top-right' | 'bottom-right' | 'center-bottom';
  accent: 'gold' | 'jade';
  icon: typeof Compass;
}

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 0,
    code: '01',
    label: 'Discover',
    caption: 'Comparing eligible Chinese Government Scholarship tracks',
    cardEyebrow: 'CSC Type B · Sample Track',
    cardTitle: 'Chinese University Program',
    cardDetail: 'Tuition waiver · Housing · Medical · Stipend',
    cardPosition: 'top-left',
    accent: 'gold',
    icon: Compass,
  },
  {
    id: 1,
    code: '02',
    label: 'Dossier',
    caption: 'Organizing transcripts, study plan, and academic references',
    cardEyebrow: 'Application Dossier',
    cardTitle: 'Notarized Materials Staged',
    cardDetail: 'Passport · Transcripts · Study Plan · Physical Form',
    cardPosition: 'bottom-left',
    accent: 'gold',
    icon: FileCheck2,
  },
  {
    id: 2,
    code: '03',
    label: 'University',
    caption: 'Matching host university agency codes and faculty labs',
    cardEyebrow: 'Agency Code 10003',
    cardTitle: 'Tsinghua University',
    cardDetail: 'English-taught Master’s · Supervisor alignment',
    cardPosition: 'top-right',
    accent: 'jade',
    icon: Building2,
  },
  {
    id: 3,
    code: '04',
    label: 'Verify',
    caption: 'Checking citizenship, degree, age, and language proof rules',
    cardEyebrow: 'Eligibility Pre-Check',
    cardTitle: 'Criteria Reviewed Early',
    cardDetail: 'Degree equivalency · IELTS / HSK · Age threshold',
    cardPosition: 'bottom-right',
    accent: 'jade',
    icon: ShieldCheck,
  },
  {
    id: 4,
    code: '05',
    label: 'Milestone',
    caption: 'Prepared for human-reviewed outreach and portal submission',
    cardEyebrow: 'Human Approval Gate',
    cardTitle: 'Ready for Applicant Sign-Off',
    cardDetail: 'You review and approve every email & application',
    cardPosition: 'center-bottom',
    accent: 'gold',
    icon: CheckCircle2,
  },
];

const BEAT_DURATION_MS = 4000;

const POSITION_CLASSES: Record<StoryBeat['cardPosition'], string> = {
  'top-left': 'top-14 left-3 sm:top-16 sm:left-5',
  'bottom-left': 'bottom-4 left-3 sm:bottom-5 sm:left-5',
  'top-right': 'top-14 right-3 sm:top-16 sm:right-5',
  'bottom-right': 'bottom-4 right-3 sm:bottom-5 sm:right-5',
  'center-bottom': 'bottom-4 left-1/2 -translate-x-1/2',
};

export function CrownedScholarScene3D() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Subtle 3D perspective pointer parallax (desktop only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const cardShiftX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const cardShiftY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveBeat((prev) => (prev + 1) % STORY_BEATS.length);
    }, BEAT_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentBeat = STORY_BEATS[activeBeat] ?? STORY_BEATS[0];
  const BeatIcon = currentBeat.icon;

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex flex-col [perspective:1200px]"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative overflow-hidden rounded-[26px] border border-[#0F1D36]/15 bg-[#0F1D36] shadow-[0_28px_72px_-24px_rgba(15,29,54,0.42)] will-change-transform"
      >
        {/* Top editorial status bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-3.5 sm:px-5 sm:pt-4">
          <span className="font-mono-meta inline-flex items-center gap-2 rounded-full border border-[#E2BE6B]/35 bg-[#0B1528]/78 px-3 py-1 text-[10px] tracking-[0.14em] text-[#E2BE6B] uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E2BE6B]" aria-hidden="true" />
            The Crowned Scholar
          </span>
          <span className="font-mono-meta rounded-full border border-white/15 bg-[#0B1528]/70 px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#E2E8F0] backdrop-blur-md">
            {currentBeat.code} / 05
          </span>
        </div>

        {/* Real Human Crowned Scholar Portrait Viewport */}
        <div className="relative h-[430px] w-full overflow-hidden bg-[#0E1B32] sm:h-[510px] lg:h-[540px]">
          <motion.img
            src="/images/crowned-scholar-hero.jpg"
            alt="A young male graduate scholarship seeker wearing a tailored deep-navy blazer, ivory shirt, dark-jade tie, and an understated burnished-gold crown, holding an ivory academic application dossier"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1.0, 1.022, 1.0],
                    y: [0, -3, 0],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-full w-full object-cover object-[50%_18%] select-none"
          />

          {/* Subtle bottom vignette so overlaid story card and controls stay crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,21,40,0.22)_0%,transparent_28%,transparent_64%,rgba(10,20,38,0.82)_100%)]"
          />

          {/* Coordinated Single-Focus Floating Story Card (moves cleanly per beat) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBeat.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: cardShiftX,
                      y: cardShiftY,
                    }
              }
              className={`absolute z-20 w-[calc(100%-1.5rem)] max-w-[272px] rounded-2xl border bg-[#FAF8F4]/96 p-3.5 text-[#0F1D36] shadow-[0_18px_40px_-14px_rgba(6,14,28,0.62)] backdrop-blur-md sm:max-w-[288px] sm:p-4 ${
                currentBeat.accent === 'gold'
                  ? 'border-[#C89B3C]/55'
                  : 'border-[#1E6B6B]/45'
              } ${POSITION_CLASSES[currentBeat.cardPosition]}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    currentBeat.accent === 'gold'
                      ? 'bg-[#C89B3C]/16 text-[#8F6A1D]'
                      : 'bg-[#1E6B6B]/14 text-[#1E6B6B]'
                  }`}
                >
                  <BeatIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p
                    className={`font-mono-meta text-[9px] font-semibold tracking-[0.12em] uppercase ${
                      currentBeat.accent === 'gold' ? 'text-[#8F6A1D]' : 'text-[#1E6B6B]'
                    }`}
                  >
                    {currentBeat.cardEyebrow}
                  </p>
                  <p className="font-display mt-0.5 text-sm font-semibold leading-snug text-[#0F1D36]">
                    {currentBeat.cardTitle}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#4B5B73]">
                    {currentBeat.cardDetail}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Synchronized Story Caption & Interactive Controls */}
        <div className="relative z-20 border-t border-white/10 bg-[#0A1426] px-4 py-3.5 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono-meta text-[10px] tracking-[0.14em] text-[#E2BE6B] uppercase">
                Stage {currentBeat.code} · {currentBeat.label}
              </p>
              <p className="mt-0.5 truncate text-xs text-[#E2E8F0] sm:text-sm">
                {currentBeat.caption}
              </p>
            </div>
            {!prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume story sequence' : 'Pause story sequence'}
                aria-pressed={isPaused}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAF8F4] transition-colors hover:border-[#E2BE6B]/55 hover:text-[#E2BE6B]"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Scholarship journey preview stages"
            className="mt-3 grid grid-cols-5 gap-1.5"
          >
            {STORY_BEATS.map((beat) => {
              const isCurrent = beat.id === activeBeat;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => setActiveBeat(beat.id)}
                  aria-pressed={isCurrent}
                  className={`flex flex-col items-start rounded-lg px-2 py-1.5 text-left transition-colors ${
                    isCurrent
                      ? 'bg-[#C89B3C]/20 text-[#FAF8F4]'
                      : 'bg-white/[0.04] text-[#94A3B8] hover:bg-white/[0.08] hover:text-[#E2E8F0]'
                  }`}
                >
                  <span
                    className={`h-0.5 w-full rounded-full transition-colors ${
                      isCurrent ? 'bg-[#E2BE6B]' : 'bg-white/15'
                    }`}
                  />
                  <span className="font-mono-meta mt-1.5 w-full truncate text-[9px] tracking-[0.06em] uppercase sm:text-[10px]">
                    {beat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
