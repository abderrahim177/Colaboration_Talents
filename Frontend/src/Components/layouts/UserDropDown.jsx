import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, User, LayoutGrid } from "lucide-react";
import { useLang } from "../../lib/i18n";

function initialsOf(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U"
  );
}

export default function UserDropdown({ user }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-line bg-surface p-1 pe-2.5 transition-all duration-200 hover:border-fg-subtle hover:shadow-sm"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-strong text-[11px] font-semibold text-on-strong">
          {initialsOf(user?.name)}
        </span>

        <span className="hidden max-w-[110px] truncate text-[13px] font-medium text-fg-soft sm:block">
          {user?.name?.split(" ")[0] || t("nav.account")}
        </span>

        <ChevronDown
          size={14}
          className={`text-fg-subtle transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute end-0 top-full z-50 mt-3 w-64 origin-top-right rounded-2xl border border-line bg-surface p-2 shadow-[0_24px_60px_-30px_rgba(13,18,16,0.5)] transition-all duration-200 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <div className="rounded-xl bg-canvas px-3 py-2.5">
          <p className="truncate text-[13px] font-semibold text-fg">
            {user?.name || t("nav.account")}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-fg-subtle">
            {user?.email}
          </p>
        </div>

        <Link
          to="/profile"
          onClick={() => setOpen(false)}
          className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-fg-soft transition-colors hover:bg-canvas"
        >
          <User size={16} className="text-fg-subtle" />
          {t("nav.myProfile")}
        </Link>

        <Link
          to="/freelancers"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-fg-soft transition-colors hover:bg-canvas"
        >
          <LayoutGrid size={16} className="text-fg-subtle" />
          {t("nav.browse")}
        </Link>

        <div className="my-1 h-px bg-line" />

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-red-500 transition-colors hover:bg-red-50/10"
        >
          <LogOut size={16} />
          {t("nav.logout")}
        </button>
      </div>
    </div>
  );
}
