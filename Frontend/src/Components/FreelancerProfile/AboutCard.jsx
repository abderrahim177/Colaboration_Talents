export default function AboutCard({ freelancer }) {
  return (
    <section className="rounded-2xl shadow-sm shadow-gary-800 border border-zinc-200 bg-white p-5">

      <div className="mb-4 flex items-center gap-2">
        <div className="h-5 w-1 rounded-full bg-[#ccf45f]" />

        <h2 className="text-base font-semibold text-zinc-900">
          About Me
        </h2>
      </div>

      <p className="whitespace-pre-line text-sm leading-6 text-zinc-600">
        {freelancer.description}
      </p>

    </section>
  );
}