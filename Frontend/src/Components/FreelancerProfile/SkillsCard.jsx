export default function SkillsCard({ freelancer }) {
  return (
    <section className="rounded-2xl shadow-sm shadow-gary-800 border border-zinc-200 bg-white p-5">

      <div className="mb-4 flex items-center gap-2">
        <div className="h-5 w-1 rounded-full bg-[#ccf45f]" />

        <h2 className="text-base font-semibold text-zinc-900">
          My Skills
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">

        {freelancer.skills?.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="rounded-full border border-violet-100 bg-violet-50/70 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-violet-200 hover:bg-violet-100"
          >
            {skill}
          </span>
        ))}

      </div>

    </section>
  );
}