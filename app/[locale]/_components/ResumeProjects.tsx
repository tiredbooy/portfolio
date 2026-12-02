import { Link } from "@/i18n/navigation";
import { projects } from "@/data/projects";
import { resumeLabels } from "@/data/resume";
import { resumeLocale } from "./resumeLocale";

async function ResumeProjects() {
  const { t } = await resumeLocale();
  const company = projects.filter((project) => project.listing === "company");
  const practice = projects.filter((project) => project.listing === "practice");

  return (
    <div className="w-full px-6 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-6 text-xl font-bold text-foreground">{t(resumeLabels.projects)}</h3>
        <div className="space-y-6">
          {company.map((project) => (
            <div key={project.id} className="border-s-4 border-primary ps-4">
              <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h4 className="text-lg font-bold text-foreground">
                  {project.slug ? (
                    <Link href={`/work/${project.slug}`} className="hover:text-primary">
                      {t(project.title)}
                    </Link>
                  ) : (
                    t(project.title)
                  )}
                </h4>
                <span className="text-sm text-muted">{project.year}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{t(project.tagline)}</p>
            </div>
          ))}
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-semibold text-foreground">{t(resumeLabels.practice)}. </span>
            {practice.map((project) => t(project.title)).join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResumeProjects;
