import { RevealBlock } from '../animations/RevealBlock';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  accentColor?: 'cyan' | 'gold' | 'violet';
}

const ACCENT_MAP = {
  cyan: 'border-[#0F5C4C]/25 bg-[#0F5C4C]/8 text-[#0F5C4C]',
  gold: 'border-[#B8422C]/25 bg-[#B8422C]/8 text-[#B8422C]',
  violet: 'border-[#D99B26]/35 bg-[#D99B26]/12 text-[#8E610B]',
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
    <RevealBlock className={`flex max-w-2xl flex-col gap-3.5 ${alignment}`}>
      <span
        className={`font-mono-meta inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.13em] uppercase ${ACCENT_MAP[accentColor]}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display text-[clamp(1.7rem,3vw,2.55rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#13201C]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-[58ch] text-[15px] leading-[1.68] text-[#3D524B] sm:text-base">
          {description}
        </p>
      ) : null}
    </RevealBlock>
  );
}
