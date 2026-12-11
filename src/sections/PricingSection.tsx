import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { SampleBadge } from '../components/SampleBadge';

interface PlanTier {
  id: string;
  name: string;
  badge: string;
  cyclePrice: string;
  annualPrice: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

const PRICING_TIERS: PlanTier[] = [
  {
    id: 'explorer',
    name: 'Explorer',
    badge: 'Open Access',
    cyclePrice: '$0',
    annualPrice: '$0',
    description: 'Essential Chinese scholarship and university discovery for independent applicants.',
    features: [
      'Interactive 3D Chinese University Orrery',
      'CSC Type A & Type B track comparison',
      'Master’s eligibility self-check list',
      'Standard application dossier checklist',
    ],
    ctaLabel: 'Explore Free Workspace',
  },
  {
    id: 'scholar',
    name: 'Scholar Workspace',
    badge: 'Planned Pro',
    cyclePrice: '$19',
    annualPrice: '$29',
    description: 'Structured multi-university preparation for an entire CSC admission intake.',
    features: [
      'Everything in Explorer',
      'Side-by-side university agency & program tracker',
      'Faculty lab alignment notes & source links',
      'Outreach draft studio with human approval gate',
      'Dual-portal deadline & milestone reminders',
    ],
    highlighted: true,
    ctaLabel: 'Join Early Access',
  },
  {
    id: 'cohort',
    name: 'Advisor & Cohort',
    badge: 'Institutional',
    cyclePrice: 'Custom',
    annualPrice: 'Custom',
    description: 'For university career offices and student scholarship advising groups.',
    features: [
      'Shared cohort readiness overview',
      'Verified official portal checklist templates',
      'Exportable dossier progress reports',
      'Dedicated onboarding support',
    ],
    ctaLabel: 'Request Cohort Info',
  },
];

export function PricingSection() {
  const [billing, setBilling] = useState<'cycle' | 'annual'>('cycle');

  return (
    <section
      id="pricing"
      className="observatory-grid relative border-b border-slate-400/12 bg-[#02050E] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Planned Workspace Tiers"
            title="Transparent access built for international students."
            description="Start free with the interactive scholarship explorer. Paid tiers below are concept plans for the upcoming full workspace—no billing is active in this frontend demo."
            accentColor="cyan"
          />

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Billing interval"
              className="inline-flex rounded-full border border-slate-400/20 bg-[#060C1B] p-1"
            >
              <button
                type="button"
                onClick={() => setBilling('cycle')}
                aria-pressed={billing === 'cycle'}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  billing === 'cycle'
                    ? 'bg-[#38BDF8] text-[#02050E]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Per Intake Cycle
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                aria-pressed={billing === 'annual'}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  billing === 'annual'
                    ? 'bg-[#38BDF8] text-[#02050E]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Annual Access
              </button>
            </div>
            <SampleBadge label="Concept Pricing · No Active Billing" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const price = billing === 'cycle' ? tier.cyclePrice : tier.annualPrice;
            const unit =
              price === 'Custom' ? '' : billing === 'cycle' ? '/ intake' : '/ year';
            return (
              <RevealBlock
                key={tier.id}
                delay={idx * 0.06}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  tier.highlighted
                    ? 'border-[#38BDF8]/55 bg-[#0A1630] shadow-[0_0_40px_rgba(56,189,248,0.12)]'
                    : 'nasa-hud-panel'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                      {tier.name}
                    </h3>
                    <span
                      className={`font-mono-meta rounded-full border px-2.5 py-0.5 text-[10px] uppercase ${
                        tier.highlighted
                          ? 'border-[#F5C451]/40 bg-[#F5C451]/12 text-[#F5C451]'
                          : 'border-slate-400/20 bg-white/5 text-[#94A3B8]'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold tracking-tight text-[#F8FAFC]">
                      {price}
                    </span>
                    {unit ? (
                      <span className="font-mono-meta text-xs text-[#94A3B8]">{unit}</span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{tier.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-400/12 pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-[#CBD5E1] sm:text-sm">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={tier.id === 'explorer' ? '#preview' : '#get-started'}
                  className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all ${
                    tier.highlighted
                      ? 'bg-[#38BDF8] text-[#02050E] hover:bg-[#7DD3FC]'
                      : 'border border-white/15 bg-white/5 text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:bg-white/10'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
