import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import api, { authHeaders } from "../Api/axios";

export default function SaveFreelancerButton({
  freelancerId,
  initialSaved = false,
}) {
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsSaved(initialSaved);
  }, [initialSaved, freelancerId]);

  const handleToggleSave = async () => {
    if (loading) return;

    setLoading(true);

    try {
      if (isSaved) {
        await api.delete(`/favorites/${freelancerId}`, {
          headers: authHeaders(),
        });

        setIsSaved(false);
      } else {
        await api.post(
          "/favorites",
          { freelancer_profile_id: freelancerId },
          { headers: authHeaders() }
        );

        setIsSaved(true);
      }
    } catch (error) {
      console.error("Favorite error:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggleSave}
      disabled={loading}
      aria-label={isSaved ? "Remove from favorites" : "Save freelancer"}
      title={isSaved ? "Remove from favorites" : "Save freelancer"}
      className={`flex size-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 disabled:opacity-50 ${
        isSaved
          ? "border-accent-strong bg-accent-soft text-[#4F6B12]"
          : "border-line bg-surface text-fg-subtle hover:border-fg-subtle hover:text-fg-soft"
      }`}
    >
      <Bookmark
        size={15}
        strokeWidth={1.9}
        className={isSaved ? "fill-[#7FA02A] text-[#7FA02A]" : "fill-transparent"}
      />
    </button>
  );
}
