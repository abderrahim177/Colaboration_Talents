import { useRef } from "react";
import { MapPin, ArrowUpRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SaveFreelancerButton from "../saved/SaveVideoButton";
import { useLang } from "../../lib/i18n";
import { localizeProfile } from "../../lib/demoData";

const avatarStyles = [
  "from-[#EEF7D9] to-[#DCEBB4] text-[#4E6B14]",
  "from-[#E6EEF9] to-[#D3E2F6] text-[#2E5A8C]",
  "from-[#F3EAFB] to-[#E6D8F7] text-[#6B3F94]",
  "from-[#FDEDE4] to-[#F9DDCB] text-[#9A5A32]",
  "from-[#FBE9EF] to-[#F6D5E0] text-[#95405C]",
  "from-[#E4F4F2] to-[#CDE9E4] text-[#2F6E68]",
  "from-[#EDF1E6] to-[#DEE7D1] text-[#4E6B37]",
];

const availabilityStyles = {
  available: "chip chip-available",
  busy: "chip chip-busy",
  "part-time": "chip chip-part",
};

export default function FreelancerCard({ freelancer, currentUser, index = 0 }) {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const { t, lang } = useLang();

  const data = localizeProfile(freelancer, lang);

  const initials = data.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const avatarStyle = avatarStyles[data.id % avatarStyles.length];
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const isOwnProfile = Number(currentUser?.id) === Number(data.user_id);

  const availabilityKey =
    data.availability === "part-time"
      ? "common.partTime"
      : data.availability === "busy"
        ? "common.booked"
        : "common.available";

  const handleMove = (event) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `translateY(-4px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = "";
  };

  const handleViewProfile = () => {
    navigate(`/freelancers/${data.id}`, {
      state: { freelancerData: data },
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="tilt-card group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface p-5"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="sheen pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative">
            <span
              className={`flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-[12px] font-semibold ${avatarStyle}`}
            >
              {initials || "U"}
            </span>
            {data.availability === "available" && (
              <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 border-surface bg-accent-strong" />
            )}
          </span>

          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold tracking-[-0.01em] text-fg">
              {data.name}
            </h3>

            <p className="mt-0.5 truncate text-[12px] text-fg-muted">
              {data.professional_title}
            </p>
          </div>
        </div>

        {!isOwnProfile && (
          <SaveFreelancerButton
            freelancerId={data.id}
            initialSaved={data.is_favorite > 0}
          />
        )}
      </div>

      <p className="mt-4 line-clamp-2 min-h-[38px] text-[12.5px] leading-[1.7] text-fg-muted">
        {data.description}
      </p>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-canvas px-2 py-1 text-[10.5px] font-medium text-fg-soft transition-colors duration-300 group-hover:bg-accent-soft group-hover:text-[#4F6B12]"
          >
            {skill}
          </span>
        ))}

        {skills.length > 3 && (
          <span className="rounded-lg bg-canvas px-2 py-1 text-[10.5px] font-medium text-fg-subtle">
            +{skills.length - 3}
          </span>
        )}
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[18px] font-semibold tracking-[-0.02em] text-fg">
              ${data.hourly_rate}
            </span>
            <span className="text-[11px] text-fg-subtle">
              {t("common.perHour")}
            </span>
          </div>

          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-fg-subtle">
            <MapPin size={11} />
            <span className="truncate">{data.location || t("common.morocco")}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span
            className={`${
              availabilityStyles[data.availability] ||
              "chip bg-canvas text-fg-muted"
            }`}
          >
            {t(availabilityKey)}
          </span>

          {!isOwnProfile ? (
            <button
              onClick={handleViewProfile}
              className="inline-flex items-center gap-1.5 rounded-full bg-strong px-3.5 py-2 text-[11px] font-semibold text-on-strong transition-all duration-300 hover:opacity-90"
            >
              {t("common.viewProfile")}
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[10.5px] font-semibold text-[#4F6B12]">
              <Star size={11} className="fill-[#7FA02A] text-[#7FA02A]" />
              {t("common.yourProfile")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
