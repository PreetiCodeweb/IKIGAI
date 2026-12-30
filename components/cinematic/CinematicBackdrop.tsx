"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

function scenesForPath(pathname: string) {
  if (pathname === "/") {
    return { light: "/assets/home-cinematic-hero.jpg", dusk: "/assets/home-cinematic-dusk.jpg" };
  }
  if (pathname === "/about") {
    return { light: "/assets/about-cinematic.jpg", dusk: "/assets/about-cinematic-dusk.jpg" };
  }
  if (pathname === "/research") {
    return { light: "/assets/research-cinematic.jpg", dusk: "/assets/research-cinematic-dusk.jpg" };
  }
  if (pathname === "/contact") {
    return { light: "/assets/contact-cinematic.jpg", dusk: "/assets/contact-cinematic-dusk.jpg" };
  }
  if (pathname.startsWith("/projects")) {
    return { light: "/assets/projects-hero-sky.jpg", dusk: "/assets/projects-cinematic-dusk.jpg" };
  }
  if (pathname === "/journey") {
    return { light: "/assets/journey-sky.jpg", dusk: "/assets/journey-cinematic-dusk.jpg" };
  }
  return { light: "/assets/inner-cinematic-sky.jpg", dusk: "/assets/inner-cinematic-dusk.jpg" };
}

export function CinematicBackdrop() {
  const pathname = usePathname();

  if (pathname === "/projects") return null;

  const scenes = scenesForPath(pathname);
  const home = pathname === "/";
  const scene =
    pathname === "/about"
      ? "about"
      : pathname === "/research"
        ? "research"
      : pathname === "/contact"
        ? "contact"
        : pathname === "/journey"
          ? "journey"
          : home
            ? "home"
            : "page";

  return (
    <div className="cinematic-world" data-scene={scene} aria-hidden="true">
      <Image
        src={scenes.light}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={scene === "about" || scene === "journey" ? 90 : 75}
        className="cinematic-world__image cinematic-world__image--light"
      />
      <Image
        src={scenes.dusk}
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        quality={scene === "about" || scene === "journey" ? 90 : 75}
        className="cinematic-world__image cinematic-world__image--dusk"
      />
      <div className="cinematic-world__veil" />
      <div className="cinematic-world__sparkles" />
    </div>
  );
}
