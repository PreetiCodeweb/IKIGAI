"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useAmbientAudio } from "@/components/audio/AmbientAudio";
import { IkigaiAtmosphere } from "@/components/intro/IkigaiAtmosphere";
import { IkigaiPortal } from "@/components/intro/IkigaiPortal";
import {
  IKIGAI_REPLAY_EVENT,
  clearReplayQuery,
  lockIntroScroll,
  markIkigaiIntroSeen,
  prefersReducedMotion,
  setIkigaiDocumentState,
  shouldPlayIkigaiIntro,
  unlockIntroScroll,
} from "@/lib/intro/ikigai";

const JP_CHARS = ["生", "き", "が", "い"] as const;
const QUOTES = ["Find your purpose.", "Follow your curiosity.", "Create your universe."] as const;

type IntroMode = "hidden" | "play" | "reduced";

function subscribeIntro(onStoreChange: () => void) {
  window.addEventListener(IKIGAI_REPLAY_EVENT, onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener(IKIGAI_REPLAY_EVENT, onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function getIntroIntent(pathname: string): IntroMode {
  if (!shouldPlayIkigaiIntro(pathname)) return "hidden";
  return prefersReducedMotion() ? "reduced" : "play";
}

export function IkigaiIntro() {
  const pathname = usePathname();
  const { chooseSound, setScene, setIntroWaiting } = useAmbientAudio();
  const rootRef = useRef<HTMLDivElement>(null);
  const gatherRef = useRef(0);
  const orbitRef = useRef(0);
  const portalRef = useRef(0);
  const travelRef = useRef(0);
  const finishingRef = useRef(false);
  const [dismissed, setDismissed] = useState(false);
  const [started, setStarted] = useState(false);
  const intent = useSyncExternalStore(
    subscribeIntro,
    () => getIntroIntent(pathname),
    () => "hidden" as const,
  );
  const mode: IntroMode = dismissed ? "hidden" : intent;
  const waiting = mode !== "hidden" && !started;

  const finish = useCallback(
    (immediate = false) => {
      if (finishingRef.current && !immediate) return;
      finishingRef.current = true;
      markIkigaiIntroSeen();
      clearReplayQuery();
      setIkigaiDocumentState("done");
      unlockIntroScroll();
      gatherRef.current = 0;
      orbitRef.current = 0;
      portalRef.current = 0;
      travelRef.current = 0;
      setIntroWaiting(false);
      setScene("site");
      setStarted(false);
      setDismissed(true);
    },
    [setIntroWaiting, setScene],
  );

  const begin = useCallback(
    (withSound: boolean) => {
      chooseSound(withSound);
      setIntroWaiting(false);
      setScene("intro");
      setStarted(true);
    },
    [chooseSound, setIntroWaiting, setScene],
  );

  useLayoutEffect(() => {
    if (mode === "hidden") {
      if (pathname !== "/" || !shouldPlayIkigaiIntro(pathname)) {
        setIkigaiDocumentState("done");
        unlockIntroScroll();
      }
      setIntroWaiting(false);
      setScene("site");
      return;
    }
    finishingRef.current = false;
    gatherRef.current = 0;
    orbitRef.current = 0;
    portalRef.current = 0;
    travelRef.current = 0;
    lockIntroScroll();
    window.scrollTo(0, 0);
    setIkigaiDocumentState("ready");
    setScene("intro");
    setIntroWaiting(true);
  }, [mode, pathname, setIntroWaiting, setScene]);

  useEffect(() => {
    const onReplay = () => {
      finishingRef.current = false;
      setStarted(false);
      setDismissed(false);
    };
    window.addEventListener(IKIGAI_REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(IKIGAI_REPLAY_EVENT, onReplay);
  }, []);

  useEffect(() => {
    if (mode === "hidden") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, finish]);

  useEffect(() => {
    return () => {
      unlockIntroScroll();
    };
  }, []);

  useGSAP(
    () => {
      if (mode === "hidden" || !started || !rootRef.current) return;

      if (mode === "reduced") {
        const tl = gsap.timeline({
          onComplete: () => finish(),
        });
        tl.fromTo(rootRef.current, { autoAlpha: 1 }, { autoAlpha: 1, duration: 0.18 }).to(
          rootRef.current,
          { autoAlpha: 0, duration: 0.55, ease: "power1.out" },
        );
        return () => {
          tl.kill();
        };
      }

      const root = rootRef.current;
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => finish(),
      });
      gsap.set(root, { autoAlpha: 1, "--portal-hole": "0vmax" });
      gsap.set(".ikigai-intro__jp span", { autoAlpha: 0, y: 14, filter: "blur(8px)" });
      gsap.set(".ikigai-intro__title, .ikigai-intro__reason", {
        autoAlpha: 0,
        y: 12,
      });
      gsap.set(".ikigai-intro__name", {
        autoAlpha: 0,
        xPercent: -50,
        yPercent: -50,
        y: 12,
      });
      gsap.set(".ikigai-intro__quote span", {
        clipPath: "inset(0 100% 0 0)",
        autoAlpha: 0.2,
      });
      gsap.set(".ikigai-intro__copy", { autoAlpha: 1, scale: 1 });

      tl.to(".ikigai-intro__moon", { autoAlpha: 0.9, duration: 1.8, ease: "sine.out" }, 0.12)
        .to(
          ".ikigai-intro__jp span",
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.7,
            stagger: 0.14,
          },
          1.9,
        )
        .to(".ikigai-intro__title", { autoAlpha: 1, y: 0, duration: 0.7 }, 2.85)
        .to(".ikigai-intro__reason", { autoAlpha: 1, y: 0, duration: 0.65 }, 3.5)
        .to(
          ".ikigai-intro__quote span",
          {
            clipPath: "inset(0 0% 0 0)",
            autoAlpha: 1,
            duration: 0.85,
            stagger: 0.72,
            ease: "power1.inOut",
          },
          4.35,
        )
        .to(portalRef, { current: 1, duration: 2.3, ease: "sine.inOut" }, 7.45)
        .to(gatherRef, { current: 1, duration: 2.1, ease: "sine.inOut" }, 7.55)
        .to(orbitRef, { current: 1, duration: 1.9, ease: "sine.inOut" }, 7.85)
        .to(
          ".ikigai-intro__copy",
          { autoAlpha: 0, scale: 0.97, duration: 0.9, ease: "power1.inOut" },
          8.55,
        )
        .to(
          ".ikigai-intro__name",
          { autoAlpha: 1, y: 0, xPercent: -50, yPercent: -50, duration: 0.85 },
          9.15,
        )
        .to(travelRef, { current: 1, duration: 2.15, ease: "power1.inOut" }, 10.35)
        .to(
          ".ikigai-intro__sky, .ikigai-intro__canvas, .ikigai-intro__moon",
          { autoAlpha: 0, duration: 1.35, ease: "sine.inOut" },
          10.45,
        )
        .to(
          root,
          {
            "--portal-hole": "180vmax",
            duration: 2.15,
            ease: "power1.inOut",
          },
          10.35,
        )
        .to(".ikigai-intro__name", { autoAlpha: 0, duration: 0.7, ease: "sine.in" }, 11.55)
        .to(root, { autoAlpha: 0, duration: 0.55, ease: "sine.out" }, 12.55);

      return () => {
        tl.kill();
      };
    },
    { scope: rootRef, dependencies: [mode, finish, started] },
  );

  if (mode === "hidden") return null;

  return (
    <div
      ref={rootRef}
      className={`ikigai-intro${mode === "reduced" ? " is-reduced" : ""}${waiting ? " is-waiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="IKIGAI — The Beginning of a Universe"
    >
      <div className="ikigai-intro__iris" />
      <div className="ikigai-intro__sky" />
      <div className="ikigai-intro__moon" />
      {mode === "play" ? (
        <>
          <IkigaiAtmosphere gatherRef={gatherRef} orbitRef={orbitRef} />
          <IkigaiPortal progressRef={portalRef} travelRef={travelRef} />
        </>
      ) : null}

      <div className="ikigai-intro__copy">
        <p className="ikigai-intro__kicker">The beginning of a universe</p>
        <p className="ikigai-intro__jp" lang="ja" aria-label="生きがい">
          {JP_CHARS.map((char) => (
            <span key={char}>{char}</span>
          ))}
        </p>
        <p className="ikigai-intro__title">IKIGAI</p>
        <p className="ikigai-intro__reason">The reason to rise every morning.</p>
        <div className="ikigai-intro__quote">
          {QUOTES.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>
      <p className="ikigai-intro__name">PREETI SASMAL</p>

      {mode === "reduced" ? (
        <p className="ikigai-intro__reduced-copy">
          <span lang="ja">生きがい</span>
          IKIGAI
        </p>
      ) : null}

      {waiting ? (
        <div className="ikigai-intro__sound">
          <p className="ikigai-intro__sound-copy">A quiet Japanese soundtrack can accompany this visit.</p>
          <div className="ikigai-intro__sound-actions">
            <button type="button" className="ikigai-intro__enter" onClick={() => begin(true)}>
              Enter with sound
            </button>
            <button type="button" className="ikigai-intro__silent" onClick={() => begin(false)}>
              Continue silent
            </button>
          </div>
        </div>
      ) : null}

      <button type="button" className="ikigai-intro__skip" onClick={() => finish(true)}>
        Skip intro
      </button>
    </div>
  );
}
