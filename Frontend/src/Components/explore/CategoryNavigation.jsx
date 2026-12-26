import { useLang } from "../../lib/i18n";

export default function CategoryNavigation({
categories,
  activeCategory,
  onCategoryChange,
  counts = {},
}) {
  const { t } = useLang();

  return (
    <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-1">
      {categories.map((category) => {
        const active = activeCategory === category;
        const label =
          category === "All" ? t("common.all") : t(`categories.${category}`);

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            aria-pressed={active}
            className={`group relative shrink-0 rounded-full px-3.5 py-2 text-[12px] font-medium transition-all duration-300 ${
              active
                ? "bg-strong text-on-strong shadow-[0_10px_24px_-16px_rgba(13,18,16,0.9)]"
                : "border border-line bg-surface text-fg-muted hover:border-fg-subtle hover:text-fg"
            }`}
          >
            {label}

            {typeof counts[category] === "number" && (
              <span
                className={`ms-1.5 text-[10px] tabular-nums ${
                  active ? "opacity-60" : "text-fg-subtle"
                }`}
              >
                {counts[category]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
