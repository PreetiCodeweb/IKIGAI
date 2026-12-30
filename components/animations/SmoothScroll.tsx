"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWorld } from "@/components/three/WorldProvider";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const pathname = usePathname();
  const { reducedMotion, setScrollProgress } = useWorld();

  useEffect(() => {
    if (reducedMotion) {
      const onScroll = () => {
        if (pathname !== "/") {
          setScrollProgress(0);
          return;
        }
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? window.scrollY / max : 0);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    const syncLock = () => {
      if (document.documentElement.dataset.introLock === "1") lenis.stop();
      else lenis.start();
    };
    syncLock();
    const lockObserver = new MutationObserver(syncLock);
    lockObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-intro-lock"],
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      if (pathname !== "/") {
        setScrollProgress(0);
        return;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? lenis.scroll / max : 0);
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lockObserver.disconnect();
      lenis.destroy();
    };
  }, [pathname, reducedMotion, setScrollProgress]);

  return null;
}
