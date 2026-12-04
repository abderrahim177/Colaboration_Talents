
export default function CategoryNavigationSkeleton() {
  return (
    <div className="mb-6 flex items-center gap-1.5 overflow-hidden border-b border-zinc-200 pb-3">

      {[70, 105, 145, 105, 100, 85].map((width, index) => (
        <div
          key={index}
          className="shrink-0 animate-pulse rounded-lg bg-zinc-100"
          style={{
            width: `${width}px`,
            height: "34px",
          }}
        />
      ))}

    </div>
  );
}
