import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const KINETIC_PHRASES = [
  { text: 'CHINESE GOVERNMENT SCHOLARSHIPS', accent: true },
  { text: 'TSINGHUA UNIVERSITY · BEIJING', accent: false },
  { text: 'PEKING UNIVERSITY · BEIJING', accent: false },
  { text: 'CSC TYPE A & TYPE B TRACKS', accent: true },
  { text: 'ZHEJIANG UNIVERSITY · HANGZHOU', accent: false },
  { text: 'SHANGHAI JIAO TONG UNIVERSITY', accent: false },
  { text: 'FUDAN UNIVERSITY · SHANGHAI', accent: false },
  { text: 'HARBIN INSTITUTE OF TECHNOLOGY', accent: false },
  { text: 'ENGLISH-TAUGHT MASTER’S & PHD IN CHINA', accent: true },
] as const;

function PhraseSequence({ copyId }: { copyId: string }) {
  let runningCharIndex = 0;

  return (
    <div className="flex shrink-0 items-center" aria-hidden={copyId === 'copy-b'}>
      {KINETIC_PHRASES.map((phrase, phraseIdx) => {
        const chars = Array.from(phrase.text);
        return (
          <div key={`${copyId}-${phraseIdx}`} className="flex shrink-0 items-center">
            <span
              className={`font-display text-sm font-semibold tracking-[0.14em] uppercase sm:text-base lg:text-lg ${
                phrase.accent ? 'text-[#F5C451]' : 'text-[#E2E8F0]'
              }`}
            >
              {chars.map((char, cIdx) => {
                const delayMs = (runningCharIndex * 45) % 4200;
                runningCharIndex += 1;
                return (
                  <span
                    key={`${copyId}-${phraseIdx}-${cIdx}`}
                    className="kinetic-letter"
                    style={{ animationDelay: `${delayMs}ms` }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                );
              })}
            </span>
            <span
              aria-hidden="true"
              className="mx-6 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8] sm:mx-8"
            />
          </div>
        );
      })}
    </div>
  );
}

export function KineticTickerRTL() {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Chinese scholarships and universities"
        className="border-y border-slate-400/15 bg-[#060C1B] py-4 text-[#F8FAFC]"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 text-center sm:px-6 lg:px-8">
          {KINETIC_PHRASES.map((phrase) => (
            <span
              key={phrase.text}
              className={`font-display text-xs font-semibold tracking-[0.12em] uppercase sm:text-sm ${
                phrase.accent ? 'text-[#F5C451]' : 'text-[#CBD5E1]'
              }`}
            >
              {phrase.text}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Moving Chinese scholarship and university highlights"
      className="kinetic-rtl-container relative overflow-hidden border-y border-slate-400/15 bg-[#060C1B] py-4 select-none sm:py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060C1B] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060C1B] to-transparent sm:w-28"
      />

      <p className="sr-only">
        Chinese Government Scholarships, Tsinghua University Beijing, Peking University Beijing, CSC
        Type A and Type B Tracks, Zhejiang University Hangzhou, Shanghai Jiao Tong University, Fudan
        University Shanghai, Harbin Institute of Technology, English-Taught Master’s and PhD in
        China.
      </p>

      <div className="kinetic-rtl-track items-center" aria-hidden="true">
        <PhraseSequence copyId="copy-a" />
        <PhraseSequence copyId="copy-b" />
      </div>
    </section>
  );
}
