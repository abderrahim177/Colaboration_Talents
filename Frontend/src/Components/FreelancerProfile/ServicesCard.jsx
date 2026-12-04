import { ArrowUpRight, Clock } from "lucide-react";

export default function ServicesCard({ freelancer }) {
  const services = freelancer.services?.length
    ? freelancer.services
    : [
        {
          title: freelancer.service,
          description: freelancer.description,
          price: freelancer.hourly_rate,
          delivery: freelancer.delivery || "3–7 days",
        },
      ];

  return (
    <section className="rounded-2xl shadow-sm shadow-gary-800 border border-zinc-200 bg-white p-5">

      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-5 w-1 rounded-full bg-[#ccf45f]" />

          <h2 className="text-base font-semibold text-zinc-900">
            My Services
          </h2>
        </div>

        <button className="flex items-center gap-1 text-xs font-medium text-[#ccf45f] hover:text-[#ccf45f]">
          View all
          <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="space-y-3">

        {services.map((service, index) => (
          <article
            key={index}
            className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-100 bg-zinc-50/60 p-4 sm:flex-row sm:items-center"
          >

            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-zinc-900">
                {service.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-zinc-500">
                {service.description}
              </p>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400">
                <Clock size={13} />
                Delivery: {service.delivery || "3–7 days"}
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-4 sm:border-l sm:border-zinc-200 sm:pl-4">

              <div>
                <p className="text-[11px] text-zinc-400">
                  Starting at
                </p>

                <p className="text-lg font-bold text-zinc-900">
                  ${service.price}
                </p>
              </div>

              <button
                onClick={() => alert("Service details coming soon!")}
                className="flex size-9 items-center justify-center rounded-full bg-[#a3c94a] text-white transition hover:bg-[#ccf45f]"
              >
                <ArrowUpRight size={16} />
              </button>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}