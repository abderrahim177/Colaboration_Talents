import { SlidersHorizontal } from "lucide-react";

export default function ExploreTitle() {
  return (
    <div className="mb-7 flex items-end justify-between">
      <div>
        <h1 className="text-[24px] font-semibold tracking-[-0.7px] text-zinc-900">
          Explore
        </h1>
      </div>

      <button className="flex size-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:shadow-sm">
        <SlidersHorizontal size={15} />
      </button>
    </div>
  );
}