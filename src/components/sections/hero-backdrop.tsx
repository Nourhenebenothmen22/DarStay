export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden print:hidden forced-colors:hidden"
    >
      {/* Layer 3: plaster grain */}
      <div className="hero-grain absolute inset-0 opacity-[0.035]" />

      {/* Layer 1: arch line art */}
      <svg
        className="absolute -right-[6%] top-[2%] h-[112%] w-[min(72rem,95vw)] text-forest opacity-[0.07] lg:right-[2%] lg:w-[58%]"
        viewBox="0 0 800 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="hero-arch-draw">
          <path
            d="M250 860 L250 320 A190 190 0 0 1 630 320 L630 860"
            stroke="currentColor"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            style={{ ["--dash" as string]: 1800 }}
          />
          <path
            className="hero-arch-extra"
            d="M330 860 L330 390 A110 110 0 0 1 550 390 L550 860"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            style={{ ["--dash" as string]: 1200 }}
          />
          <path
            className="hero-arch-extra"
            d="M120 860 L120 250 A320 320 0 0 1 760 250 L760 860"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            style={{ ["--dash" as string]: 2400 }}
          />
        </g>
      </svg>

      {/* Layer 2: light play (hidden on mobile) */}
      <svg
        className="absolute inset-0 hidden h-full w-full md:block"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="hero-light-a">
          <polygon points="560,40 700,20 620,420 480,440" fill="var(--ds-ivory-dim)" opacity="0.035" />
          <polygon points="760,120 860,100 800,500 700,520" fill="var(--ds-terracotta)" opacity="0.03" />
        </g>
        <g className="hero-light-b">
          <polygon points="180,520 320,500 260,780 120,800" fill="var(--ds-ivory-dim)" opacity="0.03" />
          <polygon points="980,260 1080,245 1040,560 940,575" fill="var(--ds-terracotta)" opacity="0.025" />
        </g>
      </svg>
    </div>
  );
}
