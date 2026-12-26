import { Star } from "lucide-react";
import { useLang } from "../../lib/i18n";

export default function ReviewsCard({ freelancer }) {
  const { t } = useLang();
  const reviews = freelancer.clientReviews || [];

  return (
    <section
      id="reviews"
      className="scroll-mt-28 rounded-[22px] border border-line bg-surface p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
          {t("profile.reviews")}
        </h2>

        {reviews.length > 0 && (
          <span className="text-[11px] text-fg-subtle">
            {reviews.length} {t("profile.total")}
          </span>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-canvas/50 px-4 py-6 text-center text-[12px] text-fg-muted">
          {t("profile.noReviews")}
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.slice(0, 2).map((review, index) => (
            <article
              key={review.id || index}
              className="border-b border-line-soft pb-4 last:border-0 last:pb-0"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-canvas text-[10px] font-semibold text-fg-soft">
                    {review.initials || review.name?.slice(0, 2).toUpperCase()}
                  </span>

                  <div>
                    <h3 className="text-[12px] font-semibold text-fg">
                      {review.name}
                    </h3>

                    <div className="mt-1 flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={10}
                          className={
                            starIndex < (review.rating || 5)
                              ? "fill-[#E7B23A] text-[#E7B23A]"
                              : "text-line"
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <span className="shrink-0 text-[10px] text-fg-subtle">
                  {review.date}
                </span>
              </div>

              <p className="mt-3 text-[12px] leading-6 text-fg-muted">
                &ldquo;{review.comment}&rdquo;
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
