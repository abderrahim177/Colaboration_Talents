export default function SkillsCard({ freelancer }) {
  const skills = Array.isArray(freelancer.skills) ? freelancer.skills : [];

  return (
    <section className="rounded-[22px] border border-line bg-white p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="h-4 w-1 rounded-full bg-accent-strong" />
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
          Skills
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[11.5px] font-medium text-ink-700 transition-colors duration-200 hover:border-ink-300 hover:bg-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
