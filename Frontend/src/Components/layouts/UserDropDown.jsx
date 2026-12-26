import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, ChevronDown, LogOut, User, LayoutGrid } from "lucide-react";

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
        className="flex items-center gap-2 rounded-full border border-line bg-white p-1 pr-2.5 transition-all duration-200 hover:border-ink-300 hover:shadow-sm"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-ink-900 text-[11px] font-semibold text-accent">
          {initialsOf(user?.name)}
        </span>

        <span className="hidden max-w-[110px] truncate text-[13px] font-medium text-ink-700 sm:block">
          {user?.name?.split(" ")[0] || "Account"}
        </span>

        <ChevronDown
          size={14}
          className={`text-ink-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute right-0 top-full z-50 mt-3 w-64 origin-top-right rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-30px_rgba(13,18,16,0.5)] transition-all duration-200 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <div className="rounded-xl bg-canvas px-3 py-2.5">
          <p className="truncate text-[13px] font-semibold text-ink-900">
            {user?.name || "Your account"}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-ink-400">
            {user?.email}
          </p>
        </div>

        <Link
          to="/profile"
          onClick={() => setOpen(false)}
          className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-ink-700 transition-colors hover:bg-canvas"
        >
          <User size={16} className="text-ink-400" />
          My profile
        </Link>

        <Link
          to="/freelancers"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-ink-700 transition-colors hover:bg-canvas"
        >
          <LayoutGrid size={16} className="text-ink-400" />
          Browse talent
        </Link>

        <div className="my-1 h-px bg-line" />

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-red-500 transition-colors hover:bg-red-50"
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </div>
  );
}
