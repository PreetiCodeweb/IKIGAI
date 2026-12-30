"use client";

const PETALS = [
  { left: "8%", top: "18%", delay: "0s", duration: "14s", size: 11 },
  { left: "22%", top: "62%", delay: "2.1s", duration: "16s", size: 9 },
  { left: "48%", top: "12%", delay: "1.2s", duration: "15s", size: 10 },
  { left: "71%", top: "38%", delay: "3s", duration: "17s", size: 12 },
  { left: "86%", top: "70%", delay: "0.6s", duration: "15.5s", size: 9 },
  { left: "14%", top: "84%", delay: "1.8s", duration: "16.4s", size: 10 },
];

export function JourneyDecor({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className={reducedMotion ? "journey-decor is-reduced" : "journey-decor"} aria-hidden="true">
      <div className="journey-haze" />
      <div className="journey-sparkles" />
      <div className="journey-petals">
        {PETALS.map((petal, index) => (
          <span
            key={index}
            className="journey-petal"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size * 0.62,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}
