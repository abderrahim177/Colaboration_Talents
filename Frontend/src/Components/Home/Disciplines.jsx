import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";

const disciplines = [
  {
    name: "Design",
    line: "Product, brand and interface design",
    count: "Figma · Design systems · Identity",
  },
  {
    name: "Programming",
    line: "Frontend, backend and full-stack builds",
    count: "React · Laravel · APIs",
  },
  {
    name: "Video & Animation",
    line: "Editing, motion graphics and 3D",
    count: "After Effects · Blender · Resolve",
  },
  {
    name: "Marketing",
    line: "Acquisition, content and analytics",
    count: "SEO · Paid social · Email",
  },
  {
    name: "Copywriting",
    line: "Landing pages, brand voice and UX copy",
    count: "EN · FR · Darija",
  },
];

export default function Disciplines() {
  return (
    <section className="border-b border-line bg-canvas/60">
      <div className="shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-ink-400">Disciplines</p>
            <h2 className="mt-3 max-w-[460px] text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink-900 sm:text-[38px]">
              The skills modern projects actually need
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <Link
              to="/freelancers"
              className="group inline-flex items-center gap-1.5 rounded-full border border-ink-300/60 bg-white px-4 py-2.5 text-[13px] font-medium text-ink-800 transition-colors hover:border-ink-900"
            >
              Browse everyone
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((discipline, index) => (
            <Reveal
              key={discipline.name}
              delay={index * 80}
              className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <Link
                to="/freelancers"
                className="group flex h-full flex-col justify-between gap-8 rounded-[22px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-300 hover:shadow-[0_28px_60px_-40px_rgba(13,18,16,0.5)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink-900">
                    {discipline.name}
                  </h3>

                  <span className="flex size-8 items-center justify-center rounded-full border border-line text-ink-400 transition-all duration-300 group-hover:border-ink-900 group-hover:bg-ink-900 group-hover:text-accent">
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <div>
                  <p className="text-[13px] leading-6 text-ink-500">
                    {discipline.line}
                  </p>
                  <p className="mt-3 text-[11px] text-ink-400">
                    {discipline.count}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
