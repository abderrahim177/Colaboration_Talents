import { ArrowUpRight } from "lucide-react";

export default function PortfolioCard({ freelancer }) {
  const projects = freelancer.portfolio || [];

  if (!projects.length) return null;

  return (
    <section className="rounded-2xl shadow-sm shadow-gary-800 border border-zinc-200 bg-white p-5">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-900">
          Portfolio Highlights
        </h2>

        <button className="flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-800">
          View all
          <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

        {projects.slice(0, 3).map((project, index) => (
          <article
            key={project.id || index}
            className="group overflow-hidden rounded-xl border border-zinc-100"
          >

            <div className="aspect-[4/3] overflow-hidden bg-zinc-100">
              <img
                src={project.image}
                alt={project.title || "Portfolio project"}
                className="size-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-2.5">
              <h3 className="truncate text-xs font-medium text-zinc-800">
                {project.title}
              </h3>
            </div>

          </article>
        ))}

      </div>

    </section>
  );
}