import { useEffect, useState } from "react";
import { UserRound, BriefcaseBusiness, Images, Star } from "lucide-react";
import { useLang } from "../../lib/i18n";

export default function ProfileTabs() {
  const { t } = useLang();
  const [active, setActive] = useState("about");

  const tabs = [
    { name: t("profile.about"), icon: UserRound, target: "about" },
    { name: t("profile.services"), icon: BriefcaseBusiness, target: "services" },
    { name: t("profile.portfolio"), icon: Images, target: "portfolio" },
    { name: t("profile.reviews"), icon: Star, target: "reviews" },
  ];

  useEffect(() => {
    const sections = ["about", "services", "portfolio", "reviews"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleClick = (target) => {
    const section = document.getElementById(target);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="no-scrollbar sticky top-[76px] z-30 flex items-center gap-1 overflow-x-auto rounded-2xl border border-line bg-surface/85 p-1.5 backdrop-blur-xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.target;

        return (
          <button
            key={tab.target}
            onClick={() => handleClick(tab.target)}
            className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-[12px] font-medium transition-all duration-300 ${
              isActive
                ? "bg-strong text-on-strong"
                : "text-fg-muted hover:bg-canvas hover:text-fg"
            }`}
          >
            <Icon size={13} className={isActive ? "text-accent" : ""} />
            {tab.name}
          </button>
        );
      })}
    </div>
  );
}
