import { MapPin, ArrowUpRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SaveFreelancerButton from "../saved/SaveVideoButton";

const avatarStyles = [
  "bg-[#EEF7D9] text-[#5C7A20]",
  "bg-[#E6EEF9] text-[#2E5A8C]",
  "bg-[#F3EAFB] text-[#6B3F94]",
  "bg-[#FDEDE4] text-[#9A5A32]",
  "bg-[#FBE9EF] text-[#95405C]",
  "bg-[#E4F4F2] text-[#2F6E68]",
  "bg-[#EDF1E6] text-[#4E6B37]",
];

const availabilityStyles = {
  available: "bg-accent-soft text-[#4F6B12] ring-1 ring-inset ring-[#DCEBAE]",
  busy: "bg-[#FDECEC] text-[#9B3B3B] ring-1 ring-inset ring-[#F6D4D4]",
  "part-time": "bg-[#FFF6E3] text-[#8A6216] ring-1 ring-inset ring-[#F3E2BC]",
};

function availabilityLabel(value) {
  if (value === "part-time") return "Part-time";
  if (value === "busy") return "Booked";
  if (value === "available") return "Available";
  return value || "Available";
}

export default function FreelancerCard({ freelancer, currentUser }) {
  const navigate = useNavigate();

  const initials = freelancer.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const avatarStyle = avatarStyles[freelancer.id % avatarStyles.length];
  const skills = Array.isArray(freelancer.skills) ? freelancer.skills : [];
  const isOwnProfile = Number(currentUser?.id) === Number(freelancer.user_id);

  const handleViewProfile = () => {
    navigate(`/freelancers/${freelancer.id}`, {
      state: { freelancerData: freelancer },
    });
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink-300 hover:shadow-[0_30px_60px_-42px_rgba(13,18,16,0.6)]">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex size-11 shrink-0 items-center justify-center rounded-2xl text-[12px] font-semibold ${avatarStyle}`}
          >
            {initials || "U"}
          </span>

          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
              {freelancer.name}
            </h3>

            <p className="mt-0.5 truncate text-[12px] text-ink-500">
              {freelancer.professional_title}
            </p>
          </div>
        </div>

        {!isOwnProfile && (
          <SaveFreelancerButton
            freelancerId={freelancer.id}
            initialSaved={freelancer.is_favorite > 0}
          />
        )}
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink-900">
            ${freelancer.hourly_rate}
          </span>
          <span className="pb-0.5 text-[11px] text-ink-400">/ hour</span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-medium text-ink-600">
            {freelancer.experience_level}
          </span>

          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
              availabilityStyles[freelancer.availability] ||
              "bg-canvas text-ink-500 ring-1 ring-inset ring-line"
            }`}
          >
            {availabilityLabel(freelancer.availability)}
          </span>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 min-h-[38px] text-[12.5px] leading-[1.7] text-ink-500">
        {freelancer.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-canvas px-2 py-1 text-[10.5px] font-medium text-ink-600 transition-colors duration-300 group-hover:bg-[#EFF3E7]"
          >
            {skill}
          </span>
        ))}

        {skills.length > 3 && (
          <span className="rounded-lg bg-canvas px-2 py-1 text-[10.5px] font-medium text-ink-400">
            +{skills.length - 3}
          </span>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line-soft pt-4">
        <div className="flex items-center gap-1.5 text-[11px] text-ink-400">
          <MapPin size={12} />
          <span className="truncate">{freelancer.location || "Morocco"}</span>
        </div>

        {!isOwnProfile ? (
          <button
            onClick={handleViewProfile}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-3.5 py-2 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-ink-800 group-hover:bg-ink-900"
          >
            View profile
            <ArrowUpRight
              size={12}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[10.5px] font-semibold text-[#4F6B12]">
            <Star size={11} className="fill-[#7FA02A] text-[#7FA02A]" />
            Your profile
          </span>
        )}
      </div>
    </article>
  );
}
