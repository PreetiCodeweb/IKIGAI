import { person } from "@/lib/data/person";
import { siteUrl } from "@/lib/constants/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: siteUrl,
    email: person.email,
    telephone: person.phone,
    sameAs: [person.github, person.linkedin],
    jobTitle: "Computer Science undergraduate",
    alumniOf: "Haldia Institute of Technology",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
