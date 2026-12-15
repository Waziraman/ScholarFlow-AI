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
import { TypewriterText } from '../animations/TypewriterText';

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
    title: 'Discover scholarships',
    shortLabel: 'Discover',
    summary:
      'Compare national fellowships, joint degrees, and university awards across top study destinations side by side.',
    deliverable: 'Shortlisted global scholarship routes matched to your degree.',
    icon: Compass,
  },
  {
    number: '02',
    id: 'eligibility',
    title: 'Check eligibility',
    shortLabel: 'Eligibility',
    summary:
      'Verify degree level, GPA, language scores, and residency rules early so you focus where you truly qualify.',
    deliverable: 'Clear readiness checklist showing met rules and gaps.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    id: 'research',
    title: 'Match campuses & labs',
    shortLabel: 'Universities',
    summary:
      'Explore English-taught graduate programs, application portals, and professors whose labs match your research.',
    deliverable: 'Focused shortlist of target universities and supervisors.',
    icon: Building2,
  },
  {
    number: '04',
    id: 'materials',
    title: 'Organize your dossier',
    shortLabel: 'Materials',
    summary:
      'Track transcripts, statements of purpose, recommendation letters, CVs, and test scores in one calm checklist.',
    deliverable: 'Complete document checklist synced to portal deadlines.',
    icon: FolderCheck,
  },
  {
    number: '05',
    id: 'outreach',
    title: 'Approve & reach out',
    shortLabel: 'Outreach',
    summary:
      'Draft respectful professor emails grounded in real research—nothing is ever copied or sent without your approval.',
    deliverable: 'Human-approved outreach drafts and application tracker.',
    icon: MailCheck,
  },
];

export function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = JOURNEY_STEPS[activeIdx];

  return (
    <section
      id="how-it-works"
      className="relative border-b border-[#13201C]/10 bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="How It Works"
              title="Five calm steps from first search to submission."
              description="Everything you need to prepare an international scholarship application—organized in one place."
              accentColor="cyan"
            />
          </div>

          <RevealBlock delay={0.08} className="lg:col-span-5">
            <div className="editorial-card flex items-center gap-4 rounded-2xl p-4 sm:p-5">
              <img
                src="/images/campus-handshake.jpg"
                alt="International graduate students shaking hands on a sunlit university campus"
                className="h-24 w-28 shrink-0 rounded-xl object-cover object-center sm:h-28 sm:w-32"
                loading="lazy"
              />
              <div className="min-w-0">
                <span className="font-mono-meta text-[10px] font-semibold tracking-[0.13em] text-[#B8422C] uppercase">
                  Human-Guided
                </span>
                <h3 className="font-display mt-1 text-base font-semibold text-[#13201C] sm:text-lg">
                  You stay in control
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#3D524B]">
                  Every email and form waits for your personal review—nothing sends automatically.
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Interactive 5-Step Sequence */}
        <RevealBlock delay={0.1} className="mt-10">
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
                      ? 'border-[#0F5C4C] bg-[#0D241F] text-[#FAF7F2] shadow-[0_14px_34px_rgba(13,36,31,0.22)]'
                      : 'border-[#13201C]/12 bg-white text-[#13201C] hover:border-[#0F5C4C]/45'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono-meta text-xs font-semibold ${
                        isSelected ? 'text-[#EAB348]' : 'text-[#3D524B]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        isSelected ? 'text-[#EAB348]' : 'text-[#0F5C4C]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`font-display mt-3.5 text-base font-semibold leading-snug ${
                      isSelected ? 'text-[#FAF7F2]' : 'text-[#13201C]'
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="editorial-card mt-5 overflow-hidden rounded-2xl p-6 sm:p-8">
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
                  <span className="font-mono-meta inline-flex items-center rounded-full border border-[#0F5C4C]/25 bg-[#0F5C4C]/8 px-3 py-1 text-[11px] font-medium text-[#0F5C4C] uppercase">
                    Stage {current.number} of 05 · {current.shortLabel}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold text-[#13201C]">
                    {current.title}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#3D524B] sm:text-base">
                    {current.summary}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#13201C]/10 bg-[#F2ECE1]/70 p-5 lg:col-span-4">
                  <div>
                    <span className="font-mono-meta text-[10px] font-semibold tracking-[0.12em] text-[#3D524B] uppercase">
                      Workspace Output
                    </span>
                    <div className="mt-2.5 flex items-start gap-2.5 text-sm font-medium text-[#13201C]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4C]"
                        aria-hidden="true"
                      />
                      <TypewriterText
                        key={current.id}
                        phrases={[current.deliverable]}
                        mode="once"
                        typingSpeedMs={22}
                        caretClassName="bg-[#0F5C4C]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#13201C]/10 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveIdx((prev) => (prev + 1) % JOURNEY_STEPS.length)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0F5C4C] transition-colors hover:text-[#B8422C]"
                    >
                      <span>Next stage</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono-meta text-[11px] text-[#3D524B]">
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
