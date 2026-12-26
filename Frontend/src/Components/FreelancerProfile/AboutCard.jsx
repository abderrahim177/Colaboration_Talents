export default function AboutCard({ freelancer }) {
  return (
    <section
      id="about"
      className="scroll-mt-28 rounded-[22px] border border-line bg-white p-6"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span className="h-4 w-1 rounded-full bg-accent-strong" />
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
          About
        </h2>
      </div>

      <p className="whitespace-pre-line text-[13px] leading-7 text-ink-600">
        {freelancer.description}
      </p>
    </section>
  );
}
