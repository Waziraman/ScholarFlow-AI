export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="#060D1D" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#38BDF8"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* Concentric orbital rings inspired by NASA Eyes */}
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="#38BDF8"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="23"
        ry="10"
        transform="rotate(-26 32 32)"
        stroke="#38BDF8"
        strokeOpacity="0.82"
        strokeWidth="1.6"
      />
      <circle cx="32" cy="32" r="5.5" fill="#F5C451" />
      <circle cx="51" cy="23" r="2.6" fill="#38BDF8" />
    </svg>
  );
}
