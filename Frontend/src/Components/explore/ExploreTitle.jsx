import { Search, SlidersHorizontal, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../../lib/i18n";

export default function ExploreTitle({
query = "",
  onQueryChange,
  total = 0,
  sort = "active",
  onSortChange,
}) {
  const { t } = useLang();
  const navigate = useNavigate();

  const sorts = [
    { value: "active", label: t("explore.sortActive") },
    { value: "rate", label: t("explore.sortRate") },
    { value: "experience", label: t("explore.sortExperience") },
  ];

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -top-24 end-0 size-[320px] rounded-full bg-[radial-gradient(circle,rgba(207,245,95,0.28),transparent_68%)] blur-2xl" />

      <div className="relative flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-fg-subtle">{t("explore.eyebrow")}</p>

          <h1 className="mt-2.5 text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-[46px]">
            {t("explore.title")}
          </h1>

          <p className="mt-3 max-w-[480px] text-[13px] leading-6 text-fg-muted">
            {total === 1
              ? t("explore.leadOne", { n: total })
              : t("explore.leadMany", { n: total })}
          </p>
        </div>

        <button
          onClick={() => navigate("/add-project")}
          className="group inline-flex items-center gap-2 rounded-full bg-strong px-5 py-3 text-[13px] font-medium text-on-strong transition-all duration-300 hover:opacity-90"
        >
          <SlidersHorizontal size={14} className="text-accent" />
          {t("explore.post")}
        </button>
      </div>

      <div className="relative mt-8 flex flex-wrap items-center gap-2.5">
        <div className="relative w-full max-w-[360px]">
          <Search
            size={15}
            className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-fg-subtle"
          />

          <input
            value={query}
            onChange={(event) => onQueryChange?.(event.target.value)}
            placeholder={t("explore.search")}
            className="h-11 w-full rounded-full border border-line bg-surface ps-10 pe-9 text-[13px] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:border-fg-subtle focus:ring-4 focus:ring-ink-900/5"
          />

          {query && (
            <button
              type="button"
              onClick={() => onQueryChange?.("")}
              aria-label={t("explore.clear")}
              className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-fg-subtle transition-colors hover:text-fg"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-line bg-surface p-1">
          {sorts.map((option) => (
            <button
              key={option.value}
              onClick={() => onSortChange?.(option.value)}
              className={`rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors duration-200 ${
                sort === option.value
                  ? "bg-canvas text-fg"
                  : "text-fg-subtle hover:text-fg"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
