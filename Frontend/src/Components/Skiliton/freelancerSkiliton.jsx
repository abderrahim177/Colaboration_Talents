
export default function FreelancerCardSkeleton() {
  return (
    <article className="flex h-full animate-pulse flex-col rounded-2xl border border-zinc-200/90 bg-white p-4">

      {/* Profile */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">

          {/* Avatar */}
          <div className="size-10 shrink-0 rounded-full bg-zinc-200" />

          {/* Name & Title */}
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-3.5 w-24 rounded-md bg-zinc-200" />
            <div className="h-3 w-32 rounded-md bg-zinc-100" />
          </div>
        </div>

        {/* Rating */}
        <div className="flex shrink-0 items-center gap-1">
          <div className="size-3 rounded-full bg-zinc-200" />
          <div className="h-3 w-8 rounded-md bg-zinc-100" />
        </div>
      </div>

      {/* Service & Price */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="h-5 w-36 rounded-md bg-zinc-200" />
        <div className="h-4 w-16 rounded-md bg-zinc-200" />
      </div>

      {/* Info */}
      <div className="mt-3 flex gap-1.5">
        <div className="h-6 w-20 rounded-full bg-zinc-100" />
        <div className="h-6 w-24 rounded-full bg-zinc-100" />
      </div>

      {/* Description */}
      <div className="mt-3 min-h-[40px] space-y-2">
        <div className="h-3 w-full rounded-md bg-zinc-100" />
        <div className="h-3 w-4/5 rounded-md bg-zinc-100" />
      </div>

      {/* Skills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <div className="h-6 w-14 rounded-md bg-zinc-100" />
        <div className="h-6 w-20 rounded-md bg-zinc-100" />
        <div className="h-6 w-16 rounded-md bg-zinc-100" />
      </div>

      {/* Footer */}
      <div className="mt-auto mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
        <div className="flex items-center gap-1">
          <div className="size-3 rounded-full bg-zinc-200" />
          <div className="h-3 w-14 rounded-md bg-zinc-100" />
        </div>

        <div className="h-7 w-24 rounded-2xl bg-lime-100" />
      </div>

    </article>
  );
}
