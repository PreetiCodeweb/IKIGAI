export const IKIGAI_SESSION_KEY = "preeti-ikigai-seen";
export const IKIGAI_REPLAY_EVENT = "preeti:replay-intro";
export const IKIGAI_INTRO_MS = 13200;

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasSeenIkigaiIntro() {
  try {
    return sessionStorage.getItem(IKIGAI_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function markIkigaiIntroSeen() {
  try {
    sessionStorage.setItem(IKIGAI_SESSION_KEY, "1");
  } catch {
    /* ignore quota / private mode */
  }
}

export function wantsIkigaiReplay() {
  const params = new URLSearchParams(window.location.search);
  return params.get("replay") === "intro" || window.location.hash === "#ikigai";
}

export function shouldPlayIkigaiIntro(pathname: string) {
  if (pathname !== "/") return false;
  if (wantsIkigaiReplay()) return true;
  return !hasSeenIkigaiIntro();
}

export function lockIntroScroll() {
  const root = document.documentElement;
  root.dataset.introLock = "1";
  root.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

export function unlockIntroScroll() {
  const root = document.documentElement;
  delete root.dataset.introLock;
  root.style.overflow = "";
  document.body.style.overflow = "";
}

export function setIkigaiDocumentState(state: "play" | "reduced" | "ready" | "done") {
  document.documentElement.setAttribute("data-ikigai", state);
}

export function clearReplayQuery() {
  const url = new URL(window.location.href);
  if (url.searchParams.get("replay") !== "intro" && url.hash !== "#ikigai") return;
  url.searchParams.delete("replay");
  url.hash = "";
  window.history.replaceState({}, "", `${url.pathname}${url.search}`);
}

export function requestIkigaiReplay() {
  try {
    sessionStorage.removeItem(IKIGAI_SESSION_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(IKIGAI_REPLAY_EVENT));
}
