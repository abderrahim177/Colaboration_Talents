import { useState } from "react";

import Header from "../layouts/Header";
import Footer from "../layouts/Footer";

import ExploreTitle from "../explore/ExploreTitle";
import CategoryNavigation from "../explore/CategoryNavigation";
import FreelancerGrid from "../explore/FreelancerGrid";

import { freelancers } from "../data/freelancers";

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

        <CategoryNavigation
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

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

        <FreelancerGrid freelancers={filteredFreelancers} />
      </main>

      <Footer />
    </div>
  );
}