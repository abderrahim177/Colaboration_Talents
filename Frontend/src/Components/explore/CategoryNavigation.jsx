export default function CategoryNavigation({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <div className="mb-6 flex items-center gap-1 overflow-x-auto border-b border-zinc-200 pb-2 scrollbar-hide">
      {categories.map((category) => {
        const active = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`shrink-0 rounded-lg px-3 py-2 text-[12px] transition-all duration-200 ${
              active
                ? "bg-zinc-100 font-medium text-zinc-900"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}