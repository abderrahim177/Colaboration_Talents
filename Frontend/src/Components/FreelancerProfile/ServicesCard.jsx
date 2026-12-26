import { ArrowUpRight, Clock } from "lucide-react";
import { useLang } from "../../lib/i18n";

export default function ServicesCard({ freelancer }) {
  const { t } = useLang();
  const services = freelancer.services?.length
    ? freelancer.services
    : [
        {
          title: freelancer.professional_title,
          description: freelancer.description,
          price: freelancer.hourly_rate,
          delivery: "3–7 days",
        },
      ];

  return (
    <section
      id="services"
      className="scroll-mt-28 rounded-[22px] border border-line bg-surface p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-1 rounded-full bg-accent-strong" />
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
            {t("profile.services")}
          </h2>
        </div>
      </div>

      <div className="space-y-2.5">
        {services.map((service, index) => {
          const title =
            typeof service === "string" ? service : service.title || service;
          const description =
            typeof service === "string"
              ? t("profile.serviceScoped")
              : service.description;

          return (
            <article
              key={index}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-line-soft bg-canvas/60 p-4 transition-colors duration-300 hover:border-line hover:bg-canvas sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <h3 className="text-[13.5px] font-semibold text-fg">
                  {title}
                </h3>

                <p className="mt-1 line-clamp-2 text-[12px] leading-6 text-fg-muted">
                  {description}
                </p>

                <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-fg-subtle">
                  <Clock size={12} />
                  {t("profile.delivery")}: {service.delivery || "3–7 days"}
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 sm:border-l sm:border-line sm:pl-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
                    {t("profile.startingAt")}
                  </p>
                  <p className="text-[16px] font-semibold tracking-[-0.02em] text-fg">
                    ${service.price || freelancer.hourly_rate}
                  </p>
                </div>

                <button
                  onClick={() => alert(t("profile.serviceSoon"))}
                  className="flex size-9 items-center justify-center rounded-full bg-strong text-on-strong transition-colors duration-300 hover:opacity-90"
                  aria-label="View service"
                >
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
