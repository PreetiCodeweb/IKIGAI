"use client";

import { Mail, Phone, Sparkles } from "lucide-react";
import { ContactDecor } from "@/components/contact/ContactDecor";
import { ContactForm } from "@/components/contact/ContactForm";
import { useWorld } from "@/components/three/WorldProvider";
import { person } from "@/lib/data/person";
import { cn } from "@/lib/utils/cn";

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.05 10.05 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.54 8.75H3.56V20.5h2.98V8.75ZM5.05 3.5A1.73 1.73 0 1 0 5.06 7a1.73 1.73 0 0 0 0-3.5ZM20.44 13.3c0-3.16-1.69-4.63-3.94-4.63-1.82 0-2.63 1-3.08 1.7V8.75H10.5c.04.86 0 11.75 0 11.75h2.92v-6.56c0-.35.03-.7.13-.95.28-.7.91-1.42 1.97-1.42 1.39 0 1.95 1.08 1.95 2.66v6.27h2.97V13.3Z" />
    </svg>
  );
}

const DETAILS = [
  {
    label: "Email",
    value: person.email,
    href: `mailto:${person.email}`,
    icon: "mail" as const,
  },
  {
    label: "Phone",
    value: person.phone,
    href: `tel:${person.phone.replace(/\s/g, "")}`,
    icon: "phone" as const,
  },
  {
    label: "LinkedIn",
    value: person.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    href: person.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    value: person.github.replace(/^https?:\/\/(www\.)?/, ""),
    href: person.github,
    icon: "github" as const,
  },
];

export function ContactView() {
  const { reducedMotion } = useWorld();

  return (
    <div className={cn("contact-dream", reducedMotion && "is-reduced")}>
      <ContactDecor reducedMotion={reducedMotion} />

      <section className="contact-hero" aria-labelledby="contact-heading">
        <div className="contact-copy">
          <p className="contact-pill">
            <Sparkles size={13} /> Get in Touch <Sparkles size={13} />
          </p>
          <h1 id="contact-heading" className="contact-title">
            Contact Me.
          </h1>
          <p className="contact-script">Let&apos;s Create Together.</p>
          <p className="contact-lede">
            Have a question, a collaboration idea,
            <br />
            or just want to say hi?
            <br />
            I&apos;d love to hear from you! <span aria-hidden="true">♡</span>
          </p>

          <ul className="contact-details">
            {DETAILS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  <span className="contact-details__icon">
                    {item.icon === "mail" ? <Mail size={16} /> : null}
                    {item.icon === "phone" ? <Phone size={16} /> : null}
                    {item.icon === "linkedin" ? <LinkedinIcon /> : null}
                    {item.icon === "github" ? <GithubIcon /> : null}
                  </span>
                  <span>
                    <strong>{item.label}</strong>
                    <em>{item.value}</em>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-form-wrap">
          <ContactForm />
        </div>
      </section>

      <p className="contact-scroll">
        <span />
        Scroll to connect
      </p>

      <section className="contact-connect" aria-labelledby="connect-heading">
        <h2 id="connect-heading">
          <Sparkles size={14} /> Let&apos;s Connect <Sparkles size={14} />
        </h2>
        <div className="contact-orbs">
          <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={`mailto:${person.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
          <a href={`tel:${person.phone.replace(/\s/g, "")}`} aria-label="Phone">
            <Phone size={18} />
          </a>
        </div>
      </section>

      <p className="contact-quote">
        Dream. Build. Innovate. <span aria-hidden="true">♡</span>
      </p>
    </div>
  );
}
