export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="#0D241F" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        stroke="#EAB348"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <circle
        cx="32"
        cy="32"
        r="19"
        stroke="#2F9E85"
        strokeOpacity="0.45"
        strokeWidth="1.3"
        strokeDasharray="3.5 3.5"
      />
      <path
        d="M32 14L36.2 27.8L50 32L36.2 36.2L32 50L27.8 36.2L14 32L27.8 27.8L32 14Z"
        fill="#EAB348"
      />
      <circle cx="32" cy="32" r="4" fill="#B8422C" />
    </svg>
  );
}
