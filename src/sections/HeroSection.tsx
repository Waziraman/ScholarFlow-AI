import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CrownedScholarScene3D } from '../animations/CrownedScholarScene3D';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const FOCUS_PILLARS = [
  'CSC Type A & Type B tracks',
  'Eligibility & document checklists',
  'University & faculty alignment',
  'Human-reviewed outreach drafts',
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="editorial-grid-bg relative overflow-hidden bg-[#FAF8F4] text-[#0F1D36]"
    >
      {/* Subtle warm daylight radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_25%_25%,rgba(255,255,255,0.92)_0%,rgba(250,248,244,0.65)_60%,rgba(243,239,230,0.88)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Messaging Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F1D36]/12 bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(15,29,54,0.04)]">
              <span className="h-2 w-2 rounded-full bg-[#C89B3C]" aria-hidden="true" />
              <span className="font-mono-meta text-[11px] font-medium tracking-[0.14em] text-[#0F1D36] uppercase">
                Chinese Government Scholarship Guide
              </span>
            </div>

            <h1 className="font-display mt-6 text-[clamp(2.35rem,4.7vw,4.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#0F1D36] [text-wrap:balance]">
              Navigate your China scholarship{' '}
              <span className="italic text-[#1E6B6B]">with clarity.</span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.7] text-[#3B4A60] sm:text-lg">
              Discover relevant CSC scholarship tracks, check eligibility, research Chinese
              universities and professors, organize application dossiers, and prepare outreach
              emails in one structured workspace.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#preview"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#0F1D36] px-7 text-sm font-semibold text-[#FAF8F4] shadow-[0_12px_28px_-12px_rgba(15,29,54,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#192D52] sm:text-base"
              >
                <span>Explore Interactive Workspace</span>
                <ArrowRight
                  className="h-4 w-4 text-[#E2BE6B] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#0F1D36]/20 bg-white px-6 text-sm font-medium text-[#0F1D36] transition-colors hover:border-[#C89B3C] hover:bg-[#F3EFE6]/60 sm:text-base"
              >
                <Compass className="h-4 w-4 text-[#1E6B6B]" aria-hidden="true" />
                <span>See How It Works</span>
              </a>
            </div>

            {/* Structured Capability Strip */}
            <ul className="mt-9 grid grid-cols-1 gap-2.5 border-t border-[#0F1D36]/10 pt-6 sm:grid-cols-2">
              {FOCUS_PILLARS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#1C273B]">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89B3C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex items-center gap-2 text-xs text-[#526075]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1E6B6B]" aria-hidden="true" />
              <span>
                Independent preparation assistant · You review and approve every email and
                submission.
              </span>
            </p>
          </motion.div>

          {/* 3D Crowned Scholarship Seeker Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <CrownedScholarScene3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
