import { Quote } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { SectionHeader } from '../components/SectionHeader';
import { SampleBadge } from '../components/SampleBadge';

const ILLUSTRATIVE_PERSPECTIVES = [
  {
    id: 'persp-1',
    quote:
      'Having CSC Type A and Type B rules alongside university agency codes stopped me from mixing up embassy deadlines with direct university portals.',
    author: 'Prospective Master’s Applicant (Sample)',
    track: 'Computer Science · CSC Type B Workflow',
    initials: 'AK',
  },
  {
    id: 'persp-2',
    quote:
      'The human review gate on supervisor outreach kept every inquiry focused on real lab research rather than generic mass emails.',
    author: 'Graduate Engineering Candidate (Sample)',
    track: 'Robotics & Control · Faculty Outreach',
    initials: 'MR',
  },
  {
    id: 'persp-3',
    quote:
      'Tracking notarized transcripts, recommendation letters, and the Foreigner Physical Examination Form in one checklist removed last-minute portal stress.',
    author: 'International Scholarship Applicant (Sample)',
    track: 'Sustainable Infrastructure · Dossier Prep',
    initials: 'SN',
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative border-b border-slate-400/12 bg-[#060C1B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Applicant Perspectives"
            title="Built around the real bottlenecks CSC applicants face."
            description="Illustrative workflow reflections showing how structured university codes, eligibility checks, and human-reviewed outreach streamline scholarship preparation."
            accentColor="gold"
          />
          <div className="shrink-0">
            <SampleBadge label="Illustrative Perspectives · Sample" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ILLUSTRATIVE_PERSPECTIVES.map((item, idx) => (
            <RevealBlock
              key={item.id}
              delay={idx * 0.06}
              className="nasa-hud-panel flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <Quote className="h-5 w-5 text-[#F5C451]/75" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-400/12 pt-4">
                <span
                  aria-hidden="true"
                  className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/12 text-xs font-bold text-[#38BDF8]"
                >
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#F8FAFC]">{item.author}</p>
                  <p className="font-mono-meta truncate text-[10px] text-[#94A3B8]">{item.track}</p>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
