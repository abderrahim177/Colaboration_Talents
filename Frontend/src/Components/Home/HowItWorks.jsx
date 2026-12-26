import { UserPlus, Search, MessagesSquare } from "lucide-react";
import Reveal from "../ui/Reveal";

const steps = [
  {
    icon: UserPlus,
    title: "Create your profile",
    body: "Add your skills, your services and your rate. Your profile is what people see when they look for your discipline.",
  },
  {
    icon: Search,
    title: "Find the missing piece",
    body: "Filter talent by discipline, compare experience and availability, and save the profiles you want to come back to.",
  },
  {
    icon: MessagesSquare,
    title: "Start collaborating",
    body: "Message directly, agree the scope between yourselves, and get to work. No agency in the middle.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-b border-line bg-white">
      <div className="shell py-20">
        <Reveal className="max-w-[560px]">
          <p className="eyebrow text-ink-400">How it works</p>
          <h2 className="mt-3 text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink-900 sm:text-[38px]">
            Three steps between an idea and a team
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal key={step.title} delay={index * 110}>
                <article className="group relative h-full overflow-hidden rounded-[22px] border border-line bg-white p-6 transition-all duration-300 hover:border-ink-300 hover:shadow-[0_24px_60px_-40px_rgba(13,18,16,0.55)]">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-2xl bg-canvas text-ink-800 transition-colors duration-300 group-hover:bg-accent group-hover:text-ink-950">
                      <Icon size={17} />
                    </span>

                    <span className="text-[11px] font-semibold tabular-nums text-ink-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[16px] font-semibold tracking-[-0.01em] text-ink-900">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-6 text-ink-500">
                    {step.body}
                  </p>

                  <span className="pointer-events-none absolute -bottom-16 -right-16 size-32 rounded-full bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/20" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
