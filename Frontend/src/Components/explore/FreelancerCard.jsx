
import { MapPin, ArrowUpRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SaveFreelancerButton from "../saved/SaveFreelancerButton";
// Colors for freelancer avatars
const avatarColors = [
  "bg-lime-100 text-lime-700",
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700",
  "bg-pink-100 text-pink-700",
  "bg-cyan-100 text-cyan-700",
  "bg-emerald-100 text-emerald-700",
];

export default function FreelancerCard({ freelancer ,currentUser }) {
  const navigate = useNavigate();

  // Generate initials from name
  const initials = freelancer.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Get a stable random-looking color based on freelancer ID
  const avatarColor =
    avatarColors[freelancer.id % avatarColors.length];

  const skills = Array.isArray(freelancer.skills)
    ? freelancer.skills
    : [];

  const handleViewProfile = () => {
    navigate(`/freelancers/${freelancer.id}`, {
      state: { freelancerData: freelancer },
    });
  };
  const isOwnProfile = Number(currentUser?.id) === Number(freelancer.user_id); 
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]">

      {/* Profile */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">

          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${avatarColor}`}
          >
            {initials || "U"}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold text-zinc-900">
              {freelancer.name}
            </h3>

            <p className="mt-0.5 truncate text-[13px] text-zinc-500">
              {freelancer.professional_title}
            </p>
          </div>
        </div>

        {/* favourit freelancer */}
        {!isOwnProfile && (
          <SaveFreelancerButton 
          freelancerId={freelancer.id}
          initialSaved={freelancer.is_favorite > 0}
        />
        )}
      </div>

      {/* Service & Price */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <h3 className="line-clamp-1 text-[17px] font-bold text-zinc-900">
          {freelancer.professional_title}
        </h3>

        <span className="shrink-0 text-[14px] font-semibold text-zinc-900">
          ${freelancer.hourly_rate}/hr
        </span>
      </div>

      {/* Info */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
          {freelancer.experience_level}
        </span>

        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
            freelancer.availability === "available"
              ? "bg-lime-50 text-lime-700"
              : freelancer.availability === "busy"
              ? "bg-red-50 text-red-600"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          {freelancer.availability}
        </span>
      </div>

      {/* Description */}
      <p className="mt-3 line-clamp-2 min-h-[40px] text-[13px] leading-[1.65] text-zinc-500">
        {freelancer.description}
      </p>

      {/* Skills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-zinc-50 px-2 py-1 text-[11px] font-semibold text-zinc-600 transition group-hover:bg-zinc-100"
          >
            {skill}
          </span>
        ))}

        {skills.length > 3 && (
          <span className="rounded-md bg-zinc-50 px-2 py-1 text-[11px] font-semibold text-zinc-500">
            +{skills.length - 3}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 mt-4">
        <div className="flex items-center gap-1 text-[10px] text-zinc-400">
          <MapPin size={12} />
          <span>{freelancer.location || 'Morocco'}</span>
        </div>
        {!isOwnProfile ? (
          <button
          onClick={handleViewProfile}
          className="flex items-center gap-1 rounded-2xl bg-[#ccf45f] px-2 py-1 text-[10px] font-bold text-black transition hover:bg-[#bce34e]"
        >
          View profile

          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
        ):
        (
          <div className="bg-blue-100 py-1 px-4 rounded-md">
            <p className="text-blue-500 font-bold">you</p>
          </div>
        )
        }
      </div>
    </article>
  );
}
