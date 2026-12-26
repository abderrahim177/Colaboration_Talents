export default function CategoryNavigation({
  categories,
  activeCategory,
  onCategoryChange,
  counts = {},
}) {
  return (
    <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-1">
      {categories.map((category) => {
        const active = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`group relative shrink-0 rounded-full px-3.5 py-2 text-[12px] font-medium transition-all duration-300 ${
              active
                ? "bg-ink-900 text-white shadow-[0_10px_24px_-16px_rgba(13,18,16,0.9)]"
                : "border border-line bg-white text-ink-500 hover:border-ink-300 hover:text-ink-900"
            }`}
          >
            {category}

            {typeof counts[category] === "number" && (
              <span
                className={`ml-1.5 text-[10px] tabular-nums ${
                  active ? "text-white/45" : "text-ink-300"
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
