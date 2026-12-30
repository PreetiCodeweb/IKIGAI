"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import {
  chapterFromProgress,
  sceneFromPath,
  type ChapterId,
  type SceneId,
  type SceneQuality,
} from "@/lib/constants/scenes";
import { detectQuality } from "@/lib/utils/quality";

type Pointer = { x: number; y: number };

type WorldContextValue = {
  sceneId: SceneId;
  quality: SceneQuality;
  reducedMotion: boolean;
  scrollProgress: number;
  chapter: ChapterId;
  pointerRef: React.MutableRefObject<Pointer>;
  interestId: string | null;
  projectSlug: string | null;
  researchId: string | null;
  toolkitName: string | null;
  canvasReady: boolean;
  setScrollProgress: (value: number) => void;
  setInterestId: (value: string | null) => void;
  setProjectSlug: (value: string | null) => void;
  setResearchId: (value: string | null) => void;
  setToolkitName: (value: string | null) => void;
  setCanvasReady: (value: boolean) => void;
};

const WorldContext = createContext<WorldContextValue | null>(null);

function subscribeMotion(onStoreChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", onStoreChange);
  return () => motion.removeEventListener("change", onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeQuality() {
  return () => {};
}

export function WorldProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const quality = useSyncExternalStore(subscribeQuality, detectQuality, () => "medium" as const);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pointerRef = useRef<Pointer>({ x: 0, y: 0 });
  const [interestId, setInterestId] = useState<string | null>(null);
  const [projectSlug, setProjectSlug] = useState<string | null>(null);
  const [researchId, setResearchId] = useState<string | null>(null);
  const [toolkitName, setToolkitName] = useState<string | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [activePath, setActivePath] = useState(pathname);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (activePath !== pathname) {
    setActivePath(pathname);
    setInterestId(null);
    setProjectSlug(null);
    setResearchId(null);
    setToolkitName(null);
    if (pathname !== "/") setScrollProgress(0);
  }

  const sceneId = sceneFromPath(pathname);
  const chapter = chapterFromProgress(scrollProgress);

  const value = useMemo(
    () => ({
      sceneId,
      quality,
      reducedMotion,
      scrollProgress,
      chapter,
      pointerRef,
      interestId,
      projectSlug,
      researchId,
      toolkitName,
      canvasReady,
      setScrollProgress,
      setInterestId,
      setProjectSlug,
      setResearchId,
      setToolkitName,
      setCanvasReady,
    }),
    [
      sceneId,
      quality,
      reducedMotion,
      scrollProgress,
      chapter,
      interestId,
      projectSlug,
      researchId,
      toolkitName,
      canvasReady,
    ],
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}

export function useWorld() {
  const context = useContext(WorldContext);
  if (!context) {
    throw new Error("useWorld must be used within WorldProvider");
  }
  return context;
}

export function useOptionalWorld() {
  return useContext(WorldContext);
}

export function useScrollProgressBinding() {
  const world = useOptionalWorld();
  return useCallback(
    (value: number) => {
      world?.setScrollProgress(value);
    },
    [world],
  );
}
