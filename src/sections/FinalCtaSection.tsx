import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, CheckCircle2, Mail } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';

export function FinalCtaSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'submitted'>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
    setEmail('');
  };

  return (
    <section
      id="get-started"
      className="relative bg-[#02050E] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="nasa-hud-panel relative overflow-hidden rounded-[28px] px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="mx-auto mb-6 h-0.5 w-16 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#F5C451]"
            />

            <p className="font-mono-meta text-[11px] font-medium tracking-[0.16em] text-[#38BDF8] uppercase">
              Early Access · Eyes on China Scholarships
            </p>

            <h2 className="font-display mx-auto mt-4 max-w-2xl text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] [text-wrap:balance]">
              Start mapping your Chinese university and CSC scholarship path.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.7] text-[#94A3B8] sm:text-base">
              Leave your email to receive updates when the full CSC Scholarship Agent workspace
              opens, or jump straight into the interactive preview above.
            </p>

            {/* Interactive Email CTA Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label className="relative flex-1">
                <span className="sr-only">Email address for early access updates</span>
                <Mail
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your academic email..."
                  aria-invalid={status === 'error'}
                  className="min-h-[50px] w-full rounded-full border border-slate-400/25 bg-[#040915] pr-4 pl-11 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 text-sm font-semibold text-[#02050E] transition-all hover:bg-[#7DD3FC]"
              >
                <span>Join Waitlist</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </form>

            <div aria-live="polite" className="mt-3 min-h-[22px] text-xs">
              {status === 'error' ? (
                <p className="text-rose-400">Please enter a valid email address.</p>
              ) : status === 'submitted' ? (
                <p className="inline-flex items-center gap-1.5 text-[#34D399]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Recorded locally in this demo — no personal data was transmitted.</span>
                </p>
              ) : (
                <p className="text-[#94A3B8]">
                  Frontend demonstration only · No spam and no external data transmission.
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-center">
              <a
                href="#top"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/55 hover:text-white"
              >
                <ArrowUp className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                <span>Return to 3D Scholarship Orrery</span>
              </a>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
