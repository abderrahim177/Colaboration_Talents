export default function CategoryNavigation({
  categories,
  activeCategory,
  onCategoryChange,
 }) {
  return (
    <div className=" mb-6 flex items-center gap-1.5 overflow-x-auto border-b border-zinc-200 pb-3 scrollbar-hide">
      {categories.map((category) => {
        const active = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`group relative shrink-0 rounded-lg px-3.5 py-2 text-[11px] font-semibold tracking-tight transition-all duration-300 ${
              active
                ? "bg-[#d9ff70] text-zinc-900"
                : "bg-transparent text-zinc-500 bg-zinc-50 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            <span>{category}</span>

            {/* Hover underline */}
            <span
              className={`absolute -bottom-[5px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#a3c94a] transition-all duration-300 ${
                active
                  ? "w-0"
                  : "w-0 group-hover:w-[calc(100%-24px)]"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}