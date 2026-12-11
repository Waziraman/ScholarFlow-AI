import { RevealBlock } from '../animations/RevealBlock';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  accentColor?: 'gold' | 'jade' | 'navy' | 'cyan' | 'violet';
}

const ACCENT_MAP = {
  gold: 'border-[#F5C451]/35 bg-[#F5C451]/10 text-[#F5C451]',
  jade: 'border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]',
  navy: 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]',
  cyan: 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]',
  violet: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]',
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  accentColor = 'cyan',
}: SectionHeaderProps) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <RevealBlock className={`flex max-w-3xl flex-col gap-3.5 ${alignment}`}>
      <span
        className={`font-mono-meta inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.14em] uppercase ${ACCENT_MAP[accentColor]}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display text-[clamp(1.75rem,2.9vw,2.55rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-[62ch] text-[15px] leading-[1.7] text-[#94A3B8] sm:text-base">
          {description}
        </p>
      ) : null}
    </RevealBlock>
  );
}
