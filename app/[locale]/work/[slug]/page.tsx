import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Header from "@/app/[locale]/_components/Header";
import Footer from "@/app/[locale]/_components/Footer";
import { getCaseStudy, caseStudies } from "@/data/caseStudies";
import { content } from "@/data/content";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const fa = locale === "fa";
  const title = fa ? study.title.fa : study.title.en;
  const description = fa ? study.result.fa : study.result.en;
  return {
    title,
    description,
    alternates: {
      canonical: `https://tiredbooy.ir/en/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        fa: `/fa/work/${slug}`,
      },
    },
  };
}

function text(locale: string, value: { en: string; fa: string }) {
  return locale === "fa" ? value.fa : value.en;
}

export default async function WorkPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const t = (value: { en: string; fa: string }) => text(locale, value);

  const facts = [
    { label: t(content.work.who), body: t(study.who) },
    { label: t(content.work.built), body: t(study.built) },
    { label: t(content.work.decision), body: t(study.decision) },
  ];

  return (
    <>
      <Header />
      <main className="px-5 py-16 md:px-8">
        <article className="mx-auto flex w-full max-w-3xl flex-col gap-8">
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center text-sm font-medium text-text-secondary active:scale-[0.97]"
          >
            {t(content.work.back)}
          </Link>

          <header className="flex flex-col gap-4">
            <p className="text-sm font-semibold text-primary">{t(study.status)}</p>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-text-primary">
              {t(study.title)}
            </h1>
            <p className="text-lg leading-relaxed text-text-secondary">{t(study.result)}</p>
          </header>

          <dl className="grid gap-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-semibold text-text-primary">{fact.label}</dt>
                <dd className="mt-1 leading-relaxed text-text-secondary">{fact.body}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-2" aria-label={t(content.projects.techStack)}>
            {study.stack.map((item) => (
              <li key={item} className="rounded-full bg-surface-elevated px-3 py-1 text-sm text-text-secondary">
                {item}
              </li>
            ))}
          </ul>

          <p className="text-sm leading-relaxed text-text-tertiary">{t(study.limit)}</p>

          {study.liveUrl ? (
            <a
              href={study.liveUrl}
              className="inline-flex min-h-11 w-fit items-center rounded-full bg-gradient-to-r from-primary to-secondary px-6 font-semibold text-text-inverse active:scale-[0.97]"
            >
              {t(study.liveLabel!)}
            </a>
          ) : (
            <Link
              href="/#contact"
              className="inline-flex min-h-11 w-fit items-center rounded-full bg-gradient-to-r from-primary to-secondary px-6 font-semibold text-text-inverse active:scale-[0.97]"
            >
              {t(content.work.ask)}
            </Link>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
