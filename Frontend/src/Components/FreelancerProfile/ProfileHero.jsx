import { MapPin, BriefcaseBusiness, BadgeCheck, Send, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { me } from "../services/authService";

function initialsOf(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U"
  );
}

function availabilityLabel(value) {
  if (value === "part-time") return "Part-time";
  if (value === "busy") return "Booked";
  if (value === "available") return "Available";
  return value || "Available";
}

export default function ProfileHero({ freelancer }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        return;
      }

      try {
        const userData = await me();
        setUser(userData);
      } catch {
        setUser(null);
      }
    };

    getUser();
  }, []);

  const isCurrentUser = user?.id === Number(freelancer.user_id);

  return (
    <section className="relative overflow-hidden rounded-[26px] border border-line bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[110px] bg-[linear-gradient(120deg,#F6F7F3_0%,#EFF5DF_45%,#F6F7F3_100%)]" />
      <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-accent/25 blur-3xl" />

      <div className="relative px-6 pb-6 pt-8 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-[22px] border-4 border-white bg-ink-900 text-[22px] font-semibold text-accent shadow-[0_18px_40px_-24px_rgba(13,18,16,0.6)] sm:size-[88px]">
              {initialsOf(freelancer.name)}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink-900 sm:text-[32px]">
                  {freelancer.name}
                </h1>

                <BadgeCheck size={19} className="text-[#3E7BD1]" />
              </div>

              <p className="mt-1 text-[14px] font-medium text-ink-600">
                {freelancer.professional_title}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-ink-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-ink-400" />
                  {freelancer.location || "Morocco"}
                </span>

                <span className="hidden size-1 rounded-full bg-line sm:block" />

                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness size={13} className="text-ink-400" />
                  {freelancer.experience_level || "Intermediate"}
                </span>

                <span className="hidden size-1 rounded-full bg-line sm:block" />

                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} className="text-ink-400" />
                  {availabilityLabel(freelancer.availability)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="rounded-2xl border border-line bg-white px-4 py-3 text-right">
              <p className="text-[10px] uppercase tracking-[0.12em] text-ink-400">
                Rate
              </p>
              <p className="mt-0.5 text-[18px] font-semibold tracking-[-0.02em] text-ink-900">
                ${freelancer.hourly_rate}
                <span className="ml-0.5 text-[11px] font-normal text-ink-400">
                  /hr
                </span>
              </p>
            </div>

            {isCurrentUser && (
              <button className="inline-flex items-center gap-2 rounded-2xl bg-ink-900 px-4 py-3 text-[12.5px] font-medium text-white transition-colors hover:bg-ink-800">
                <Send size={14} className="text-accent" />
                Update profile
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
