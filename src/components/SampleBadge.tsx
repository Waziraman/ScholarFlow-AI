interface SampleBadgeProps {
  label?: string;
}

export function SampleBadge({ label = 'Sample Workspace Data' }: SampleBadgeProps) {
  return (
    <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-full border border-[#B8422C]/25 bg-[#B8422C]/8 px-2.5 py-1 text-[11px] font-medium text-[#9A3320]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#B8422C]" aria-hidden="true" />
      {label}
    </span>
  );
}
