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
  slug?: string;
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
    ...(project.slug ? { slug: project.slug } : {}),
  }));
}

export function portfolioJsonLd() {
  const personId = `${SITE}/#person`;
  const works = catalogProjects().map((project) => {
    const statusLabel = { live: "Live", completed: "Completed", inProgress: "In progress" } as const;
    const work: Record<string, unknown> = {
      "@type": "CreativeWork",
      "@id": `${SITE}/#project-${project.id}`,
      name: project.title.en,
      alternateName: project.title.fa,
      description: project.description.en,
      abstract: project.offer.en,
      creativeWorkStatus: statusLabel[project.status],
      keywords: [...project.stack, ...project.highlights.en].join(", "),
      dateCreated: project.year,
      inLanguage: ["en", "fa"],
      creator: { "@id": personId },
      url: project.slug ? `${SITE}/en/work/${project.slug}` : project.links.demo ?? `${SITE}/#projects`,
    };
    if (project.slug && project.links.demo) work.sameAs = project.links.demo;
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
        description: profile.tagline.en,
        email: profile.email,
        telephone: "+989001583000",
        url: SITE,
        knowsLanguage: ["fa", "en"],
        knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Go", "Django", "PostgreSQL", "MySQL"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tehran",
          addressCountry: "IR",
        },
        sameAs: [profile.github, profile.linkedin, `${SITE}/llms.txt`],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: profile.name.en,
        description: profile.tagline.en,
        inLanguage: ["en", "fa"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE}/#work`,
        name: "Selected work",
        itemListElement: works.map((work, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": work["@id"] },
        })),
      },
      ...works,
    ],
  };
}

/** Safe to drop into a script tag. */
export function jsonLdScript() {
  return JSON.stringify(portfolioJsonLd()).replace(/</g, "\\u003c");
}
