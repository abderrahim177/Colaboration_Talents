import { useState, useEffect, useMemo, useRef } from "react";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import { me } from "../services/authService";
import ExploreTitle from "../explore/ExploreTitle";
import CategoryNavigation from "../explore/CategoryNavigation";
import FreelancerGrid from "../explore/FreelancerGrid";
import CategoryNavigationSkeleton from "../Skiliton/navigationSkiliton";
import api, { authHeaders } from "../Api/axios";
import { useLang } from "../../lib/i18n";
import { usePageMotion, gsap, ScrollTrigger, revealBatch } from "../../lib/motion";

const categories = [
  "All",
  "Design",
  "Programming",
  "Video & Animation",
  "Marketing",
  "Copywriting",
];

const experienceRank = {
  Expert: 4,
  Experienced: 3,
  Intermediate: 2,
  Beginner: 1,
};

export default function ExplorePage() {
  const { t, lang } = useLang();
  const pageRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("active");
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
      setError(
        err.response?.data?.message || t("explore.error")
      );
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

    const matches = freelancers.filter((freelancer) => {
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

    if (sort === "rate") {
      return [...matches].sort(
        (a, b) => Number(b.hourly_rate) - Number(a.hourly_rate)
      );
    }

    if (sort === "experience") {
      return [...matches].sort(
        (a, b) =>
          (experienceRank[b.experience_level] || 0) -
          (experienceRank[a.experience_level] || 0)
      );
    }

    return matches;
  }, [freelancers, activeCategory, query, sort]);

  usePageMotion(
    pageRef,
    (root) => {
      const intro = root.querySelectorAll('[data-m="intro"] > *');
      if (intro.length) {
        gsap.from(intro, {
          y: 20,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "all",
        });
      }

      const bar = root.querySelector('[data-m="filters"]');
      if (bar) {
        gsap.from(bar, {
          y: -16,
          opacity: 0,
          duration: 0.6,
          delay: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        const meta = root.querySelector('[data-m="meta"]');
        if (meta) {
          // The filter bar settles into its sticky state as the list scrolls.
          gsap.fromTo(
            bar,
            { boxShadow: "0 0 0 rgba(13,18,16,0)" },
            {
              boxShadow: "0 14px 34px -26px rgba(13,18,16,0.55)",
              ease: "none",
              scrollTrigger: {
                trigger: meta,
                start: "top 88%",
                end: "top 55%",
                scrub: true,
              },
            }
          );
        }
      }

      const metaItems = root.querySelectorAll('[data-m="meta"] > *');
      if (metaItems.length) {
        gsap.from(metaItems, {
          opacity: 0,
          y: 12,
          duration: 0.5,
          delay: 0.18,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "all",
        });
      }

      revealBatch(root.querySelectorAll('[data-m="grid"] > *'));
    },
    [loading, filteredFreelancers.length, lang]
  );

  return (
    <div ref={pageRef} className="flex min-h-screen flex-col bg-page">
      <Header />

      <main className="w-full flex-1 pb-20 pt-[108px]">
        <div className="shell" data-m="intro">
          <ExploreTitle
            query={query}
            onQueryChange={setQuery}
            total={freelancers.length}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        <div
          data-m="filters"
          className="sticky top-[72px] z-30 mt-7 border-y border-line bg-page/85 backdrop-blur-xl"
        >
          <div className="shell py-2.5">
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
        </div>

        <div className="shell">
          <div
            data-m="meta"
            className="mb-5 mt-6 flex flex-wrap items-center justify-between gap-2"
          >
            <p className="text-[12px] text-fg-subtle">
              <span className="font-semibold text-fg">
                {filteredFreelancers.length}
              </span>{" "}
              {filteredFreelancers.length === 1
                ? t("explore.match")
                : t("explore.matches")}
              {activeCategory !== "All" && (
                <span className="text-fg-subtle">
                  {" "}
                  · {t(`categories.${activeCategory}`)}
                </span>
              )}
            </p>

            <span className="rounded-full border border-line px-3 py-1.5 text-[11px] text-fg-muted">
              {t("common.verified")}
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
        </div>
      </main>

      <Footer />
    </div>
  );
}
