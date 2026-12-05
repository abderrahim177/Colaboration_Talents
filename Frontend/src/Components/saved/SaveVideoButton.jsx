
import { useEffect, useState } from "react";
import axios from "axios";
import { Bookmark } from "lucide-react";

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
      const token = localStorage.getItem("token");

      if (isSaved) {
        await axios.delete(
          `http://127.0.0.1:8000/api/favorites/${freelancerId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        setIsSaved(false);
      } else {
        await axios.post(
          "http://127.0.0.1:8000/api/favorites",
          {
            freelancer_profile_id: freelancerId,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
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
      className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition hover:border-lime-400 hover:bg-lime-50 disabled:opacity-50"
    >
      <Bookmark
        size={18}
        strokeWidth={1.8}
        className={
          isSaved
            ? "fill-lime-400 text-zinc-900"
            : "fill-transparent"
        }
      />
    </button>
  );
}
