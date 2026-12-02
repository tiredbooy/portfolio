import { education, languages, resumeLabels } from "@/data/resume";
import { resumeLocale } from "./resumeLocale";

async function ResumeEducationAndLanguages() {
  const { t } = await resumeLocale();

  return (
    <div className="w-full px-6 py-8 sm:px-8">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-6 text-xl font-bold text-foreground">{t(resumeLabels.education)}</h3>
          <div className="space-y-6">
            <div className="border-s-2 border-border ps-4">
              <h4 className="text-base font-bold text-foreground">{t(education.diploma.title)}</h4>
              <p className="mt-1 text-sm text-muted">{t(education.diploma.subtitle)}</p>
            </div>
            <div className="border-s-2 border-primary ps-4">
              <h4 className="mb-3 text-base font-bold text-foreground">{t(education.selfTaught.title)}</h4>
              <ul className="space-y-2">
                {education.selfTaught.points.en.map((point, index) => (
                  <li key={point} className="text-sm leading-relaxed text-muted">
                    {t({ en: point, fa: education.selfTaught.points.fa[index] })}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {education.selfTaught.platforms.map((platform) => (
                  <span key={platform} className="rounded border border-border bg-surface px-2 py-1 text-xs text-muted">
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold text-foreground">{t(resumeLabels.languages)}</h3>
          <div className="space-y-4">
            {languages.map((language) => (
              <div key={language.name.en} className={`border-s-2 ps-4 ${language.native ? "border-primary" : "border-border"}`}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h4 className="text-base font-bold text-foreground">{t(language.name)}</h4>
                  <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">
                    {t(language.level)}
                  </span>
                </div>
                {language.note && <p className="text-xs leading-relaxed text-subtle">{t(language.note)}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeEducationAndLanguages;
