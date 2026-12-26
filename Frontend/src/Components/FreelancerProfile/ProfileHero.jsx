import { useEffect, useRef, useState } from "react";
import { MapPin, BriefcaseBusiness, BadgeCheck, Send, Clock, Star, Layers } from "lucide-react";
import { me } from "../services/authService";
import { useLang } from "../../lib/i18n";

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

function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const end = Number(target) || 0;
    let frame = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

export default function ProfileHero({ freelancer }) {
  const { t } = useLang();
  const [user, setUser] = useState(null);
  const heroRef = useRef(null);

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
  const rate = useCountUp(freelancer.hourly_rate);
  const skills = Array.isArray(freelancer.skills) ? freelancer.skills.length : 0;
  const services = Array.isArray(freelancer.services) ? freelancer.services.length : 0;
  const reviews = Array.isArray(freelancer.clientReviews)
    ? freelancer.clientReviews.length
    : 0;

  const availabilityKey =
    freelancer.availability === "part-time"
      ? "common.partTime"
      : freelancer.availability === "busy"
        ? "common.booked"
        : "common.available";

  const handleMove = (event) => {
    const node = heroRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    node.style.setProperty("--mx", `${(x * 16).toFixed(2)}px`);
    node.style.setProperty("--my", `${(y * 12).toFixed(2)}px`);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMove}
      className="rise-in relative overflow-hidden rounded-[26px] border border-line bg-surface"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(207,245,95,0.22),transparent_55%)]" />
      <div
        className="blob pointer-events-none absolute -end-16 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(207,245,95,0.35),transparent_65%)] blur-2xl"
        style={{ transform: "translate(var(--mx, 0), var(--my, 0))" }}
      />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.06] dark:opacity-[0.15]" />

      <div className="relative px-6 py-7 sm:px-8 sm:py-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative">
              <span className="absolute -inset-1.5 rounded-[26px] bg-accent/25 blur-md" />
              <span className="relative flex size-20 items-center justify-center rounded-[24px] bg-strong text-[22px] font-semibold text-on-strong shadow-[0_18px_40px_-24px_rgba(13,18,16,0.6)] sm:size-[92px]">
                {initialsOf(freelancer.name)}
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[27px] font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-[34px]">
                  {freelancer.name}
                </h1>

                <BadgeCheck size={19} className="text-[#3E7BD1]" />
              </div>

              <p className="mt-1 text-[14px] font-medium text-fg-soft">
                {freelancer.professional_title}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-fg-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-fg-subtle" />
                  {freelancer.location || t("common.morocco")}
                </span>

                <span className="hidden size-1 rounded-full bg-line sm:block" />

                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness size={13} className="text-fg-subtle" />
                  {freelancer.experience_level}
                </span>

                <span className="hidden size-1 rounded-full bg-line sm:block" />

                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} className="text-fg-subtle" />
                  {t(availabilityKey)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-stretch gap-2.5">
            <div className="rounded-2xl border border-line bg-surface px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
                {t("common.rate")}
              </p>
              <p className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em] text-fg tabular-nums">
                ${rate}
                <span className="ms-0.5 text-[11px] font-normal text-fg-subtle">
                  {t("common.perHour")}
                </span>
              </p>
            </div>

            {isCurrentUser && (
              <button className="inline-flex items-center gap-2 rounded-2xl bg-strong px-4 py-3 text-[12.5px] font-medium text-on-strong transition-opacity hover:opacity-90">
                <Send size={14} className="text-accent" />
                {t("profile.updateProfile")}
              </button>
            )}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-line pt-5">
          {[
            { icon: Star, value: reviews, label: t("common.reviews") },
            { icon: Layers, value: skills, label: t("profile.skills") },
            { icon: BriefcaseBusiness, value: services, label: t("profile.services") },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-line-soft bg-canvas/60 px-3.5 py-3 transition-colors duration-300 hover:border-line hover:bg-canvas"
              >
                <Icon
                  size={13}
                  className="text-fg-subtle transition-colors group-hover:text-[#7FA02A]"
                />
                <p className="mt-1.5 text-[18px] font-semibold tabular-nums text-fg">
                  {stat.value}
                </p>
                <p className="text-[10.5px] text-fg-subtle">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
