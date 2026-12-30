import Image from "next/image";
import { homography, project, projectPath, type Point } from "@/components/projects/art/quad";

const SCREEN: Point[] = [
  { x: 256, y: 44 },
  { x: 622, y: 30 },
  { x: 640, y: 258 },
  { x: 242, y: 280 },
];

const LOCAL: Point[] = [
  { x: 0, y: 0 },
  { x: 400, y: 0 },
  { x: 400, y: 250 },
  { x: 0, y: 250 },
];

const H = homography(LOCAL, SCREEN);

function poly(points: Array<[number, number]>) {
  return points
    .map(([x, y], index) => {
      const p = project(H, x, y);
      return `${index === 0 ? "M" : "L"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    })
    .join(" ")
    .concat(" Z");
}

function ring(cx: number, cy: number, r: number, steps = 48) {
  const points: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    points.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return projectPath(H, points);
}

const chartLine: Array<[number, number]> = [
  [108, 162],
  [128, 148],
  [148, 154],
  [168, 126],
  [188, 134],
  [208, 108],
  [228, 116],
  [248, 92],
  [268, 100],
  [288, 78],
];

const chartArea: Array<[number, number]> = [...chartLine, [288, 178], [108, 178]];

function LedgerDashboard() {
  const sidebarIcons = [42, 70, 98, 126, 154, 182];
  const gridYs = [86, 110, 134, 158];
  const railBars = [168, 186, 204];

  return (
    <svg className="lm-art__screen" viewBox="0 0 864 576" aria-hidden="true">
      <defs>
        <linearGradient id="lm-screen-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a2c88" />
          <stop offset="48%" stopColor="#341e6c" />
          <stop offset="100%" stopColor="#221448" />
        </linearGradient>
        <linearGradient id="lm-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(232, 206, 255, 0.86)" />
          <stop offset="100%" stopColor="rgba(176, 140, 255, 0.08)" />
        </linearGradient>
        <linearGradient id="lm-donut" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0dcff" />
          <stop offset="100%" stopColor="#b48cff" />
        </linearGradient>
        <filter id="lm-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="lm-screen-clip">
          <polygon points={SCREEN.map((p) => `${p.x},${p.y}`).join(" ")} />
        </clipPath>
      </defs>
      <g clipPath="url(#lm-screen-clip)">
        <polygon points={SCREEN.map((p) => `${p.x},${p.y}`).join(" ")} fill="url(#lm-screen-bg)" />
        <path d={poly([[0, 0], [400, 0], [400, 250], [0, 250]])} fill="rgba(186, 146, 255, 0.08)" />
        <path d={poly([[0, 0], [78, 0], [78, 250], [0, 250]])} fill="#1c1240" />
        <path d={poly([[78, 0], [80, 0], [80, 250], [78, 250]])} fill="rgba(214, 186, 255, 0.34)" />
        <path d={poly([[14, 14], [36, 14], [36, 30], [14, 30]])} fill="rgba(214, 176, 255, 0.88)" />
        {sidebarIcons.map((y, index) => (
          <g key={y}>
            <path
              d={poly([
                [16, y],
                [28, y],
                [28, y + 12],
                [16, y + 12],
              ])}
              fill={index === 0 ? "rgba(214, 176, 255, 0.82)" : "rgba(186, 154, 240, 0.38)"}
            />
            <path
              d={projectPath(H, [
                [34, y + 6],
                [62, y + 6],
              ])}
              fill="none"
              stroke={index === 0 ? "rgba(236, 220, 255, 0.78)" : "rgba(214, 196, 255, 0.42)"}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        ))}
        <path
          d={projectPath(H, [
            [96, 26],
            [248, 26],
          ])}
          fill="none"
          stroke="rgba(230, 214, 255, 0.42)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path d={poly([[258, 18], [292, 18], [292, 32], [258, 32]])} fill="rgba(186, 146, 255, 0.28)" />
        {gridYs.map((y) => (
          <path
            key={y}
            d={projectPath(H, [
              [100, y],
              [300, y],
            ])}
            fill="none"
            stroke="rgba(198, 176, 240, 0.18)"
            strokeWidth="1"
          />
        ))}
        <path d={poly(chartArea)} fill="url(#lm-chart-fill)" />
        <path
          d={projectPath(H, chartLine)}
          fill="none"
          stroke="#f7eeff"
          strokeWidth="3.1"
          strokeLinejoin="round"
          strokeLinecap="round"
          filter="url(#lm-glow)"
        />
        {chartLine.map(([x, y]) => {
          const p = project(H, x, y);
          return <circle key={`${x}-${y}`} cx={p.x} cy={p.y} r="2.4" fill="#fff6ff" />;
        })}
        <path d={ring(342, 88, 38)} fill="none" stroke="rgba(168, 132, 230, 0.28)" strokeWidth="12" />
        <path
          d={ring(342, 88, 38)}
          fill="none"
          stroke="url(#lm-donut)"
          strokeWidth="12"
          strokeDasharray="92 168"
          strokeLinecap="round"
          filter="url(#lm-glow)"
        />
        <path d={ring(342, 88, 22)} fill="none" stroke="rgba(236, 220, 255, 0.42)" strokeWidth="1.6" />
        <path d={ring(342, 88, 10)} fill="rgba(232, 214, 255, 0.22)" />
        {railBars.map((y, i) => (
          <path
            key={y}
            d={poly([
              [314, y],
              [372, y],
              [372, y + 10],
              [314, y + 10],
            ])}
            fill={i === 1 ? "rgba(206, 168, 255, 0.7)" : "rgba(186, 146, 255, 0.34)"}
          />
        ))}
        <path d={poly([[100, 196], [168, 196], [168, 228], [100, 228]])} fill="rgba(186, 146, 255, 0.16)" />
        <path d={poly([[180, 196], [248, 196], [248, 228], [180, 228]])} fill="rgba(186, 146, 255, 0.12)" />
        <path
          d={projectPath(H, [
            [110, 214],
            [156, 206],
            [168, 210],
          ])}
          fill="none"
          stroke="rgba(232, 214, 255, 0.7)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function LedgerMindArt({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="lm-art" data-float={reducedMotion ? "off" : "on"} aria-hidden="true">
      <div className="lm-art__aura" />
      <div className="lm-art__scene">
        <Image
          src="/images/projects/showcase/ledgermind.png"
          alt=""
          width={864}
          height={576}
          className="lm-art__paint"
          sizes="(max-width: 959px) 92vw, 520px"
          loading="eager"
        />
        <LedgerDashboard />
      </div>
    </div>
  );
}
