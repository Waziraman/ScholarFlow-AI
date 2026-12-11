import { FileWarning, FolderSearch, MailQuestion, Split, Compass } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { PROBLEM_POINTS } from '../data/workspaceDemo';

const PROBLEM_ICONS = [Compass, Split, FolderSearch, MailQuestion, FileWarning] as const;

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative z-10 border-t border-slate-400/12 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Story Anchor */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="The Challenge"
                title="Scholarship research shouldn't feel like a second degree."
                description="International graduates aiming for fully funded Master's study in China often spend months navigating fragmented portals, conflicting agency rules, and unorganized outreach spreadsheets."
                accentColor="gold"
              />

              {/* Art-Directed Editorial Campus Visual Card */}
              <RevealBlock delay={0.15} className="mt-8">
                <div className="overflow-hidden rounded-2xl border border-slate-400/16 bg-[#060B18]/95 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src="/images/china-campus-twilight.jpg"
                      alt="Chinese research university pavilion at twilight with warm illuminated library windows"
                      className="visual-blend-mask h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/25 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-300/15 bg-[#03050C]/75 px-3.5 py-2 backdrop-blur-md">
                      <span className="text-xs font-semibold text-[#F8FAFC]">
                        Why Applicants Lose Weeks
                      </span>
                      <span className="font-mono-meta text-[10px] tracking-wider text-[#F5C451] uppercase">
                        5 Disconnected Silos
                      </span>
                    </div>
                  </div>
                  <div className="p-4 pt-3 sm:p-5 sm:pt-3.5">
                    <div className="flex flex-wrap gap-2">
                      {[
                        'University PDFs',
                        'CSC Agency Codes',
                        'Faculty Directories',
                        'Email Draft Docs',
                        'Notarization Checklists',
                      ].map((chip) => (
                        <span
                          key={chip}
                          className="rounded-lg border border-slate-400/14 bg-[#0B1224] px-2.5 py-1 text-xs text-[#CBD5E1]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>

          {/* Right Narrative Cards */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {PROBLEM_POINTS.map((item, idx) => {
              const Icon = PROBLEM_ICONS[idx];
              return (
                <RevealBlock key={item.code} delay={idx * 0.06}>
                  <Tilt3DCard maxTilt={4} glareColor="rgba(245, 196, 81, 0.14)">
                    <article className="card-3d-surface preserve-3d group flex flex-col gap-3 rounded-2xl border border-slate-400/16 p-5 transition-colors duration-200 hover:border-[#F5C451]/40 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
                      <div className="depth-layer-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5C451]/30 bg-[#F5C451]/12 text-[#F5C451] shadow-[0_8px_20px_rgba(245,196,81,0.12)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="depth-layer-1 min-w-0 flex-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-meta text-xs text-[#94A3B8]">
                            {item.code}
                          </span>
                          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                          {item.detail}
                        </p>
                      </div>
                    </article>
                  </Tilt3DCard>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
