import { UserPlus, Search, MessagesSquare } from "lucide-react";
import Reveal from "../ui/Reveal";
import { useLang } from "../../lib/i18n";

const steps = [
  {
    icon: UserPlus,
    title: "home.step1Title",
    body: "home.step1Body",
  },
  {
    icon: Search,
    title: "home.step2Title",
    body: "home.step2Body",
  },
  {
    icon: MessagesSquare,
    title: "home.step3Title",
    body: "home.step3Body",
  },
];

export default function HowItWorks() {
  const { t } = useLang();
  return (
    <section className="border-b border-line bg-surface">
      <div className="shell py-20">
        <Reveal className="max-w-[560px]">
          <p className="eyebrow text-fg-subtle">{t("home.howEyebrow")}</p>
          <h2 className="mt-3 text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-fg sm:text-[38px]">
            {t("home.howTitle")}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal key={t(step.title)} delay={index * 110}>
                <article className="group relative h-full overflow-hidden rounded-[22px] border border-line bg-surface p-6 transition-all duration-300 hover:border-fg-subtle hover:shadow-[0_24px_60px_-40px_rgba(13,18,16,0.55)]">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-2xl bg-canvas text-fg transition-colors duration-300 group-hover:bg-accent group-hover:text-ink-950">
                      <Icon size={17} />
                    </span>

                    <span className="text-[11px] font-semibold tabular-nums text-fg-subtle">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[16px] font-semibold tracking-[-0.01em] text-fg">
                    {t(step.title)}
                  </h3>

                  <p className="mt-2 text-[13px] leading-6 text-fg-muted">
                    {t(step.body)}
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
