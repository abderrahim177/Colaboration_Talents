import { useState, useEffect, useMemo } from "react";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import { me } from "../services/authService";
import ExploreTitle from "../explore/ExploreTitle";
import CategoryNavigation from "../explore/CategoryNavigation";
import FreelancerGrid from "../explore/FreelancerGrid";
import CategoryNavigationSkeleton from "../Skiliton/navigationSkiliton";
import api, { authHeaders } from "../Api/axios";

const categories = [
  "All",
  "Design",
  "Programming",
  "Video & Animation",
  "Marketing",
  "Copywriting",
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [freelancers, setFreelancers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const handelFetchFreelancers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/getFreelancers", {
        headers: authHeaders(),
      });

      const result = response.data;

      setFreelancers(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Fetch Freelancers Error:", err);

      if (err.response?.status === 500) {
        setError("Something went wrong. Please try again later.");
      } else {
        setError(
          err.response?.data?.message || "An unexpected error occurred."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentUser = async () => {
    try {
      const user = await me();
      setCurrentUser(user);
    } catch (err) {
      console.error("Failed to fetch current user:", err);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
    handelFetchFreelancers();
  }, []);

  const counts = useMemo(() => {
    const next = { All: freelancers.length };

    categories.slice(1).forEach((category) => {
      next[category] = freelancers.filter(
        (freelancer) => freelancer.category?.trim() === category
      ).length;
    });

    return next;
  }, [freelancers]);

  const filteredFreelancers = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return freelancers.filter((freelancer) => {
      const matchesCategory =
        activeCategory === "All" ||
        freelancer.category?.trim() === activeCategory;

      if (!matchesCategory) return false;
      if (!needle) return true;

      const haystack = [
        freelancer.name,
        freelancer.professional_title,
        freelancer.location,
        ...(Array.isArray(freelancer.skills) ? freelancer.skills : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [freelancers, activeCategory, query]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="shell w-full flex-1 pb-20 pt-[112px]">
        <ExploreTitle
          query={query}
          onQueryChange={setQuery}
          total={freelancers.length}
        />

        <div className="mt-7">
          {loading ? (
            <CategoryNavigationSkeleton />
          ) : (
            <CategoryNavigation
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              counts={counts}
            />
          )}
        </div>

        <div className="mb-5 mt-8 flex items-center justify-between">
          <p className="text-[12px] text-ink-400">
            <span className="font-semibold text-ink-900">
              {filteredFreelancers.length}
            </span>{" "}
            {filteredFreelancers.length === 1 ? "person" : "people"}
            {activeCategory !== "All" && (
              <span className="text-ink-400"> in {activeCategory}</span>
            )}
          </p>

          <span className="rounded-full border border-line px-3 py-1.5 text-[11px] text-ink-500">
            Verified profiles only
          </span>
        </div>

        {error && !loading && (
          <div className="mb-5 rounded-2xl border border-[#F3D6D6] bg-[#FDF3F3] px-4 py-3">
            <p className="text-[12px] text-[#9B3B3B]">{error}</p>
          </div>
        )}

        <FreelancerGrid
          loading={loading}
          currentUser={currentUser}
          freelancers={filteredFreelancers}
        />
      </main>

      <Footer />
    </div>
  );
}
