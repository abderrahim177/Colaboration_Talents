import { useState, useEffect } from "react";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import { me } from "../services/authService";
import ExploreTitle from "../explore/ExploreTitle";
import CategoryNavigation from "../explore/CategoryNavigation";
import FreelancerGrid from "../explore/FreelancerGrid";
import CategoryNavigationSkeleton from "../Skiliton/navigationSkiliton";
// import { freelancers } from "../data/freelancers";
import axios from "axios";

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [freelancers, setFreelancers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const handelFetchFreelancers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://127.0.0.1:8000/api/getFreelancers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        },
      );
      const result = response.data;

      console.log("Freelancers from API:", result);

      setFreelancers(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Register Error:", err);
      if (err.response?.status === 422) {
        setError(Object.values(err.response.data.errors).flat());
      } else if (err.response?.status === 500) {
        setError(["Something went wrong. Please try again later."]);
      } else {
        setError([
          err.response?.data?.message || "An unexpected error occurred.",
        ]);
      }
    } finally {
      setLoading(false);
    }
  };
  // fetching the curent user authenticated
  const fetchCurrentUser = async () => {
  try {
    const user = await me();
    setCurrentUser(user);
  } catch (error) {
    console.error("Failed to fetch current user:", error);
  }
};
  useEffect(() => {
    fetchCurrentUser();
    handelFetchFreelancers();
  }, []);

  const filteredFreelancers = freelancers.filter((freelancer) => {
    if (activeCategory === "All") {
      return true;
    }

    return freelancer.category?.trim() === activeCategory;
  });

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="mx-auto w-full max-w-[1060px] flex-1 px-5 pt-[100px] pb-14">
        <ExploreTitle />
        {loading ? (
          <CategoryNavigationSkeleton />
        ) : (
          <CategoryNavigation
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        )}

        {/* Results toolbar */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[11px] text-zinc-500">
            <span className="font-medium text-zinc-900">
              {filteredFreelancers.length}
            </span>{" "}
            freelancers
          </p>

          <button className="rounded-lg px-2.5 py-1.5 text-[11px] text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-900">
            Recently active
          </button>
        </div>

        <FreelancerGrid loading={loading} currentUser={currentUser} freelancers={filteredFreelancers} />
      </main>

      <Footer />
    </div>
  );
}
