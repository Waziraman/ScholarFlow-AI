import {
  Compass,
  ShieldCheck,
  Building2,
  UserSearch,
  MailCheck,
  FolderKanban,
} from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { SOLUTION_PILLARS } from '../data/workspaceDemo';

const PILLAR_ICONS = [
  Compass,
  ShieldCheck,
  Building2,
  UserSearch,
  MailCheck,
  FolderKanban,
] as const;

export function SolutionSection() {
  return (
    <section
      id="features"
      className="relative z-10 border-t border-slate-400/12 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Connected Architecture"
          title="Everything connected in one intelligent workflow."
          description="Every step of CSC preparation shares the same context—so your scholarship track informs university selection, supervisor research informs email drafts, and deadlines stay synchronized."
          accentColor="cyan"
        />

        {/* Visual Workflow Overview Banner */}
        <RevealBlock delay={0.08} className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-slate-400/18 bg-[#060B18] shadow-[0_24px_70px_rgba(0,0,0,0.8)]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="relative aspect-[16/9] overflow-hidden lg:col-span-7 lg:aspect-auto lg:h-64">
                <img
                  src="/images/atlas-route-map.jpg"
                  alt="3D obsidian cartographic network across Beijing, Shanghai, Hangzhou, and Harbin"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#060B18]/35 to-[#060B18] max-lg:bg-gradient-to-t max-lg:from-[#060B18] max-lg:via-transparent"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-5">
                <div>
                  <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[#38BDF8] uppercase">
                    Unified Coordinate Context
                  </span>
                  <h3 className="font-display mt-2 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                    Campus intelligence & faculty fit on one meridian
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C5D6]">
                    Track CSC agency codes, departmental tracks, and faculty labs side-by-side without losing context between portals.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2 border-t border-slate-400/12 pt-3.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  <span className="font-mono-meta rounded-lg border border-slate-400/14 bg-[#0B1224] px-2.5 py-1.5 text-[10px] text-[#CBD5E1]">
                    39.9°N 116.4°E · Beijing
                  </span>
                  <span className="font-mono-meta rounded-lg border border-slate-400/14 bg-[#0B1224] px-2.5 py-1.5 text-[10px] text-[#CBD5E1]">
                    31.2°N 121.5°E · Shanghai
                  </span>
                  <span className="font-mono-meta rounded-lg border border-slate-400/14 bg-[#0B1224] px-2.5 py-1.5 text-[10px] text-[#F5C451]">
                    30.3°N 120.2°E · Hangzhou
                  </span>
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <RevealBlock key={pillar.step} delay={idx * 0.05}>
                <Tilt3DCard maxTilt={7} glareColor="rgba(56, 189, 248, 0.17)">
                  <article className="card-3d-surface preserve-3d group relative flex h-full flex-col justify-between rounded-2xl border border-slate-400/16 p-6 transition-colors duration-200 hover:border-[#38BDF8]/45">
                    <div className="depth-layer-1">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/12 text-[#38BDF8] shadow-[0_8px_22px_rgba(56,189,248,0.14)] transition-colors group-hover:bg-[#38BDF8]/20">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono-meta rounded-full border border-slate-400/18 bg-[#090F1F]/90 px-2.5 py-1 text-[11px] text-[#94A3B8]">
                          {pillar.step} · {pillar.tag}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-lg font-semibold text-[#F8FAFC]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8C5D6]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="depth-layer-1 mt-6 flex items-center gap-2 border-t border-slate-400/12 pt-4 text-xs font-medium text-[#38BDF8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                      <span>Synchronized in Workspace</span>
                    </div>
                  </article>
                </Tilt3DCard>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
