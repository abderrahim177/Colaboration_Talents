import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import { useLang } from "../../lib/i18n";

const disciplines = [
  { key: "d1" },
  { key: "d2" },
  { key: "d3" },
  { key: "d4" },
  { key: "d5" },
];

export default function Disciplines() {
  const { t } = useLang();
  return (
    <section className="border-b border-line bg-canvas/60">
      <div className="shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-fg-subtle">{t("home.discEyebrow")}</p>
            <h2 className="mt-3 max-w-[460px] text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-fg sm:text-[38px]">
              {t("home.discTitle")}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <Link
              to="/freelancers"
              className="group inline-flex items-center gap-1.5 rounded-full border border-fg-subtle/60 bg-surface px-4 py-2.5 text-[13px] font-medium text-fg transition-colors hover:border-ink-900"
            >
              {t("home.browseEveryone")}
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((discipline, index) => (
            <Reveal
              key={t(`disc.${discipline.key}.name`)}
              delay={index * 80}
              className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <Link
                to="/freelancers"
                className="group flex h-full flex-col justify-between gap-8 rounded-[22px] border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-fg-subtle hover:shadow-[0_28px_60px_-40px_rgba(13,18,16,0.5)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-fg">
                    {t(`disc.${discipline.key}.name`)}
                  </h3>

                  <span className="flex size-8 items-center justify-center rounded-full border border-line text-fg-subtle transition-all duration-300 group-hover:border-ink-900 group-hover:bg-strong group-hover:text-accent">
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                <div>
                  <p className="text-[13px] leading-6 text-fg-muted">
                    {t(`disc.${discipline.key}.line`)}
                  </p>
                  <p className="mt-3 text-[11px] text-fg-subtle">
                    {t(`disc.${discipline.key}.tech`)}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
