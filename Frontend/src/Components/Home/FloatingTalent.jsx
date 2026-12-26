export default function FloatingTalent({
  name,
  role,
  initials,
  position = "",
  delay = 0,
}) {
  return (
    <div className={`absolute ${position} z-20 hidden sm:block`}>
      <div
        className="floaty flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2 backdrop-blur-md transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.1]"
        style={{ animationDelay: `${delay}ms` }}
      >
        <span className="flex size-8 items-center justify-center rounded-xl bg-accent/15 text-[10px] font-semibold text-accent">
          {initials}
        </span>

        <div>
          <p className="whitespace-nowrap text-[11px] font-medium text-white">
            {name}
          </p>
          <p className="whitespace-nowrap text-[10px] text-white/45">{role}</p>
        </div>
      </div>
    </div>
  );
}
