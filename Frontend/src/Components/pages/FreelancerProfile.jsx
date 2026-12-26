import { useRef } from "react";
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
import { localizeProfile } from "../../lib/demoData";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import ReviewForm from "../reviews/ReviewForm";
import { useLang } from "../../lib/i18n";
import { usePageMotion, gsap, revealBatch } from "../../lib/motion";

export default function FreelancerProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const pageRef = useRef(null);

  const incoming = location.state?.freelancerData;
  const freelancer = incoming ? localizeProfile(incoming, lang) : null;

  usePageMotion(
    pageRef,
    (root) => {
      const back = root.querySelector('[data-m="back"]');
      const hero = root.querySelector('[data-m="hero"]');
      const tabs = root.querySelector('[data-m="tabs"]');
      const stack = root.querySelector('[data-m="stack"]');

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (back) {
        tl.from(back, { y: 14, opacity: 0, duration: 0.5, clearProps: "all" });
      }
      if (hero) {
        tl.from(
          hero,
          { y: 30, opacity: 0, duration: 0.85, clearProps: "opacity" },
          "-=0.32"
        );
      }
      if (tabs) {
        tl.from(
          tabs,
          { y: 18, opacity: 0, duration: 0.6, clearProps: "opacity" },
          "-=0.5"
        );

        // The tab bar lifts off the page as the sections scroll under it.
        gsap.fromTo(
          tabs,
          { boxShadow: "0 0 0 rgba(13,18,16,0)" },
          {
            boxShadow: "0 16px 40px -30px rgba(13,18,16,0.6)",
            ease: "none",
            scrollTrigger: {
              trigger: stack || tabs,
              start: "top 92%",
              end: "top 55%",
              scrub: true,
            },
          }
        );
      }

      // The cards inside each column, so they reveal as the page scrolls.
      revealBatch(root.querySelectorAll('[data-m="stack"] > * > *'), {
        y: 32,
        stagger: 0.085,
      });
    },
    [lang, freelancer?.id]
  );



  if (!freelancer) {
    return (
      <div className="min-h-screen bg-page px-5 py-20">
        <div className="mx-auto max-w-md rounded-[24px] border border-line bg-surface p-8 text-center">
          <h2 className="text-[17px] font-semibold text-fg">
            {t("profile.unavailable")}
          </h2>

          <p className="mt-2 text-[12.5px] leading-6 text-fg-muted">
            We couldn&apos;t load this profile. Open it again from the talent
            directory.
          </p>

          <button
            onClick={() => navigate("/freelancers")}
            className="mt-5 rounded-full bg-strong px-5 py-2.5 text-[12.5px] font-medium text-on-strong transition-colors hover:opacity-90"
          >
            {t("profile.backToTalent")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-page">
      <Header />

      <main className="shell pb-20 pt-[104px]">
        <button
          data-m="back"
          onClick={() => navigate("/freelancers")}
          className="group mb-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft
            size={14}
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          {t("profile.back")}
        </button>

        <div className="space-y-4">
          <div data-m="hero">
            <ProfileHero freelancer={freelancer} />
          </div>

          <div data-m="tabs">
            <ProfileTabs />
          </div>

          <div data-m="stack" className="grid grid-cols-1 gap-4 lg:grid-cols-3">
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
