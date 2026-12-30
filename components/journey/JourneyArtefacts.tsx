import type { JourneyArtefactKind } from "@/lib/data/journey";

export function JourneyArtefact({ kind }: { kind: JourneyArtefactKind }) {
  if (kind === "palette") return <PaletteArtefact />;
  if (kind === "trophy") return <TrophyArtefact />;
  if (kind === "code") return <CodeArtefact />;
  if (kind === "crystal") return <CrystalArtefact />;
  return <PortalArtefact />;
}

function PaletteArtefact() {
  return (
    <svg className="journey-artefact journey-artefact--palette" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="ja-book-lilac" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8eeff" />
          <stop offset="100%" stopColor="#a57dcc" />
        </linearGradient>
        <linearGradient id="ja-book-rose" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4ea" />
          <stop offset="100%" stopColor="#e3b3cc" />
        </linearGradient>
        <linearGradient id="ja-book-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f6e2b8" />
          <stop offset="100%" stopColor="#d7b07a" />
        </linearGradient>
        <radialGradient id="ja-wood" cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#fff8f0" />
          <stop offset="100%" stopColor="#e2c09a" />
        </radialGradient>
        <filter id="ja-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#6d4d96" floodOpacity="0.28" />
        </filter>
      </defs>
      <ellipse cx="100" cy="168" rx="52" ry="9" fill="rgba(90,64,130,0.16)" />
      <g filter="url(#ja-soft)">
        <rect x="46" y="128" width="92" height="16" rx="3" fill="url(#ja-book-lilac)" />
        <rect x="50" y="114" width="88" height="16" rx="3" fill="url(#ja-book-rose)" />
        <rect x="48" y="100" width="90" height="16" rx="3" fill="url(#ja-book-gold)" />
        <rect x="54" y="104" width="6" height="10" rx="1" fill="#fff8ea" opacity="0.7" />
      </g>
      <g className="journey-artefact__bob">
        <ellipse cx="112" cy="86" rx="42" ry="34" fill="url(#ja-wood)" />
        <ellipse cx="112" cy="86" rx="42" ry="34" fill="none" stroke="#f3e0c8" strokeWidth="2" />
        <circle cx="92" cy="76" r="7" fill="#e38bb0" />
        <circle cx="112" cy="66" r="7" fill="#8f78d8" />
        <circle cx="132" cy="78" r="7" fill="#7eb6d9" />
        <circle cx="104" cy="92" r="7" fill="#f0c36a" />
        <circle cx="126" cy="96" r="6" fill="#7dcea0" />
        <ellipse cx="136" cy="94" rx="8" ry="10" fill="#f7ead8" />
        <g className="journey-artefact__brush">
          <rect x="146" y="38" width="6" height="54" rx="3" transform="rotate(26 149 65)" fill="#8a6244" />
          <ellipse cx="162" cy="36" rx="8" ry="6" transform="rotate(26 162 36)" fill="#d9a9be" />
        </g>
      </g>
    </svg>
  );
}

function TrophyArtefact() {
  return (
    <svg className="journey-artefact journey-artefact--trophy" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="ja-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6d0" />
          <stop offset="42%" stopColor="#f0c36a" />
          <stop offset="100%" stopColor="#c48a2a" />
        </linearGradient>
        <linearGradient id="ja-gold-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8b84a" />
          <stop offset="100%" stopColor="#9a6a1e" />
        </linearGradient>
        <linearGradient id="ja-tbook" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e9ff" />
          <stop offset="100%" stopColor="#9b78c4" />
        </linearGradient>
        <filter id="ja-shine">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#c48a2a" floodOpacity="0.35" />
        </filter>
      </defs>
      <ellipse cx="100" cy="170" rx="54" ry="9" fill="rgba(90,64,130,0.16)" />
      <rect x="38" y="138" width="78" height="14" rx="3" fill="url(#ja-tbook)" />
      <rect x="44" y="126" width="72" height="13" rx="3" fill="#c9b6e8" />
      <g className="journey-artefact__bob" filter="url(#ja-shine)">
        <path d="M68 46h64c0 32-12 52-32 56-20-4-32-24-32-56Z" fill="url(#ja-gold)" />
        <path d="M68 54c-18 2-26 18-16 30 7 8 18 8 24 2" fill="none" stroke="url(#ja-gold-dark)" strokeWidth="7" />
        <path d="M132 54c18 2 26 18 16 30-7 8-18 8-24 2" fill="none" stroke="url(#ja-gold-dark)" strokeWidth="7" />
        <rect x="92" y="100" width="16" height="18" rx="2" fill="#d4a24a" />
        <rect x="76" y="116" width="48" height="12" rx="3" fill="url(#ja-gold)" />
        <rect x="68" y="128" width="64" height="10" rx="3" fill="#b8862e" />
        <ellipse cx="100" cy="68" rx="12" ry="10" fill="#fff8dc" opacity="0.55" />
        <path className="journey-artefact__gleam" d="M82 54h10l-8 28h-8Z" fill="#fff" opacity="0.35" />
      </g>
    </svg>
  );
}

