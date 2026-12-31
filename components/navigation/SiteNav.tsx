"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useAmbientAudio } from "@/components/audio/AmbientAudio";
import { navItems } from "@/lib/constants/site";
import { person } from "@/lib/data/person";
import { cn } from "@/lib/utils/cn";

function SparkMark() {
  return (
    <svg className="site-nav__spark" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 1.6 18.4 12 29 14.4 18.4 16.8 16 27.2 13.6 16.8 3 14.4 13.6 12Z"
        fill="currentColor"
      />
      <path
        d="M25.4 3.2 26.2 6.4 29.4 7.2 26.2 8 25.4 11.2 24.6 8 21.4 7.2 24.6 6.4Z"
        fill="currentColor"
        opacity="0.72"
      />
    </svg>
  );
}

function subscribeTheme(onStoreChange: () => void) {
  const stored = window.localStorage.getItem("preeti-theme");
  const next = stored === "dusk" ? "dusk" : "light";
  if (document.documentElement.dataset.theme !== next) {
    document.documentElement.dataset.theme = next;
  }

  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("storage", onStoreChange);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStoreChange);
  };
}

function getThemeSnapshot(): "light" | "dusk" {
  const stored = window.localStorage.getItem("preeti-theme");
  if (stored === "dusk" || stored === "light") return stored;
  return document.documentElement.dataset.theme === "dusk" ? "dusk" : "light";
}

export function SiteNav() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => "light" as const);
  const { enabled, toggleSound } = useAmbientAudio();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  function toggleTheme() {
    const next = theme === "dusk" ? "light" : "dusk";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("preeti-theme", next);
  }

  return (
    <header className={cn("site-nav", scrolled && "is-scrolled")}>
      <div className="site-nav__inner">
        <Link href="/" className="site-nav__brand">
          <SparkMark />
          <span>{person.name}</span>
        </Link>

        <nav className="site-nav__links" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("site-nav__link", active && "is-active")}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-nav__actions">
          <Link href="/contact" className="site-nav__talk">
            Let&apos;s Talk
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className="site-nav__sound"
            onClick={toggleSound}
            aria-pressed={enabled}
            aria-label={enabled ? "Mute background music" : "Play background music"}
          >
            {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <button
            type="button"
            className="site-nav__theme"
            onClick={toggleTheme}
            aria-label={theme === "dusk" ? "Switch to light theme" : "Switch to dusk theme"}
          >
            <span className="site-nav__theme-icons" aria-hidden="true">
              <Sun className="site-nav__theme-sun" size={16} />
              <Moon className="site-nav__theme-moon" size={16} />
            </span>
          </button>
          <button
            type="button"
            className="site-nav__menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setMenuPath((value) => (value === pathname ? null : pathname))}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="site-nav__drawer">
          <nav className="site-nav__drawer-links" aria-label="Mobile">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="site-nav__drawer-link">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="site-nav__talk">
              Let&apos;s Talk
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
