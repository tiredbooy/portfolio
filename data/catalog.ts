import { profile } from "./profile";
import { projects } from "./projects";
import type { Project } from "./types";

const SITE = "https://tiredbooy.ir";

/** JSON-safe project row. Derived from data/projects.ts so the catalog cannot drift. */
export type CatalogProject = {
  id: string;
  title: { en: string; fa: string };
  offer: { en: string; fa: string };
  description: { en: string; fa: string };
  highlights: { en: string[]; fa: string[] };
  stack: string[];
  category: Project["category"];
  status: Project["status"];
  year: string;
  featured: boolean;
  links: { demo?: string; github?: string };
};

export function catalogProjects(): CatalogProject[] {
  return projects.map((project) => ({
    id: project.id,
    title: project.title,
    offer: project.tagline,
    description: project.description,
    highlights: project.highlights,
    stack: project.tags,
    category: project.category,
    status: project.status,
    year: project.year,
    featured: project.featured,
    links: {
      ...(project.demo ? { demo: project.demo } : {}),
      ...(project.github ? { github: project.github } : {}),
    },
  }));
}

export function portfolioJsonLd() {
  const personId = `${SITE}/#person`;
  const works = catalogProjects().map((project) => {
    const work: Record<string, unknown> = {
      "@type": "CreativeWork",
      "@id": `${SITE}/#project-${project.id}`,
      name: project.title.en,
      alternateName: project.title.fa,
      description: project.description.en,
      abstract: project.offer.en,
      keywords: project.stack.join(", "),
      dateCreated: project.year,
      inLanguage: ["en", "fa"],
      creator: { "@id": personId },
      url: project.links.demo ?? `${SITE}/#projects`,
    };
    if (project.links.github) work.sameAs = project.links.github;
    return work;
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name.en,
        alternateName: profile.name.fa,
        jobTitle: profile.role.en,
        email: profile.email,
        url: SITE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tehran",
          addressCountry: "IR",
        },
        sameAs: [profile.github, profile.linkedin],
      },
      ...works,
    ],
  };
}

/** Safe to drop into a script tag. */
export function jsonLdScript() {
  return JSON.stringify(portfolioJsonLd()).replace(/</g, "\\u003c");
}
