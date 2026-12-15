import {
  ArrowUpRight,
  Building2,
  Compass,
  FolderCheck,
  Mail,
  ShieldCheck,
  UserSearch,
} from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import type { WorkspaceTabId } from '../data/workspaceDemo';

interface CapabilityItem {
  id: WorkspaceTabId;
  code: string;
  title: string;
  description: string;
  icon: typeof Compass;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'scholarships',
    code: '01',
    title: 'Scholarship Discovery',
    description: 'Compare CSC Type A, Type B, and priority funding tracks at a glance.',
    icon: Compass,
  },
  {
    id: 'eligibility',
    code: '02',
    title: 'Eligibility Check',
    description: 'Confirm degree, age, and language rules before you start applying.',
    icon: ShieldCheck,
  },
  {
    id: 'universities',
    code: '03',
    title: 'University Research',
    description: 'Check CSC agency codes, English programs, and pre-acceptance notes.',
    icon: Building2,
  },
  {
    id: 'professors',
    code: '04',
    title: 'Supervisor Fit',
    description: 'Find faculty labs whose research genuinely matches your background.',
    icon: UserSearch,
  },
  {
    id: 'email',
    code: '05',
    title: 'Human-Reviewed Outreach',
    description: 'Draft tailored professor emails—locked until you review and approve.',
    icon: Mail,
  },
  {
    id: 'documents',
    code: '06',
    title: 'Document Dossier',
    description: 'Keep transcripts, references, study plans, and medical forms ready.',
    icon: FolderCheck,
  },
];

interface CapabilitiesSectionProps {
  onSelectCapability: (tab: WorkspaceTabId) => void;
}

export function CapabilitiesSection({ onSelectCapability }: CapabilitiesSectionProps) {
  const handleInspect = (tab: WorkspaceTabId) => {
    onSelectCapability(tab);
    const previewEl = document.getElementById('preview');
    if (previewEl) {
      previewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="capabilities"
      className="relative border-b border-slate-400/12 bg-[#060C1B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Inside the Workspace"
          title="Six tools, one calm application journey."
          description="Click any module to try it live in the interactive preview below."
          accentColor="gold"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <RevealBlock key={cap.id} delay={idx * 0.04} className="h-full">
                <Tilt3DCard maxTilt={5} glareColor="rgba(56, 189, 248, 0.14)">
                  <div className="nasa-hud-panel flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#38BDF8]/45">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono-meta text-xs font-medium text-[#F5C451]">
                          {cap.code}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-lg font-semibold text-[#F8FAFC]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {cap.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-400/12 pt-3">
                      <button
                        type="button"
                        onClick={() => handleInspect(cap.id)}
                        className="group inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
                      >
                        <span>Try in workspace</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
