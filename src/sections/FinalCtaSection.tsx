import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, CheckCircle2, Mail } from 'lucide-react';
import { RevealBlock } from '../animations/RevealBlock';
import { TypewriterText } from '../animations/TypewriterText';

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
      className="relative bg-[#F2ECE1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="relative overflow-hidden rounded-[28px] bg-[#0D241F] px-6 py-12 text-center text-[#FAF7F2] shadow-[0_24px_64px_rgba(13,36,31,0.28)] sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="mx-auto mb-6 h-0.5 w-16 rounded-full bg-gradient-to-r from-[#2F9E85] to-[#EAB348]"
            />

            <p className="font-mono-meta text-[11px] font-medium tracking-[0.16em] text-[#F3C15A] uppercase">
              Early Access · ScholarshipFlow AI
            </p>

            <h2 className="font-display mx-auto mt-4 min-h-[2.4em] max-w-2xl text-[clamp(1.75rem,3.2vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#FAF7F2] [text-wrap:balance]">
              <TypewriterText
                phrases={['Ready to map your study abroad path?']}
                mode="once"
                typingSpeedMs={38}
                caretClassName="bg-[#EAB348]"
              />
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-[1.7] text-[#C8D8D2] sm:text-base">
              Join early access for launch updates, or explore the interactive workspace above.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label className="relative flex-1">
                <span className="sr-only">Email address for early access updates</span>
                <Mail
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#9EB5AD]"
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
                  className="min-h-[50px] w-full rounded-full border border-[#FAF7F2]/25 bg-[#081714] pr-4 pl-11 text-sm text-[#FAF7F2] placeholder:text-[#8DA59D] focus:border-[#EAB348] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#EAB348] px-6 text-sm font-semibold text-[#0D241F] transition-all hover:bg-[#F4C462]"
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
                <p className="text-amber-300">Please enter a valid email address.</p>
              ) : status === 'submitted' ? (
                <p className="inline-flex items-center gap-1.5 text-[#4FD1A5]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Recorded locally in this demo — no personal data was transmitted.</span>
                </p>
              ) : (
                <p className="text-[#9EB5AD]">
                  Frontend demonstration only · No spam and no external data transmission.
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-center">
              <a
                href="#top"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#FAF7F2]/20 bg-[#FAF7F2]/8 px-5 text-xs font-medium text-[#E4EDE9] transition-colors hover:border-[#EAB348]/60 hover:text-white"
              >
                <ArrowUp className="h-3.5 w-3.5 text-[#EAB348]" aria-hidden="true" />
                <span>Back to Top</span>
              </a>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
