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
import {
  AMBIENT_VOLUME,
  INTRO_LOOP_END,
  INTRO_TRACK_SRC,
  SITE_LOOP_END,
  SITE_TRACK_SRC,
  readSoundPreference,
  subscribeSoundPreference,
  writeSoundPreference,
  type AmbientScene,
  type SoundPreference,
} from "@/lib/audio/ambient";

type AmbientAudioValue = {
  enabled: boolean;
  preference: SoundPreference;
  chooseSound: (on: boolean) => void;
  toggleSound: () => void;
  setScene: (scene: AmbientScene) => void;
  setIntroWaiting: (waiting: boolean) => void;
};

const AmbientAudioContext = createContext<AmbientAudioValue | null>(null);

function fadeVolume(
  audio: HTMLAudioElement,
  to: number,
  durationMs: number,
  fades: WeakMap<HTMLAudioElement, number>,
) {
  const previous = fades.get(audio);
  if (previous) window.cancelAnimationFrame(previous);

  const from = audio.volume;
  if (durationMs <= 0 || Math.abs(from - to) < 0.01) {
    audio.volume = to;
    return Promise.resolve();
  }

  const started = performance.now();
  return new Promise<void>((resolve) => {
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / durationMs);
      audio.volume = from + (to - from) * progress;
      if (progress < 1) {
        fades.set(audio, window.requestAnimationFrame(tick));
        return;
      }
      fades.delete(audio);
      resolve();
    };
    fades.set(audio, window.requestAnimationFrame(tick));
  });
}

async function playTrack(audio: HTMLAudioElement) {
  try {
    await audio.play();
    return true;
  } catch {
    return false;
  }
}

export function AmbientAudioProvider({ children }: { children: React.ReactNode }) {
  const introRef = useRef<HTMLAudioElement | null>(null);
  const siteRef = useRef<HTMLAudioElement | null>(null);
  const fadesRef = useRef(new WeakMap<HTMLAudioElement, number>());
  const sceneRef = useRef<AmbientScene>("site");
  const waitingRef = useRef(false);
  const loopingRef = useRef(false);
  const [scene, setSceneState] = useState<AmbientScene>("site");
  const [introWaiting, setIntroWaitingState] = useState(false);
  const preference = useSyncExternalStore(
    subscribeSoundPreference,
    readSoundPreference,
    () => "unset" as const,
  );
  const enabled = preference === "on";

  const pauseAll = useCallback(async (durationMs = 700) => {
    const tracks = [introRef.current, siteRef.current].filter(Boolean) as HTMLAudioElement[];
    await Promise.all(tracks.map((track) => fadeVolume(track, 0, durationMs, fadesRef.current)));
    tracks.forEach((track) => {
      track.pause();
    });
  }, []);

  const playScene = useCallback(async (nextScene: AmbientScene, fadeMs = 900) => {
    const intro = introRef.current;
    const site = siteRef.current;
    if (!intro || !site) return false;

    const incoming = nextScene === "intro" ? intro : site;
    const outgoing = nextScene === "intro" ? site : intro;
    incoming.loop = false;

    if (!incoming.paused && incoming.volume > 0.2) {
      if (!outgoing.paused) {
        await fadeVolume(outgoing, 0, fadeMs, fadesRef.current);
        outgoing.pause();
      }
      return true;
    }

    incoming.volume = incoming.paused ? 0 : incoming.volume;
    const played = await playTrack(incoming);
    if (!played) return false;

    await Promise.all([
      fadeVolume(incoming, AMBIENT_VOLUME, fadeMs, fadesRef.current),
      outgoing.paused
        ? Promise.resolve()
        : fadeVolume(outgoing, 0, fadeMs, fadesRef.current).then(() => {
            outgoing.pause();
          }),
    ]);
    return true;
  }, []);

  const setScene = useCallback((next: AmbientScene) => {
    sceneRef.current = next;
    setSceneState(next);
  }, []);

  const setIntroWaiting = useCallback((waiting: boolean) => {
    waitingRef.current = waiting;
    setIntroWaitingState(waiting);
  }, []);

  const chooseSound = useCallback(
    (on: boolean) => {
      writeSoundPreference(on ? "on" : "off");
      waitingRef.current = false;
      setIntroWaitingState(false);
      if (!on) {
        void pauseAll(400);
        return;
      }
      void playScene(sceneRef.current, 700);
    },
    [pauseAll, playScene],
  );

  const toggleSound = useCallback(() => {
    chooseSound(!enabled);
  }, [chooseSound, enabled]);

  useEffect(() => {
    const intro = new Audio(INTRO_TRACK_SRC);
    const site = new Audio(SITE_TRACK_SRC);
    intro.preload = "auto";
    site.preload = "auto";
    intro.volume = 0;
    site.volume = 0;
    intro.dataset.ambient = "intro";
    site.dataset.ambient = "site";
    intro.setAttribute("aria-hidden", "true");
    site.setAttribute("aria-hidden", "true");
    document.body.append(intro, site);
    introRef.current = intro;
    siteRef.current = site;

    const onTimeUpdate = (event: Event) => {
      const audio = event.currentTarget as HTMLAudioElement;
      const loopEnd = audio === intro ? INTRO_LOOP_END : SITE_LOOP_END;
      if (loopingRef.current || audio.paused || audio.currentTime < loopEnd) return;
      loopingRef.current = true;
      void fadeVolume(audio, 0, 900, fadesRef.current).then(async () => {
        audio.currentTime = 0;
        if (readSoundPreference() === "on") {
          await playTrack(audio);
          await fadeVolume(audio, AMBIENT_VOLUME, 900, fadesRef.current);
        }
        loopingRef.current = false;
      });
    };

    intro.addEventListener("timeupdate", onTimeUpdate);
    site.addEventListener("timeupdate", onTimeUpdate);

    return () => {
      intro.pause();
      site.pause();
      intro.removeEventListener("timeupdate", onTimeUpdate);
      site.removeEventListener("timeupdate", onTimeUpdate);
      intro.remove();
      site.remove();
      introRef.current = null;
      siteRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (preference === "off") {
      void pauseAll(500);
      return;
    }

    if (!enabled || introWaiting) {
      return;
    }

    let cancelled = false;
    const unlock = () => {
      if (cancelled || readSoundPreference() !== "on" || waitingRef.current) return;
      void playScene(sceneRef.current, 600);
    };

    void playScene(sceneRef.current).then((played) => {
      if (played || cancelled) return;
      window.addEventListener("pointerdown", unlock, { once: true });
      window.addEventListener("keydown", unlock, { once: true });
    });

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [enabled, introWaiting, pauseAll, playScene, preference, scene]);

  const value = useMemo(
    () => ({
      enabled,
      preference,
      chooseSound,
      toggleSound,
      setScene,
      setIntroWaiting,
    }),
    [chooseSound, enabled, preference, setIntroWaiting, setScene, toggleSound],
  );

  return <AmbientAudioContext.Provider value={value}>{children}</AmbientAudioContext.Provider>;
}

export function useAmbientAudio() {
  const value = useContext(AmbientAudioContext);
  if (!value) {
    throw new Error("useAmbientAudio must be used within AmbientAudioProvider");
  }
  return value;
}
