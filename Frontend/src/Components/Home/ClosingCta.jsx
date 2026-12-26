import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";

export default function ClosingCta() {
  return (
    <section className="bg-white">
      <div className="shell py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-ink-950 px-7 py-14 text-white sm:px-14">
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
            <div className="pointer-events-none absolute -right-24 -top-24 size-[380px] rounded-full bg-[radial-gradient(circle,rgba(207,245,95,0.22),transparent_65%)] blur-2xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="max-w-[520px] text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px]">
                  Your next collaborator is already here
                </h2>

                <p className="mt-4 max-w-[440px] text-[13px] leading-6 text-white/55">
                  Create a profile so people can find you, or browse the talent
                  already on the platform.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/add-project"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[13px] font-semibold text-ink-950 transition-all duration-300 hover:bg-accent-strong"
                >
                  Create your profile
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  to="/freelancers"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[13px] font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
                >
                  Explore talent
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
