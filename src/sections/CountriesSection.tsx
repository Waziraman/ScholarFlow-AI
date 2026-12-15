import { ArrowUpRight, Globe2 } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { COUNTRY_DESTINATIONS, type WorkspaceTabId } from '../data/workspaceDemo';

interface CountriesSectionProps {
  onSelectDestination: (tab: WorkspaceTabId) => void;
}

export function CountriesSection({ onSelectDestination }: CountriesSectionProps) {
  const handleJump = (tab: WorkspaceTabId) => {
    onSelectDestination(tab);
    const el = document.getElementById('preview');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="countries"
      className="relative border-b border-[#13201C]/10 bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Study Destinations"
          title="Explore scholarships across leading countries."
          description="Compare flagship government grants, tuition policies, and top university hubs worldwide."
          accentColor="cyan"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTRY_DESTINATIONS.map((country, idx) => (
            <RevealBlock key={country.id} delay={idx * 0.04}>
              <article className="editorial-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F5C4C]/45">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-full border border-[#0F5C4C]/20 bg-[#0F5C4C]/8 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#0F5C4C] uppercase">
                      <Globe2 className="h-3 w-3" aria-hidden="true" />
                      {country.region}
                    </span>
                    <span className="font-mono-meta text-[11px] font-medium text-[#B8422C]">
                      Sample Guide
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-[#13201C]">
                    {country.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0F5C4C]">
                    {country.flagshipAward}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D524B]">
                    {country.highlights}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#13201C]/10 pt-3.5">
                  <p className="font-mono-meta truncate text-[11px] text-[#3D524B]">
                    {country.topHubs}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleJump(country.targetTab)}
                    className="mt-2.5 inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold text-[#0F5C4C] transition-colors hover:text-[#B8422C]"
                  >
                    <span>
                      Explore {country.targetTab === 'scholarships' ? 'Scholarships' : 'Universities'}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
