import { useState } from "react";
import { Star, Send, LoaderCircle } from "lucide-react";
import api, { authHeaders } from "../Api/axios";
import { useLang } from "../../lib/i18n";

export default function ReviewForm({ freelancerProfileId, onReviewAdded }) {
  const { t } = useLang();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (rating === 0) {
      setError(t("profile.selectRating"));
      return;
    }

    if (!comment.trim()) {
      setError(t("profile.writeComment"));
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "/reviews",
        {
          freelancer_profile_id: freelancerProfileId,
          rating,
          comment: comment.trim(),
        },
        { headers: authHeaders() }
      );

      setSuccess(t("profile.reviewOk"));
      setRating(0);
      setComment("");

      onReviewAdded?.(response.data.review);
    } catch (err) {
      console.error("Review error:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
          t("profile.reviewErr")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[22px] border border-line bg-surface p-6">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
        {t("profile.writeReview")}
      </h2>
      <p className="mt-1 text-[12px] text-fg-muted">
        {t("profile.reviewLead")}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="mb-2 block text-[11px] font-semibold text-fg-soft">
            {t("profile.rating")}
          </label>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Rate ${star} out of 5`}
                className="transition-transform duration-200 hover:scale-110"
              >
                <Star
                  size={22}
                  className={`transition-colors ${
                    star <= (hoverRating || rating)
                      ? "fill-[#E7B23A] text-[#E7B23A]"
                      : "text-line"
                  }`}
                />
              </button>
            ))}

            <span className="ml-2 text-[11px] text-fg-subtle">
              {rating > 0 ? `${rating}/5` : t("profile.select")}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="review-comment"
            className="mb-2 block text-[11px] font-semibold text-fg-soft"
          >
            {t("profile.feedback")}
          </label>

          <textarea
            id="review-comment"
            rows={4}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={1000}
            placeholder={t("profile.feedbackPlaceholder")}
            className="w-full resize-none rounded-xl border border-line bg-canvas/60 px-3.5 py-3 text-[12.5px] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:border-ink-400 focus:bg-surface focus:ring-4 focus:ring-ink-900/5"
          />

          <p className="mt-1 text-right text-[10.5px] tabular-nums text-fg-subtle">
            {comment.length}/1000
          </p>
        </div>

        {error && (
          <p className="rounded-xl bg-[#FDF3F3] px-3 py-2 text-[11.5px] text-[#9B3B3B]">
            {error}
          </p>
        )}

        {success && (
          <p className="rounded-xl bg-accent-soft px-3 py-2 text-[11.5px] text-[#4F6B12]">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-strong px-5 py-2.5 text-[12px] font-semibold text-on-strong transition-colors hover:opacity-90 disabled:opacity-60"
        >
          {loading ? (
            <>
              <LoaderCircle size={14} className="animate-spin" />
              {t("profile.submitting")}
            </>
          ) : (
            <>
              <Send size={13} className="text-accent" />
              {t("profile.submit")}
            </>
          )}
        </button>
      </form>
    </section>
  );
}
