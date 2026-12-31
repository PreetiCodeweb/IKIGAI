export const SOUND_STORAGE_KEY = "preeti-sound";
export const SOUND_CHANGE_EVENT = "preeti:sound-change";
export const INTRO_TRACK_SRC = "/audio/intro-koto.mp3";
export const SITE_TRACK_SRC = "/audio/site-garden.mp3";
export const AMBIENT_VOLUME = 0.32;
export const INTRO_LOOP_END = 160;
export const SITE_LOOP_END = 158;

export type SoundPreference = "on" | "off" | "unset";
export type AmbientScene = "intro" | "site";

export function readSoundPreference(): SoundPreference {
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (stored === "on" || stored === "off") return stored;
  } catch {
    /* ignore quota / private mode */
  }
  return "unset";
}

export function writeSoundPreference(next: "on" | "off") {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, next);
  } catch {
    /* ignore quota / private mode */
  }
  window.dispatchEvent(new Event(SOUND_CHANGE_EVENT));
}

export function subscribeSoundPreference(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(SOUND_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(SOUND_CHANGE_EVENT, onStoreChange);
  };
}
