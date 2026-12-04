
import { ArrowUpRight, ExternalLink } from "lucide-react";

export default function PortfolioCard({ freelancer }) {
  const portfolio = freelancer.portfolio;

  if (!portfolio) return null;

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm shadow-gray-200">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-900">
          Portfolio
        </h2>
      </div>

      <a
        href={portfolio}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-xl border border-zinc-100 p-4 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <ExternalLink size={18} />
          </div>

          <div>
            <h3 className="text-sm font-medium text-zinc-900">
              View Portfolio
            </h3>

            <p className="mt-1 max-w-[220px] truncate text-xs text-zinc-500">
              {portfolio}
            </p>
          </div>
        </div>

        <ArrowUpRight
          size={17}
          className="text-zinc-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>

    </section>
  );
}
