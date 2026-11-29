const brands = ["Vario", "Luvy", "Versel", "Polka", "Opus", "Spark"];

export default function PartnerLogos() {
  return (
    <section className="border-t border-zinc-100 bg-white px-5 py-7">
      <div className="mx-auto flex max-w-[850px] flex-wrap items-center justify-center gap-x-12 gap-y-5">
        {brands.map((brand, index) => (
          <div
            key={brand}
            className="flex items-center gap-2 text-zinc-400 transition hover:text-zinc-700"
          >
            <span className="text-[15px] font-semibold tracking-tight">
              {brand}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}