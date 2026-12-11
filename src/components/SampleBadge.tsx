export function SampleBadge({ label = 'Sample Workspace Preview' }: { label?: string }) {
  return (
    <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/35 bg-[#F5C451]/10 px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-[#F5C451]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451]" aria-hidden="true" />
      {label}
    </span>
  );
}
