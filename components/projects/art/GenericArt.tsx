import Image from "next/image";

export function GenericArt({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="gn-art" data-float={reducedMotion ? "off" : "on"} aria-hidden="true">
      <div className="gn-art__aura" />
      <Image
        src="/images/projects/showcase/crystal-cluster.png"
        alt=""
        width={648}
        height={868}
        className="gn-art__paint"
        sizes="220px"
      />
    </div>
  );
}
