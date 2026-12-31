"use client";

import { usePathname } from "next/navigation";
import { WorldProvider } from "@/components/three/WorldProvider";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { SiteNav } from "@/components/navigation/SiteNav";
import { Footer } from "@/components/navigation/Footer";
import { PageTransition } from "@/components/animations/PageTransition";
import { CinematicBackdrop } from "@/components/cinematic/CinematicBackdrop";
import { IkigaiIntro } from "@/components/intro/IkigaiIntro";
import { AmbientAudioProvider } from "@/components/audio/AmbientAudio";

export function ClientWorld({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideFooter =
    pathname === "/about" ||
    pathname === "/projects" ||
    pathname === "/research" ||
    pathname === "/contact" ||
    pathname === "/journey";

  return (
    <WorldProvider>
      <AmbientAudioProvider>
        <SmoothScroll />
        <CinematicBackdrop />
        <IkigaiIntro />
        <SiteNav />
        <div className="relative z-10 flex min-h-screen flex-col">
          <PageTransition>
            <div className="flex-1">{children}</div>
          </PageTransition>
          {hideFooter ? null : <Footer />}
        </div>
      </AmbientAudioProvider>
    </WorldProvider>
  );
}
