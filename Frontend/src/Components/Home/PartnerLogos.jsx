const brands = ["Vario", "Luvy", "Versel", "Polka", "Opus", "Spark"];

export default function PartnerLogos() {
  return (
    <section className="border-b border-line bg-white">
      <div className="shell py-12">
        <p className="eyebrow text-center text-ink-300">
          Teams building with CoLab
        </p>

        <div className="marquee relative mt-7 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

          <div className="marquee-track items-center gap-14">
            {[...brands, ...brands].map((brand, index) => (
              <span
                key={`${brand}-${index}`}
                className="shrink-0 text-[19px] font-semibold tracking-[-0.02em] text-ink-300 transition-colors duration-300 hover:text-ink-800"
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
