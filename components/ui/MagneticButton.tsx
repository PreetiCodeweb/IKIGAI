"use client";

import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
  external?: boolean;
};

export function MagneticButton({
  href,
  children,
  variant = "solid",
  className,
  external,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  function onMove(event: React.MouseEvent<HTMLAnchorElement>) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    node.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  }

  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm tracking-wide transition-transform duration-200",
    variant === "solid"
      ? "bg-[linear-gradient(180deg,#5b3a86,#3d245c)] text-[#fffaf4] shadow-[0_12px_28px_rgba(61,36,92,0.28)] hover:brightness-110"
      : "border border-white/70 bg-white/40 text-deep backdrop-blur-md hover:border-plum",
    className,
  );

  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        target="_blank"
        rel="noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      className={classes}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </Link>
  );
}
