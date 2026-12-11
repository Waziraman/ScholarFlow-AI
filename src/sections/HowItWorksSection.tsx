import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  FolderCheck,
  MailCheck,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { RevealBlock } from '../animations/RevealBlock';

interface JourneyStep {
  number: string;
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverable: string;
  icon: typeof Compass;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    id: 'discover',
    title: 'Discover opportunities',
    shortLabel: 'Discover',
    summary:
      'Compare CSC Type A (bilateral/embassy), Type B (direct university), and priority postgraduate tracks side by side to understand funding scope and typical intake windows.',
    deliverable: 'Shortlisted scholarship routes matched to your degree level',
    icon: Compass,
  },
  {
    number: '02',
    id: 'eligibility',
    title: 'Check eligibility',
    shortLabel: 'Eligibility',
    summary:
      'Review citizenship rules, degree prerequisites, age thresholds, and English or Chinese language proof requirements before investing months in an application.',
    deliverable: 'Interactive readiness checklist highlighting met criteria and gaps',
    icon: ShieldCheck,
  },
  {
    number: '03',
    id: 'research',
    title: 'Research universities & professors',
    shortLabel: 'Universities',
    summary:
      'Inspect institutional CSC agency codes, English-taught programs, and faculty research labs whose published work aligns with your academic background.',
    deliverable: 'Structured shortlist of target universities and faculty profiles',
    icon: Building2,
  },
  {
    number: '04',
    id: 'materials',
    title: 'Prepare application materials',
    shortLabel: 'Materials',
    summary:
      'Keep notarized transcripts, diplomas, study plan drafts, recommendation letters, and the Foreigner Physical Examination Form organized in one dossier.',
    deliverable: 'Complete document checklist aligned to CSC and campus portals',
    icon: FolderCheck,
  },
  {
    number: '05',
    id: 'outreach',
    title: 'Contact professors & manage applications',
    shortLabel: 'Outreach',
    summary:
      'Draft concise, respectful supervisor inquiry emails anchored in real research overlap. Every draft requires your explicit review and approval before copying or sending.',
    deliverable: 'Human-approved faculty outreach drafts & application tracking',
    icon: MailCheck,
  },
];

export function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = JOURNEY_STEPS[activeIdx];

  return (
    <section
      id="how-it-works"
      className="observatory-grid relative border-b border-slate-400/12 bg-[#02050E] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Mission Sequence · How It Works"
              title="Five guided stages from Chinese scholarship discovery to submission."
              description="Navigate CSC tracks, eligibility verification, Chinese university agency codes, faculty research, and document readiness in one connected observatory."
              accentColor="cyan"
            />
          </div>

          {/* Crown-Free Real Human Scholar Portrait Card */}
          <RevealBlock delay={0.08} className="lg:col-span-5">
            <div className="nasa-hud-panel flex items-center gap-4 overflow-hidden rounded-2xl p-4 sm:p-5">
              <img
                src="/images/scholar-hero.jpg"
                alt="Young male graduate scholarship seeker in a navy blazer holding an academic dossier"
                className="h-28 w-24 shrink-0 rounded-xl border border-white/15 object-cover object-top sm:h-32 sm:w-28"
                loading="lazy"
              />
              <div className="min-w-0">
                <span className="font-mono-meta text-[10px] tracking-[0.14em] text-[#F5C451] uppercase">
                  Human-Guided Preparation
                </span>
                <h3 className="font-display mt-1 text-base font-semibold text-[#F8FAFC] sm:text-lg">
                  Built for real international applicants
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  Organize every Chinese university rule and professor inquiry with full applicant
                  control—nothing is ever sent automatically.
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Interactive 5-Step Sequence */}
        <RevealBlock delay={0.1} className="mt-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#38BDF8]/65 bg-[#0C1936] text-[#F8FAFC] shadow-[0_0_28px_rgba(56,189,248,0.14)]'
                      : 'border-slate-400/15 bg-[#060C1B]/90 text-[#CBD5E1] hover:border-[#38BDF8]/35'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono-meta text-xs font-semibold ${
                        isSelected ? 'text-[#38BDF8]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        isSelected ? 'text-[#F5C451]' : 'text-[#38BDF8]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-display mt-3.5 text-base font-semibold leading-snug text-[#F8FAFC]">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="nasa-hud-panel mt-6 overflow-hidden rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-8">
                  <span className="font-mono-meta inline-flex items-center rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-medium text-[#38BDF8] uppercase">
                    Stage {current.number} of 05 · {current.shortLabel}
                  </span>
                  <h3 className="font-display mt-3.5 text-2xl font-semibold text-[#F8FAFC]">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {current.summary}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-400/15 bg-[#040915] p-5 lg:col-span-4">
                  <div>
                    <span className="font-mono-meta text-[10px] font-medium tracking-[0.12em] text-[#94A3B8] uppercase">
                      Workspace Output
                    </span>
                    <div className="mt-2.5 flex items-start gap-2.5 text-sm font-medium text-[#F8FAFC]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                        aria-hidden="true"
                      />
                      <span>{current.deliverable}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-400/12 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveIdx((prev) => (prev + 1) % JOURNEY_STEPS.length)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
                    >
                      <span>Next stage</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono-meta text-[11px] text-[#94A3B8]">
                      {activeIdx + 1} / {JOURNEY_STEPS.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
