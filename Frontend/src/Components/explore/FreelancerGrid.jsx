import FreelancerCard from "./FreelancerCard";

export default function FreelancerGrid({ freelancers }) {
  if (!freelancers.length) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 py-16 text-center">
        <p className="text-[13px] font-medium text-zinc-900">
          No freelancers found
        </p>

        <p className="mt-1 text-[11px] text-zinc-500">
          Try another category to discover more talents.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {freelancers.map((freelancer) => (
        <FreelancerCard
          key={freelancer.id}
          freelancer={freelancer}
        />
      ))}
    </div>
  );
}