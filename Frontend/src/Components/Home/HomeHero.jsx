import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import FloatingTalent from "./FloatingTalent";
import MoroccoVisual from "./MoroccoVisual";

const CollabScene = lazy(() => import("./CollabScene"));

const stats = [
  { value: "5", label: "Disciplines" },
  { value: "100%", label: "Direct contact" },
  { value: "0", label: "Agency fees" },
];

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" />

      <div className="pointer-events-none absolute -left-40 top-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(207,245,95,0.16),transparent_65%)] blur-2xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(111,140,255,0.14),transparent_65%)] blur-2xl" />

      <MoroccoVisual className="absolute inset-y-0 right-0 w-[720px] text-white/[0.09]" />

      <div className="shell relative grid items-center gap-10 pb-16 pt-[112px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-24 lg:pt-[124px]">
        <div className="relative z-10">
          <div className="rise-in inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 backdrop-blur-sm">
            <Sparkles size={12} className="text-accent" />
            <span className="text-[11px] font-medium tracking-wide text-white/70">
              A collaboration network for modern skills
            </span>
          </div>

          <h1 className="mt-6 text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[46px] lg:text-[50px]">
            Build your next project
            <br />
            with Morocco&apos;s{" "}
            <span className="relative inline-block">
              <span className="relative z-10">top talent</span>
              <span className="absolute inset-x-0 bottom-[1px] -z-0 h-[8px] rounded-full bg-accent/75" />
            </span>
          </h1>

          <p className="mt-6 max-w-[460px] text-[14px] leading-7 text-white/55">
            Designers, developers, editors and marketers who work the way you
            do. Find the person your project is missing, talk to them directly,
            and start building.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/freelancers"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[13px] font-semibold text-ink-950 transition-all duration-300 hover:bg-accent-strong hover:shadow-[0_16px_40px_-16px_rgba(207,245,95,0.8)]"
            >
              Explore talents
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/add-project"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[13px] font-medium text-white/80 transition-colors duration-300 hover:border-white/30 hover:text-white"
            >
              Post a project
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-white/10 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-[19px] font-semibold tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-white/40">{stat.label}</p>
              </div>
            ))}

            <div className="ml-auto hidden items-center gap-1.5 text-[11px] text-white/40 sm:flex">
              <ShieldCheck size={13} className="text-accent/80" />
              Verified profiles
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="size-40 rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(207,245,95,0.35),transparent_65%)] blur-2xl" />
                </div>
              }
            >
              <CollabScene />
            </Suspense>

            <FloatingTalent
              name="Yassine Amrani"
              role="UI/UX Designer"
              initials="YA"
              position="left-[2%] top-[12%]"
              delay={0}
            />

            <FloatingTalent
              name="Sara El Idrissi"
              role="Frontend Developer"
              initials="SE"
              position="right-[0%] top-[26%]"
              delay={900}
            />

            <FloatingTalent
              name="Imane Chraibi"
              role="Motion Designer"
              initials="IC"
              position="left-[8%] bottom-[16%]"
              delay={1600}
            />

            <FloatingTalent
              name="Mehdi Alaoui"
              role="Full-Stack Developer"
              initials="MA"
              position="right-[6%] bottom-[8%]"
              delay={2400}
            />
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="shell flex flex-wrap items-center gap-x-8 gap-y-3 py-4 text-[11px] text-white/35">
          <span>Design</span>
          <span className="size-1 rounded-full bg-white/20" />
          <span>Programming</span>
          <span className="size-1 rounded-full bg-white/20" />
          <span>Video &amp; Animation</span>
          <span className="size-1 rounded-full bg-white/20" />
          <span>Marketing</span>
          <span className="size-1 rounded-full bg-white/20" />
          <span>Copywriting</span>
          <span className="ml-auto hidden sm:block">
            Casablanca · Rabat · Marrakech · Azilal
          </span>
        </div>
      </div>
    </section>
  );
}
