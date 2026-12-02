import { UserRound, BriefcaseBusiness, Images, Star } from "lucide-react";

const tabs = [
  { name: "About", icon: UserRound },
  { name: "Services", icon: BriefcaseBusiness },
  { name: "Portfolio", icon: Images },
  { name: "Reviews", icon: Star },
];

export default function ProfileTabs() {
  return (
    <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-zinc-200 bg-white p-2">

      {tabs.map((tab, index) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.name}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition ${
              index === 0
                ? "bg-[#a3c94a] text-white shadow-sm"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            }`}
          >
            <Icon size={14} />
            {tab.name}
          </button>
        );
      })}

    </div>
  );
}