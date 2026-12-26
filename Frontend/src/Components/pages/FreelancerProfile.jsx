import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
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
      <div className="min-h-screen bg-canvas px-5 py-20">
        <div className="mx-auto max-w-md rounded-[24px] border border-line bg-white p-8 text-center">
          <h2 className="text-[17px] font-semibold text-ink-900">
            Profile unavailable
          </h2>

          <p className="mt-2 text-[12.5px] leading-6 text-ink-500">
            We couldn&apos;t load this profile. Open it again from the talent
            directory.
          </p>

          <button
            onClick={() => navigate("/freelancers")}
            className="mt-5 rounded-full bg-ink-900 px-5 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-ink-800"
          >
            Back to talent
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <Header />

      <main className="shell pb-20 pt-[104px]">
        <button
          onClick={() => navigate("/freelancers")}
          className="group mb-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-500 transition-colors hover:text-ink-900"
        >
          <ArrowLeft
            size={14}
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          All talent
        </button>

        <div className="space-y-4">
          <ProfileHero freelancer={freelancer} />

          <ProfileTabs />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <AboutCard freelancer={freelancer} />
              <SkillsCard freelancer={freelancer} />
              <ServicesCard freelancer={freelancer} />
              <ReviewsCard freelancer={freelancer} />
            </div>

            <aside className="space-y-4">
              <ContactCard freelancer={freelancer} />
              <PortfolioCard freelancer={freelancer} />
              <ReviewForm
                freelancerProfileId={freelancer.id}
                onReviewAdded={() => {}}
              />
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
