
import { useState } from "react";
import axios from "axios";
import { Star, Send, LoaderCircle } from "lucide-react";

export default function ReviewForm({
  freelancerProfileId,
  onReviewAdded,
}) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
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
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://127.0.0.1:8000/api/reviews",
        {
          freelancer_profile_id: freelancerProfileId,
          rating,
          comment: comment.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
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
    <section className="w-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">

      <div className="mb-5">
        <h2 className="text-lg font-semibold text-zinc-900">
          Write a review
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Share your experience working with this freelancer.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Rating */}
        <div>
          <label className="mb-3 block text-sm font-medium text-zinc-700">
            Your rating
          </label>

          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Rate ${star} out of 5`}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={27}
                  className={`transition-colors ${
                    star <= (hoverRating || rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-zinc-300"
                  }`}
                />
              </button>
            ))}

            <span className="ml-2 text-sm text-zinc-500">
              {rating > 0 ? `${rating}/5` : "Select rating"}
            </span>
          </div>
        </div>

        {/* Comment */}
        <div>
          <label
            htmlFor="review-comment"
            className="mb-2 block text-sm font-medium text-zinc-700"
          >
            Your feedback
          </label>

          <textarea
            id="review-comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={1000}
            placeholder="Tell others about your experience..."
            className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-800 outline-none transition focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-100"
          />

          <p className="mt-1 text-right text-xs text-zinc-400">
            {comment.length}/1000
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Success */}
        {success && (
          <p className="rounded-lg bg-lime-50 px-3 py-2 text-sm text-green-700">
            {success}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send size={16} />
              Submit review
            </>
          )}
        </button>

      </form>
    </section>
  );
}
