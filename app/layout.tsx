import type { Metadata } from "next";
import {
  Great_Vibes,
  JetBrains_Mono,
  Manrope,
  Playfair_Display,
  Shippori_Mincho,
} from "next/font/google";
import { Suspense } from "react";
import { InlineScript } from "@/components/theme/InlineScript";
import { ClientWorld } from "@/components/three/ClientWorld";
import { JsonLd } from "@/components/ui/JsonLd";
import { person, taglines } from "@/lib/data/person";
import { siteUrl } from "@/lib/constants/site";
import "./globals.css";
import "./cinematic.css";
import "./dream-pages.css";
import "./ikigai-intro.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jp",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${person.brand} · Dream. Build. Innovate.`,
    template: `%s · ${person.brand}`,
  },
  description: taglines.supporting,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${person.brand} · Dream. Build. Innovate.`,
    description: taglines.supporting,
    type: "website",
    url: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${playfair.variable} ${manrope.variable} ${jetbrains.variable} ${script.variable} ${shippori.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={`(function(){try{var t=localStorage.getItem("preeti-theme");document.documentElement.setAttribute("data-theme",t==="dusk"?"dusk":"light")}catch(e){}})()`} />
        <InlineScript html={`(function(){try{var r=document.documentElement;if(location.pathname!=="/"){r.setAttribute("data-ikigai","done");return}var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=sessionStorage.getItem("preeti-ikigai-seen")==="1";var replay=new URLSearchParams(location.search).get("replay")==="intro"||location.hash==="#ikigai";if(seen&&!replay){r.setAttribute("data-ikigai","done");return}r.setAttribute("data-ikigai",reduced?"reduced":"play");r.setAttribute("data-intro-lock","1")}catch(e){document.documentElement.setAttribute("data-ikigai","done")}})()`} />
      </head>
      <body className="min-h-full">
        <JsonLd />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
          <ClientWorld>
            <main id="content">{children}</main>
          </ClientWorld>
        </Suspense>
      </body>
    </html>
  );
}
