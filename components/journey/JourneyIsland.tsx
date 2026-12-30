export function JourneyIsland({ variant = 0 }: { variant?: number }) {
  const uid = `island-${variant}`;
  return (
    <svg className="journey-island__art" viewBox="0 0 280 168" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-rock`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe4ff" />
          <stop offset="32%" stopColor="#b79ad4" />
          <stop offset="100%" stopColor="#6a5688" />
        </linearGradient>
        <linearGradient id={`${uid}-grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffeaf4" />
          <stop offset="100%" stopColor="#d4a8d8" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="20%" r="70%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <ellipse cx="140" cy="150" rx="78" ry="10" fill="rgba(90,64,130,0.16)" />
      <path
        d="M34 64c16-24 54-38 106-38s90 14 108 38c10 12 6 24-8 30-8 20-22 42-38 60-8 18-18 28-28 34-12 8-22 10-34 10s-24-4-36-12c-12-8-22-20-30-36-16-18-30-40-38-58-14-6-16-18-2-28Z"
        fill={`url(#${uid}-rock)`}
      />
      <path d="M78 92 96 148 118 104Z" fill="#8d78ad" opacity="0.55" />
      <path d="M168 96 154 150 188 108Z" fill="#6f5b90" opacity="0.45" />
      <path
        d="M50 66c22-16 56-26 90-26s70 10 92 26c-10 12-30 20-92 20s-80-8-90-20Z"
        fill={`url(#${uid}-grass)`}
      />
      <ellipse cx="140" cy="58" rx="94" ry="16" fill={`url(#${uid}-glow)`} />
      <path d="M74 98c10 20 20 36 34 50" stroke="rgba(255,255,255,0.32)" strokeWidth="3" fill="none" />
      <path d="M204 100c-10 18-22 34-34 48" stroke="rgba(70,50,100,0.22)" strokeWidth="4" fill="none" />
      <circle cx="86" cy="58" r="7" fill="#f4b6d0" />
      <circle cx="98" cy="54" r="5" fill="#ffd0e4" />
      <circle cx="188" cy="56" r="6" fill="#f2a8c6" />
      <circle cx="176" cy="52" r="4.5" fill="#ffe0ee" />
      <circle cx="150" cy="50" r="3.5" fill="#fff" opacity="0.7" />
    </svg>
  );
}
