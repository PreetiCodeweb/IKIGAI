import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Project } from "@/lib/data/projects";

export function CaseStudy({ project }: { project: Project }) {
  return (
    <article className="case-study px-5 pb-24 pt-32 md:px-10">
      <div className="case-study__sheet mx-auto max-w-6xl">
      <header>
        <SectionLabel>{project.category}</SectionLabel>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl text-deep md:text-6xl">{project.title}</h1>
        <p className="mt-4 text-plum">{project.status}</p>
        <p className="measure mt-5">{project.summary}</p>
        <p className="mt-3 text-sm">{project.stack.join(" · ")}</p>
      </header>

      <div className="measure mt-14 space-y-12">
        <section>
          <h2 className="font-serif text-3xl text-deep">Overview</h2>
          <p className="mt-3">{project.overview}</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Problem</h2>
          <p className="mt-3">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Architecture</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.architecture.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Implementation</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.implementation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Evaluation</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.evaluation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="case-study__note mt-4 rounded-2xl bg-lilac/70 p-4">{project.honesty}</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Challenges</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Results and limitations</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.results.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {project.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-deep">Future work</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.future.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        {project.researchAreas ? (
          <section>
            <h2 className="font-serif text-3xl text-deep">Research areas</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {project.researchAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <section>
          <h2 className="font-serif text-3xl text-deep">External links</h2>
          <div className="mt-3 flex flex-wrap gap-4">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer" className="underline">
                GitHub
              </a>
            ) : (
              <p>GitHub: none confirmed.</p>
            )}
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer" className="underline">
                Live
              </a>
            ) : (
              <p>Live demo: none confirmed.</p>
            )}
          </div>
        </section>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-3xl text-deep">Screenshots</h2>
        {project.screenshots.length === 0 ? (
          <p className="mt-4 panel rounded-2xl p-6">
            No confirmed screenshots for this project. The page uses a designed scientific scene
            instead of fabricated interface captures.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure key={shot.src} className="panel overflow-hidden rounded-[1.4rem]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1440}
                  height={900}
                  className="h-auto w-full"
                />
                <figcaption className="px-4 py-3 text-sm text-plum">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
      </div>
    </article>
  );
}
