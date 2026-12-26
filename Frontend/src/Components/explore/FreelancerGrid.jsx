import FreelancerCard from "./FreelancerCard";
import FreelancerCardSkeleton from "../Skiliton/freelancerSkiliton";
import { useLang } from "../../lib/i18n";

export default function FreelancerGrid({ freelancers, loading, currentUser }) {
  const { t } = useLang();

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
      <div className="rounded-[22px] border border-dashed border-line bg-canvas/60 py-20 text-center">
        <p className="text-[14px] font-semibold text-fg">{t("explore.empty")}</p>

        <p className="mx-auto mt-1.5 max-w-[320px] text-[12px] leading-6 text-fg-muted">
          {t("explore.emptyBody")}
        </p>
      </div>
    );
  }

  return (
    <div
      data-m="grid"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {freelancers.map((freelancer, index) => (
        <FreelancerCard
          key={freelancer.id}
          freelancer={freelancer}
          currentUser={currentUser}
          index={index}
        />
      ))}
    </div>
  );
}
