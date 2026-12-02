import { skillGroups } from "@/data/skills";
import { resumeLabels } from "@/data/resume";
import { resumeLocale } from "./resumeLocale";

async function ResumeSkills() {
  const { t } = await resumeLocale();

  return (
    <div className="w-full px-6 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h3 className="mb-6 text-xl font-bold text-foreground">{t(resumeLabels.skills)}</h3>
        <div className="space-y-5">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-3 flex items-center gap-2">
                <group.icon className="h-4 w-4 text-primary" />
                <h4 className="text-sm font-bold text-foreground">{t(group.title)}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted">{skill.name}</span>
                      <span className="rounded-full border border-border-light bg-background px-2 py-0.5 text-xs text-subtle">
                        {t(skill.label)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ResumeSkills;
