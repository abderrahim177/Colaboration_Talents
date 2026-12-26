import { useLang } from "../../lib/i18n";

export default function SkillsCard({ freelancer }) {
  const { t } = useLang();
  const skills = Array.isArray(freelancer.skills) ? freelancer.skills : [];

  return (
    <section className="rounded-[22px] border border-line bg-surface p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="h-4 w-1 rounded-full bg-accent-strong" />
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
          {t("profile.skills")}
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[11.5px] font-medium text-fg-soft transition-colors duration-200 hover:border-fg-subtle hover:bg-surface"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
