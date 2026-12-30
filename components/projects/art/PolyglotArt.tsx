import Image from "next/image";
import { homography, projectPath, type Point } from "@/components/projects/art/quad";

const BOOK = { w: 1074, h: 481 };

const LEFT_PAGE: Point[] = [
  { x: 338, y: 30 },
  { x: 528, y: 26 },
  { x: 540, y: 268 },
  { x: 278, y: 250 },
];

const RIGHT_PAGE: Point[] = [
  { x: 546, y: 26 },
  { x: 768, y: 30 },
  { x: 816, y: 252 },
  { x: 548, y: 268 },
];

const LOCAL: Point[] = [
  { x: 0, y: 0 },
  { x: 400, y: 0 },
  { x: 400, y: 250 },
  { x: 0, y: 250 },
];

const LEFT_H = homography(LOCAL, LEFT_PAGE);
const RIGHT_H = homography(LOCAL, RIGHT_PAGE);

function pagePoly(page: Point[]) {
  return page.map((p) => `${p.x},${p.y}`).join(" ");
}

function manuscriptLine(H: number[], y: number, start: number, length: number, wobble: number) {
  const points: Array<[number, number]> = [];
  const steps = 14;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const x = start + length * t;
    const wave =
      Math.sin(t * Math.PI * 1.35 + y * 0.13) * (wobble * 0.42) +
      Math.sin(t * 6.2 + start * 0.08) * (wobble * 0.28) +
      Math.cos(t * 9.4 + y) * (wobble * 0.12);
    points.push([x, y + wave]);
  }
  return projectPath(H, points);
}

function manuscriptWords(H: number[], y: number, seed: number) {
  const strokes: Array<{ start: number; length: number; wobble: number }> = [];
  let x = 34 + (seed % 10);
  let i = 0;
  while (x < 348) {
    const length = 22 + ((seed * 5 + i * 11 + y) % 28);
    if (x + length > 362) break;
    strokes.push({
      start: x,
      length,
      wobble: 2.4 + ((i + seed) % 3) * 0.55,
    });
    x += length + 8 + ((i + seed) % 5);
    i += 1;
  }
  return strokes;
}

function ManuscriptPage({
  page,
  H,
  seed,
}: {
  page: Point[];
  H: number[];
  seed: number;
}) {
  const clipId = `pg-page-clip-${seed}`;
  const rows = Array.from({ length: 13 }, (_, index) => 24 + index * 16);

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <polygon points={pagePoly(page)} />
        </clipPath>
        <filter id={`${clipId}-soften`} x="-8%" y="-8%" width="116%" height="116%">
          <feGaussianBlur stdDeviation="1.15" />
        </filter>
      </defs>
      <polygon
        points={pagePoly(page)}
        fill="rgba(252, 236, 226, 0.7)"
        filter={`url(#${clipId}-soften)`}
      />
      <g clipPath={`url(#${clipId})`}>
        {rows.map((y) =>
          manuscriptWords(H, y, seed + y).map((stroke, index) => (
            <path
              key={`${seed}-${y}-${index}`}
              d={manuscriptLine(H, y, stroke.start, stroke.length, stroke.wobble)}
              fill="none"
              stroke="rgba(78, 46, 64, 0.58)"
              strokeWidth="1.45"
              strokeLinecap="round"
            />
          )),
        )}
      </g>
    </g>
  );
}

function PolyglotGlobe({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="pg-globe" data-spin={reducedMotion ? "off" : "on"}>
      <span className="pg-globe__halo" />
      <Image
        src="/images/projects/showcase/polyglot-globe.png"
        alt=""
        width={542}
        height={540}
        className="pg-globe__paint"
        sizes="240px"
      />
    </div>
  );
}

export function PolyglotArt({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="pg-art" data-float={reducedMotion ? "off" : "on"} aria-hidden="true">
      <div className="pg-art__aura" />
      <PolyglotGlobe reducedMotion={reducedMotion} />
      <div className="pg-orbit">
        <div className="pg-orbit__spin" data-spin={reducedMotion ? "off" : "on"}>
          <span className="pg-chip pg-chip--wen">文</span>
          <span className="pg-chip pg-chip--han">한</span>
          <span className="pg-chip pg-chip--yeok">번역</span>
          <span className="pg-chip pg-chip--a">अ</span>
          <span className="pg-chip pg-chip--globe">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <ellipse cx="12" cy="12" rx="3.4" ry="8.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M4 12h16M6.2 8h11.6M6.2 16h11.6" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </div>
      </div>
      <div className="pg-art__book">
        <Image
          src="/images/projects/showcase/polyglot-book.png"
          alt=""
          width={BOOK.w}
          height={BOOK.h}
          className="pg-art__paint"
          sizes="(max-width: 959px) 92vw, 520px"
        />
        <svg className="pg-art__manuscript" viewBox={`0 0 ${BOOK.w} ${BOOK.h}`} aria-hidden="true">
          <ManuscriptPage page={LEFT_PAGE} H={LEFT_H} seed={2} />
          <ManuscriptPage page={RIGHT_PAGE} H={RIGHT_H} seed={5} />
        </svg>
      </div>
    </div>
  );
}
