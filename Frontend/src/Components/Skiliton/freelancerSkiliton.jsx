export default function FreelancerCardSkeleton() {
  return (
    <div className="rounded-[22px] border border-line bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="skeleton size-11 rounded-2xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-3 w-1/2 rounded-full" />
          <div className="skeleton h-2.5 w-1/3 rounded-full" />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="skeleton h-4 w-16 rounded-full" />
        <div className="skeleton h-5 w-24 rounded-full" />
      </div>

      <div className="mt-5 space-y-2">
        <div className="skeleton h-2.5 w-full rounded-full" />
        <div className="skeleton h-2.5 w-4/5 rounded-full" />
      </div>

      <div className="mt-5 flex gap-2">
        <div className="skeleton h-5 w-16 rounded-lg" />
        <div className="skeleton h-5 w-20 rounded-lg" />
        <div className="skeleton h-5 w-12 rounded-lg" />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line-soft pt-4">
        <div className="skeleton h-2.5 w-24 rounded-full" />
        <div className="skeleton h-7 w-24 rounded-full" />
      </div>
    </div>
  );
}
