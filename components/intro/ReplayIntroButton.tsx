"use client";

import { usePathname, useRouter } from "next/navigation";
import { requestIkigaiReplay } from "@/lib/intro/ikigai";

export function ReplayIntroButton() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <button
      type="button"
      className="replay-intro"
      onClick={() => {
        if (pathname !== "/") {
          router.push("/?replay=intro");
          return;
        }
        requestIkigaiReplay();
      }}
    >
      Replay intro
    </button>
  );
}
