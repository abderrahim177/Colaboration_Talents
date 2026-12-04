import { Star } from "lucide-react";

export default function ReviewsCard({ freelancer }) {
  const reviews = freelancer.clientReviews || [];

  // if (!reviews.length) return null;

  return (
    <section className="rounded-2xl shadow-sm shadow-gary-800 border border-zinc-200 bg-white p-5">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-900">
          Client Reviews
        </h2>

        <button className="text-xs font-medium text-violet-600 hover:text-violet-800">
          View all
        </button>
      </div>

      <div className="space-y-4">

        {reviews.slice(0, 2).map((review, index) => (
          <article
            key={review.id || index}
            className="border-b border-zinc-100 pb-4 last:border-0 last:pb-0"
          >

            <div className="flex items-start justify-between gap-3">

              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
                  {review.initials ||
                    review.name?.slice(0, 2).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-zinc-900">
                    {review.name}
                  </h3>

                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={11}
                        className={
                          i < (review.rating || 5)
                            ? "fill-amber-400 text-amber-400"
                            : "text-zinc-200"
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              <span className="shrink-0 text-[10px] text-zinc-400">
                {review.date}
              </span>

            </div>

            <p className="mt-3 text-xs leading-5 text-zinc-500">
              "{review.comment}"
            </p>

          </article>
        ))}

      </div>

    </section>
  );
}