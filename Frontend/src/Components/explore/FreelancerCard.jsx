import { MapPin, ArrowUpRight, Star } from "lucide-react";
import { useNavigate} from 'react-router-dom';
export default function FreelancerCard({ freelancer }) {

  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate(`/freelancers/${freelancer.id}`, {
      state: { freelancerData: freelancer },
  });
};
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]">

      {/* Profile */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-medium ${freelancer.avatarColor || "bg-zinc-100 text-zinc-700"}`}
          >
            {freelancer.initials}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold text-zinc-900">
              {freelancer.name}
            </h3>

            <p className="mt-0.5 truncate text-[13px] text-zinc-500">
              {freelancer.title}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 text-[11px]">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          <span className="font-medium text-zinc-900">
            {freelancer.rating}
          </span>
          <span className="text-zinc-400">
            ({freelancer.reviews})
          </span>
        </div>
      </div>

      {/* Service & Price */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <h3 className="text-[20px] font-bold text-zinc-900">
          {freelancer.service}
        </h3>

        <span className="shrink-0 text-[15px] font-semibold text-zinc-900">
          From ${freelancer.price}
        </span>
      </div>

      {/* Info */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full border border-zinc-200 px-2.5 py-1 text-[15px] font-semibold text-zinc-600">
          {freelancer.experience}
        </span>

        <span className="rounded-full border border-zinc-200 px-2.5 py-1 text-[15px] font-semibold text-zinc-600">
          Project work
        </span>
      </div>

      {/* Description */}
      <p className="mt-3 line-clamp-2 min-h-[40px] text-[15px] leading-[1.65] text-zinc-500">
        {freelancer.description}
      </p>

      {/* Skills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {freelancer.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-zinc-50 px-2 py-1 text-[15px] font-bold text-zinc-600 transition group-hover:bg-zinc-100"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 mt-4">
        <div className="flex items-center gap-1 text-[10px] text-zinc-400">
          <MapPin size={12} />
          <span>{freelancer.location}</span>
        </div>

        <button
          onClick={handleViewProfile}
          className="flex items-center gap-1 bg-[#ccf45f] px-2 py-1 rounded-2xl text-[10px] font-bold text-black transition">
          View profile
          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </article>
  );
}