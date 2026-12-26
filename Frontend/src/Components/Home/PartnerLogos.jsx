import { useLang } from "../../lib/i18n";

const brands = ["Vario", "Luvy", "Versel", "Polka", "Opus", "Spark"];

export default function PartnerLogos() {
  const { t } = useLang();
  return (
    <section className="border-b border-line bg-surface">
      <div className="shell py-12">
        <p className="eyebrow text-center text-fg-subtle">
          {t("home.teams")}
        </p>

        <div className="marquee relative mt-7 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />

          <div className="marquee-track items-center gap-14">
            {[...brands, ...brands].map((brand, index) => (
              <span
                key={`${brand}-${index}`}
                className="shrink-0 text-[19px] font-semibold tracking-[-0.02em] text-fg-subtle transition-colors duration-300 hover:text-fg"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
