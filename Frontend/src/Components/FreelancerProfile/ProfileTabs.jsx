import { useEffect, useState } from "react";
import { UserRound, BriefcaseBusiness, Images, Star } from "lucide-react";

const tabs = [
  { name: "About", icon: UserRound, target: "about" },
  { name: "Services", icon: BriefcaseBusiness, target: "services" },
  { name: "Portfolio", icon: Images, target: "portfolio" },
  { name: "Reviews", icon: Star, target: "reviews" },
];

export default function ProfileTabs() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = tabs
      .map((tab) => document.getElementById(tab.target))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-120px 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleClick = (target) => {
    const section = document.getElementById(target);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="sticky top-[76px] z-30 flex flex-wrap items-center gap-1 rounded-2xl border border-line bg-white/85 p-1.5 backdrop-blur-xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.target;

        return (
          <button
            key={tab.name}
            onClick={() => handleClick(tab.target)}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-[12px] font-medium transition-all duration-300 ${
              isActive
                ? "bg-ink-900 text-white"
                : "text-ink-500 hover:bg-canvas hover:text-ink-900"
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
