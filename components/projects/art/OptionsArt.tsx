import Image from "next/image";

export function OptionsArt({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="op-art" data-float={reducedMotion ? "off" : "on"} aria-hidden="true">
      <div className="op-art__aura" />
      <Image
        src="/images/projects/showcase/options.png"
        alt=""
        width={979}
        height={642}
        className="op-art__paint"
        sizes="(max-width: 959px) 92vw, 500px"
      />
    </div>
  );
}
