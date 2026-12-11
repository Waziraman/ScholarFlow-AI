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
    description:
      'Filter CSC Type A, Type B, and priority postgraduate tracks by degree level, application channel, and funding scope.',
    icon: Compass,
  },
  {
    id: 'eligibility',
    code: '02',
    title: 'Eligibility Checking',
    description:
      'Cross-check citizenship, degree equivalency, age limits, and language proof rules with an interactive readiness tracker.',
    icon: ShieldCheck,
  },
  {
    id: 'universities',
    code: '03',
    title: 'University Research',
    description:
      'Inspect institutional CSC agency codes, English-taught disciplines, pre-acceptance notes, and four core readiness checks.',
    icon: Building2,
  },
  {
    id: 'professors',
    code: '04',
    title: 'Professor Alignment',
    description:
      'Search sample faculty profiles by research lab or keyword to map departmental overlap before drafting outreach.',
    icon: UserSearch,
  },
  {
    id: 'email',
    code: '05',
    title: 'Email Preparation',
    description:
      'Switch structured academic inquiry templates with a mandatory human review gate before any draft can be copied.',
    icon: Mail,
  },
  {
    id: 'documents',
    code: '06',
    title: 'Document Organization',
    description:
      'Track notarized transcripts, diplomas, recommendation letters, study plans, and physical examination forms in one checklist.',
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
          eyebrow="Observatory Modules"
          title="Core capabilities inside the CSC workspace."
          description="Every module below is interactive in the workspace preview—built for structured Chinese scholarship preparation without fabricated outcomes."
          accentColor="gold"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <RevealBlock
                key={cap.id}
                delay={idx * 0.04}
                className="nasa-hud-panel flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#38BDF8]/40"
              >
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
                    <span>Open in workspace preview</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
