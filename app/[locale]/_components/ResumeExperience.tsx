import { Link } from "@/i18n/navigation";
import { experiences, resumeLabels } from "@/data/resume";
import { resumeLocale } from "./resumeLocale";

async function ResumeExperience() {
  const { t } = await resumeLocale();

  return (
    <div className="w-full px-6 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-6 text-xl font-bold text-foreground">{t(resumeLabels.experience)}</h3>
        <div className="space-y-8">
          {experiences.map((job) => (
            <div key={job.company.en} className="relative border-s-2 border-border ps-6">
              <div className="absolute start-[-5px] top-1 h-2 w-2 rounded-full bg-primary" />
              <div className="mb-3">
                <div className="mb-1 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <h4 className="text-lg font-bold text-foreground">{t(job.role)}</h4>
                  <span className="text-sm text-muted">{t(job.duration)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {job.href ? (
                    <Link href={job.href} className="text-sm font-medium text-primary">
                      {t(job.company)}
                    </Link>
                  ) : (
                    <p className="text-sm font-medium text-primary">{t(job.company)}</p>
                  )}
                  <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs text-subtle">
                    {t(job.type)}
                  </span>
                  {job.href && (
                    <Link href={job.href} className="text-xs text-text-secondary underline-offset-4 hover:underline">
                      {t(resumeLabels.caseStudy)}
                    </Link>
                  )}
                </div>
              </div>
              <p className="mb-2 text-sm font-semibold text-foreground">{t(resumeLabels.did)}</p>
              <ul className="mb-3 space-y-1.5">
                {job.responsibilities.en.map((line, index) => (
                  <li key={line} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                    <span className="mt-1.5 text-primary">•</span>
                    <span>{t({ en: line, fa: job.responsibilities.fa[index] })}</span>
                  </li>
                ))}
              </ul>
              <p className="mb-2 text-sm font-semibold text-foreground">{t(resumeLabels.result)}</p>
              <div className="flex flex-wrap gap-2">
                {job.achievements.en.map((achievement, index) => (
                  <span key={achievement} className="rounded border border-success/20 bg-success/10 px-3 py-1.5 text-xs text-success">
                    {t({ en: achievement, fa: job.achievements.fa[index] })}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ResumeExperience;
