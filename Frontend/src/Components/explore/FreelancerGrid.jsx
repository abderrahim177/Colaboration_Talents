
import FreelancerCard from "./FreelancerCard";
import FreelancerCardSkeleton from "../Skiliton/freelancerSkiliton";

export default function FreelancerGrid({ freelancers, loading, currentUser }) {

  // Loading state
  if (loading) {
    return (
      <div className=" grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <FreelancerCardSkeleton key={index} />
        ))}
      </div>
    );
  }
  // Empty state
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

  // Freelancers list
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {freelancers.map((freelancer) => (
        <FreelancerCard
          key={freelancer.id}
          freelancer={freelancer}
          currentUser={currentUser}
        />
      ))}
    </div>
  );
}
