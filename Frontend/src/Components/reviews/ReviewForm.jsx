import { useState } from "react";
import { Star, Send, LoaderCircle } from "lucide-react";
import api, { authHeaders } from "../Api/axios";

export default function ReviewForm({ freelancerProfileId, onReviewAdded }) {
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
      setError("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write your review.");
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

      setSuccess("Your review has been submitted successfully!");
      setRating(0);
      setComment("");

      onReviewAdded?.(response.data.review);
    } catch (err) {
      console.error("Review error:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[22px] border border-line bg-white p-6">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
        Write a review
      </h2>
      <p className="mt-1 text-[12px] text-ink-500">
        Share your experience working with this person.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="mb-2 block text-[11px] font-semibold text-ink-700">
            Your rating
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

            <span className="ml-2 text-[11px] text-ink-400">
              {rating > 0 ? `${rating}/5` : "Select"}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="review-comment"
            className="mb-2 block text-[11px] font-semibold text-ink-700"
          >
            Your feedback
          </label>

          <textarea
            id="review-comment"
            rows={4}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={1000}
            placeholder="Tell others about your experience..."
            className="w-full resize-none rounded-xl border border-line bg-canvas/60 px-3.5 py-3 text-[12.5px] text-ink-800 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-ink-400 focus:bg-white focus:ring-4 focus:ring-ink-900/5"
          />

          <p className="mt-1 text-right text-[10.5px] tabular-nums text-ink-400">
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
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-ink-800 disabled:opacity-60"
        >
          {loading ? (
            <>
              <LoaderCircle size={14} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send size={13} className="text-accent" />
              Submit review
            </>
          )}
        </button>
      </form>
    </section>
  );
}
