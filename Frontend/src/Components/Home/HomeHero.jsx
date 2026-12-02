import { ArrowRight } from "lucide-react";
import MoroccoVisual from "./MoroccoVisual";
import FloatingTalent from "./FloatingTalent";
import { Link } from "react-router-dom";

export default function HomeHero() {
  return (
    <section className="relative flex min-h-[690px] flex-col items-center overflow-hidden px-5 pt-12">

      {/* Dotted background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "radial-gradient(#d4d4d8 0.8px, transparent 0.8px)",
          backgroundSize: "7px 7px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 40%, transparent 85%)",
        }}
      />

      {/* NEW Morocco map background */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.18]">
        <MoroccoVisual />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-[760px] text-center">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[10px] shadow-sm">
          <span className="rounded-full bg-[#d9ff70] px-2 py-0.5 font-medium text-zinc-900">
            Get Started
          </span>

          <span className="text-zinc-600">
            Build your dream team in Morocco
          </span>
        </div>

        <h1 className="text-[42px] font-semibold leading-[1.08] tracking-[-2px] text-zinc-900 sm:text-[54px] md:text-[64px]">
          Build your next project
          <br />

          with Morocco's{" "}
          <span className="relative inline-block">
            <span className="relative z-10">top talent</span>

            <span className="absolute bottom-[4px] left-0 right-0 -z-0 h-[16px] rotate-[-2deg] rounded-full bg-[#d9ff70] sm:h-[20px]" />
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-[520px] text-[13px] leading-6 text-zinc-500">
          Discover talented Moroccan freelancers and bring
          your ideas to life with the right team.
        </p>

        <Link
          to="/freelancers"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d9ff70] px-5 py-3 text-[12px] font-medium text-zinc-900 shadow-sm transition hover:bg-[#ccf45f] hover:shadow-md"
        >
          Explore talents
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Morocco visual - OLD ONE, KEEP IT */}
      <div className="relative mt-12 w-full max-w-[920px] flex-1">
        <MoroccoVisual />

        <FloatingTalent
          name="Yassine Amrani"
          role="UI/UX Designer"
          rating="4.9"
          initials="YA"
          position="left-[8%] top-[17%]"
          color="bg-violet-100"
        />

        <FloatingTalent
          name="Omar Bennis"
          role="Graphic Designer"
          rating="4.8"
          initials="OB"
          position="left-[38%] top-[11%]"
          color="bg-orange-100"
        />

        <FloatingTalent
          name="Sara El Idrissi"
          role="Frontend Developer"
          rating="5.0"
          initials="SE"
          position="right-[8%] top-[17%]"
          color="bg-emerald-100"
        />

        <FloatingTalent
          name="Mehdi Alaoui"
          role="Full Stack Developer"
          rating="4.9"
          initials="MA"
          position="left-[22%] top-[48%]"
          color="bg-sky-100"
        />

        <FloatingTalent
          name="Imane Chraibi"
          role="Content Designer"
          rating="4.9"
          initials="IC"
          position="right-[24%] top-[48%]"
          color="bg-pink-100"
        />
      </div>
    </section>
  );
}