function CodeArtefact() {
  return (
    <svg className="journey-artefact journey-artefact--code" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="ja-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a3470" />
          <stop offset="100%" stopColor="#241833" />
        </linearGradient>
        <linearGradient id="ja-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7efff" />
          <stop offset="100%" stopColor="#b79ad8" />
        </linearGradient>
        <linearGradient id="ja-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe4ff" />
          <stop offset="100%" stopColor="#c3addd" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="170" rx="58" ry="9" fill="rgba(90,64,130,0.16)" />
      <g className="journey-artefact__bob">
        <rect x="40" y="42" width="120" height="82" rx="10" fill="url(#ja-lid)" />
        <rect x="50" y="52" width="100" height="62" rx="5" fill="url(#ja-screen)" />
        <text x="64" y="80" fill="#f0d4ff" fontSize="20" fontFamily="ui-monospace, monospace">
          {"</>"}
        </text>
        <rect className="journey-artefact__code-line" x="64" y="90" width="52" height="5" rx="2.5" fill="#9ad7ff" />
        <rect x="64" y="100" width="34" height="5" rx="2.5" fill="#f2c9d8" />
        <rect className="journey-artefact__cursor" x="102" y="99" width="3" height="8" fill="#fff" />
        <path d="M32 124h136l12 18H20Z" fill="url(#ja-base)" />
        <rect x="78" y="130" width="44" height="5" rx="2.5" fill="#8d73b0" />
      </g>
    </svg>
  );
}

function CrystalArtefact() {
  return (
    <svg className="journey-artefact journey-artefact--crystal" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="ja-crystal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#e0d0ff" />
          <stop offset="100%" stopColor="#8f74d4" />
        </linearGradient>
        <linearGradient id="ja-crystal-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4e9ff" />
          <stop offset="100%" stopColor="#7a5ea8" />
        </linearGradient>
        <radialGradient id="ja-crystal-core" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c9b6e8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="170" rx="46" ry="9" fill="rgba(90,64,130,0.18)" />
      <g className="journey-artefact__spin">
        <polygon points="100,24 140,72 122,148 78,148 60,72" fill="url(#ja-crystal)" />
        <polygon points="100,24 140,72 100,92" fill="#ffffff" opacity="0.58" />
        <polygon points="100,92 140,72 122,148" fill="url(#ja-crystal-side)" opacity="0.88" />
        <polygon points="100,92 60,72 78,148" fill="#c9b6e8" opacity="0.72" />
        <ellipse className="journey-artefact__pulse" cx="100" cy="86" rx="16" ry="22" fill="url(#ja-crystal-core)" />
        <circle cx="86" cy="64" r="5" fill="#fff" opacity="0.85" />
      </g>
    </svg>
  );
}

function PortalArtefact() {
  return (
    <svg className="journey-artefact journey-artefact--portal" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="ja-portal" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#fff8ea" />
          <stop offset="42%" stopColor="#f7cfe0" />
          <stop offset="100%" stopColor="#8f74d4" />
        </radialGradient>
        <linearGradient id="ja-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7ff" />
          <stop offset="100%" stopColor="#b79ad8" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="172" rx="54" ry="9" fill="rgba(90,64,130,0.16)" />
      <path d="M50 154V86c0-32 22-54 50-54s50 22 50 54v68" fill="none" stroke="url(#ja-arch)" strokeWidth="13" />
      <ellipse className="journey-artefact__pulse" cx="100" cy="96" rx="32" ry="46" fill="url(#ja-portal)" />
      <ellipse cx="100" cy="96" rx="16" ry="28" fill="#fff8ee" opacity="0.55" />
      <g className="journey-artefact__orbit-spin">
        <ellipse cx="100" cy="96" rx="46" ry="18" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" />
      </g>
      <rect x="44" y="148" width="112" height="12" rx="3" fill="#cbb6e4" />
      <rect x="58" y="160" width="84" height="8" rx="2" fill="#b79ad8" />
    </svg>
  );
}
