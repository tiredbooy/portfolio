import { resumeAbout, resumeLabels } from "@/data/resume";
import { resumeLocale } from "./resumeLocale";

const dotColors = ["bg-success", "bg-primary", "bg-secondary"];

async function ResumeAbout() {
  const { t } = await resumeLocale();

  return (
    <div className="w-full px-6 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-4 text-xl font-bold text-foreground">{t(resumeLabels.about)}</h3>
        <div className="space-y-4">
          {resumeAbout.paragraphs.map((paragraph) => (
            <p key={paragraph.en} className="text-base leading-relaxed text-muted">
              {t(paragraph)}
            </p>
          ))}
          <div className="flex flex-wrap gap-3 pt-2">
            {resumeAbout.badges.map((badge, index) => (
              <div key={badge.en} className="flex items-center gap-2 text-sm">
                <div className={`h-1.5 w-1.5 rounded-full ${dotColors[index % dotColors.length]}`} />
                <span className="text-muted">{t(badge)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeAbout;
