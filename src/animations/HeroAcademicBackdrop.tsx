interface EmberParticle {
  id: number;
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
  tone: 'gold' | 'cyan';
}

const HERO_EMBERS: EmberParticle[] = [
  { id: 1, left: '54%', top: '76%', size: '3px', delay: '0s', duration: '8.5s', tone: 'gold' },
  { id: 2, left: '63%', top: '62%', size: '2.5px', delay: '1.6s', duration: '9.8s', tone: 'cyan' },
  { id: 3, left: '72%', top: '81%', size: '3px', delay: '3.1s', duration: '10.2s', tone: 'gold' },
  { id: 4, left: '81%', top: '68%', size: '2px', delay: '0.8s', duration: '7.9s', tone: 'cyan' },
  { id: 5, left: '89%', top: '74%', size: '3px', delay: '2.4s', duration: '9.4s', tone: 'gold' },
  { id: 6, left: '68%', top: '34%', size: '2px', delay: '4.1s', duration: '11s', tone: 'cyan' },
  { id: 7, left: '77%', top: '28%', size: '2.5px', delay: '2.9s', duration: '9.1s', tone: 'gold' },
  { id: 8, left: '92%', top: '42%', size: '2px', delay: '1.1s', duration: '10.6s', tone: 'cyan' },
];

export function HeroAcademicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#03050C]"
    >
      {/* Seamless 3-scene academic visual reel (GPU Ken Burns + crossfade) */}
      <div className="absolute inset-0 opacity-44">
        <div className="hero-reel-layer animate-hero-reel-1 z-0">
          <img
            src="/images/china-campus-twilight.jpg"
            alt=""
            decoding="async"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="hero-reel-layer animate-hero-reel-2 z-[1]">
          <img
            src="/images/china-students-scholars.jpg"
            alt=""
            decoding="async"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="hero-reel-layer animate-hero-reel-3 z-[2]">
          <img
            src="/images/atlas-route-map.jpg"
            alt=""
            decoding="async"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Subtle architectural / academic warm & cyan light motes (positioned clear of headline text) */}
      <div className="absolute inset-0 z-[3] hidden sm:block">
        {HERO_EMBERS.map((ember) => (
          <span
            key={ember.id}
            style={{
              left: ember.left,
              top: ember.top,
              width: ember.size,
              height: ember.size,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            }}
            className={`hero-ember absolute rounded-full ${
              ember.tone === 'gold'
                ? 'bg-[#F5C451] shadow-[0_0_10px_rgba(245,196,81,0.65)]'
                : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.6)]'
            }`}
          />
        ))}
      </div>

      {/* Delicate global scholarship meridian arc */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="absolute inset-0 z-[3] h-full w-full opacity-35"
        fill="none"
      >
        <path
          d="M-60 560 C 320 340, 820 260, 1490 410"
          stroke="url(#hero-arc-cyan)"
          strokeWidth="1.25"
          strokeDasharray="5 7"
        />
        <path
          d="M420 740 C 740 420, 1080 240, 1480 140"
          stroke="url(#hero-arc-gold)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="hero-arc-cyan" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-arc-gold" x1="420" y1="740" x2="1480" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C451" stopOpacity="0" />
            <stop offset="55%" stopColor="#F5C451" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#F5C451" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Directional obsidian scrim guaranteeing high contrast for Hero headline & CTAs */}
      <div
        className="absolute inset-0 z-[4]"
        style={{
          background:
            'linear-gradient(90deg, rgba(3,5,12,0.92) 0%, rgba(3,5,12,0.78) 48%, rgba(3,5,12,0.58) 100%)',
        }}
      />

      {/* Top & bottom vertical feathering so the animation stays strictly within the Hero section */}
      <div
        className="absolute inset-0 z-[5]"
        style={{
          background:
            'linear-gradient(180deg, rgba(3,5,12,0.85) 0%, rgba(3,5,12,0) 18%, rgba(3,5,12,0) 74%, #03050C 100%)',
        }}
      />
    </div>
  );
}
