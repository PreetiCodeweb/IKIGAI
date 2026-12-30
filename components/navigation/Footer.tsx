import Link from "next/link";
import { ReplayIntroButton } from "@/components/intro/ReplayIntroButton";
import { person } from "@/lib/data/person";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__brand">{person.name}</p>
        <div className="site-footer__links">
          <Link href="/writing">Writing</Link>
          <ReplayIntroButton />
          <a href={person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </div>
      </div>
    </footer>
  );
}
