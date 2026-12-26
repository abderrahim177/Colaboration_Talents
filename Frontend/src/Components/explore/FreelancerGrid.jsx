import FreelancerCard from "./FreelancerCard";
import FreelancerCardSkeleton from "../Skiliton/freelancerSkiliton";
import Reveal from "../ui/Reveal";

export default function FreelancerGrid({ freelancers, loading, currentUser }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <FreelancerCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!freelancers.length) {
    return (
      <div className="rounded-[22px] border border-dashed border-line bg-canvas/50 py-20 text-center">
        <p className="text-[14px] font-semibold text-ink-900">
          No talent matches that yet
        </p>

        <p className="mx-auto mt-1.5 max-w-[320px] text-[12px] leading-6 text-ink-500">
          Try another discipline, or clear the search to see everyone on the
          platform.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {freelancers.map((freelancer, index) => (
        <Reveal key={freelancer.id} delay={Math.min(index * 60, 360)}>
          <FreelancerCard freelancer={freelancer} currentUser={currentUser} />
        </Reveal>
      ))}
    </div>
  );
}
