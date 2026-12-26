import { Search, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ExploreTitle({
  query = "",
  onQueryChange,
  total = 0,
}) {
  const navigate = useNavigate();

  return (
    <div className="border-b border-line pb-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-ink-400">Talent directory</p>

          <h1 className="mt-2.5 text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink-900 sm:text-[44px]">
            Explore talent
          </h1>

          <p className="mt-3 max-w-[460px] text-[13px] leading-6 text-ink-500">
            {total > 0
              ? `${total} people on CoLab right now, across design, code, motion, marketing and copy.`
              : "People on CoLab across design, code, motion, marketing and copy."}
          </p>
        </div>

        <button
          onClick={() => navigate("/add-project")}
          className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-[13px] font-medium text-white transition-all duration-300 hover:bg-ink-800 hover:shadow-[0_16px_40px_-20px_rgba(13,18,16,0.8)]"
        >
          <SlidersHorizontal size={14} className="text-accent" />
          Post a project
        </button>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-[340px]">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
          />

          <input
            value={query}
            onChange={(event) => onQueryChange?.(event.target.value)}
            placeholder="Search by name, role or skill"
            className="h-11 w-full rounded-full border border-line bg-white pl-10 pr-4 text-[13px] text-ink-900 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5"
          />
        </div>

        <p className="text-[12px] text-ink-400">
          Tip: try <span className="text-ink-700">&ldquo;React&rdquo;</span> or{" "}
          <span className="text-ink-700">&ldquo;motion&rdquo;</span>
        </p>
      </div>
    </div>
  );
}
