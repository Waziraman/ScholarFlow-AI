import { Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { BENEFIT_CARDS } from '../data/workspaceDemo';

export function BenefitsSection() {
  return (
    <section className="relative z-10 border-t border-slate-400/12 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why One Workspace"
          title="Less manual searching. More organized preparation."
          description="Built so international applicants spend energy strengthening their research fit and study plan—rather than wrestling with scattered bookmarks and inconsistent checklists."
          accentColor="cyan"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Benefit Cards */}
          <div className="grid grid-cols-1 gap-5 lg:col-span-7">
            {BENEFIT_CARDS.map((card, idx) => (
              <RevealBlock key={card.title} delay={idx * 0.07}>
                <Tilt3DCard maxTilt={5} glareColor="rgba(56, 189, 248, 0.14)">
                  <article className="card-3d-surface preserve-3d rounded-2xl border border-slate-400/16 p-6 transition-colors duration-200 hover:border-[#38BDF8]/40">
                    <div className="depth-layer-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[#38BDF8] uppercase">
                        {card.eyebrow}
                      </span>
                      <span className="font-mono-meta rounded-full border border-slate-400/15 bg-[#090F1F] px-2.5 py-0.5 text-[11px] text-[#CBD5E1]">
                        {card.highlight}
                      </span>
                    </div>
                    <h3 className="font-display depth-layer-1 mt-3 text-xl font-semibold text-[#F8FAFC]">
                      {card.title}
                    </h3>
                    <p className="depth-layer-1 mt-2 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                      {card.description}
                    </p>
                  </article>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>

          {/* Asymmetric Comparison Panel with 3D Dossier Visual */}
          <RevealBlock delay={0.14} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-b from-[#070C1A] to-[#050812] shadow-[0_24px_65px_rgba(0,0,0,0.85)]">
              {/* 3D Obsidian Dossier Header Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#03050C]">
                <img
                  src="/images/dossier-3d-visual.jpg"
                  alt="3D studio render of a floating obsidian glass academic scholarship dossier with a gold verification seal"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#070C1A]/60 to-[#070C1A]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 pt-2 sm:p-7 sm:pt-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C451]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>Workspace Shift</span>
                  </div>
                  <h3 className="font-display mt-2.5 text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                    From fragmented notes to dossier clarity
                  </h3>

                  <div className="mt-5 space-y-3.5">
                    <div className="rounded-xl border border-slate-400/12 bg-[#040711]/90 p-4">
                      <div className="font-mono-meta text-[11px] text-[#94A3B8] uppercase">
                        Before: Ad-Hoc Research
                      </div>
                      <p className="mt-1.5 text-sm text-[#94A3B8]">
                        Dozens of open browser tabs, mixed Type A/B eligibility assumptions, generic cold emails, and last-minute document scrambles.
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0D162C]/90 p-4">
                      <div className="flex items-center gap-1.5 font-mono-meta text-[11px] text-[#38BDF8] uppercase">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>With CSC Scholarship Agent</span>
                      </div>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#F8FAFC]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                          <span>Structured university & track comparisons</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                          <span>Research-grounded supervisor email staging</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                          <span>Human approval gate on every outgoing step</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <p className="mt-6 border-t border-slate-400/12 pt-4 text-xs text-[#94A3B8]">
                  Designed to support transparent applicant preparation—official selection always rests with host universities and the China Scholarship Council.
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
