import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useLang } from "../../lib/i18n";

export default function PortfolioCard({ freelancer }) {
  const { t } = useLang();
  const portfolio = freelancer.portfolio;

  if (!portfolio) return null;

  return (
    <section
      id="portfolio"
      className="scroll-mt-28 rounded-[22px] border border-line bg-surface p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
          {t("profile.portfolio")}
        </h2>
      </div>

      <a
        href={portfolio}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 rounded-2xl border border-line-soft bg-canvas/60 p-3.5 transition-colors duration-300 hover:border-line hover:bg-canvas"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface text-fg-muted shadow-sm">
            <ExternalLink size={15} />
          </span>

          <div className="min-w-0">
            <h3 className="text-[12.5px] font-medium text-fg">
              {t("profile.viewPortfolio")}
            </h3>

            <p className="mt-0.5 truncate text-[11px] text-fg-subtle">
              {portfolio}
            </p>
          </div>
        </div>

        <ArrowUpRight
          size={15}
          className="shrink-0 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </section>
  );
}
