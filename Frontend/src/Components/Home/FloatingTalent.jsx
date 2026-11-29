import { Star } from "lucide-react";

export default function FloatingTalent({
  name,
  role,
  rating,
  initials,
  position,
  color,
}) {
  return (
    <div
      className={`absolute ${position} z-20 hidden sm:block`}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-zinc-200/80 bg-white/95 px-3 py-2 shadow-[0_3px_12px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]">

        <div
          className={`flex size-8 items-center justify-center rounded-full ${color} text-[10px] font-medium text-zinc-700`}
        >
          {initials}
        </div>

        <div>
          <p className="whitespace-nowrap text-[10px] font-medium text-zinc-900">
            {name}
          </p>

          <p className="whitespace-nowrap text-[9px] text-zinc-500">
            {role}
          </p>

          <div className="mt-0.5 flex items-center gap-1">
            <Star size={9} className="fill-amber-400 text-amber-400" />

            <span className="text-[9px] font-medium text-zinc-700">
              {rating}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}