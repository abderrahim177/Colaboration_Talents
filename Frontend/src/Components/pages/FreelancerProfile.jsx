import { useLocation, useNavigate } from "react-router-dom";

import ProfileHero from "../FreelancerProfile/ProfileHero";
import ProfileTabs from "../FreelancerProfile/ProfileTabs";
import AboutCard from "../FreelancerProfile/AboutCard";
import SkillsCard from "../FreelancerProfile/SkillsCard";
import ServicesCard from "../FreelancerProfile/ServicesCard";
import ContactCard from "../FreelancerProfile/ContactCard";
import PortfolioCard from "../FreelancerProfile/PortfolioCard";
import ReviewsCard from "../FreelancerProfile/ReviewsCard";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import ReviewForm from "../reviews/ReviewForm";
export default function FreelancerProfile() {
  const location = useLocation();
  const navigate = useNavigate();

  const freelancer = location.state?.freelancerData;

  if (!freelancer) {
    return (
      <div className="min-h-screen bg-zinc-50 px-5 py-20">
        <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-zinc-900">
            Profile unavailable
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            We couldn't load this freelancer's profile.
          </p>

          <button
            onClick={() => navigate("/freelancers")}
            className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
          >
            Back to freelancers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <main className="min-h-screen bg-zinc-50 px-4 py-6 sm:px-6">
        <Header />
        <div className="mx-auto max-w-[1060px] space-y-4 mt-20">
          {/* Profile Hero */}
          <ProfileHero freelancer={freelancer} />

          {/* Profile Navigation */}
          <ProfileTabs />

          {/* Profile Content */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Main Content */}
            <div className="space-y-4 lg:col-span-2">
              <AboutCard freelancer={freelancer} />

              <SkillsCard freelancer={freelancer} />

              <ServicesCard freelancer={freelancer} />
            </div>

            {/* Sidebar */}
            <aside className="space-y-4">
              <ContactCard freelancer={freelancer} />

              <PortfolioCard freelancer={freelancer} />

              <ReviewForm
                freelancerProfileId={freelancer.id}
                onReviewAdded={(newReview) => {
                  console.log("New review:", newReview);
                }}
              />
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
