
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";

export default function UserDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="relative" ref={dropdownRef}>

      {/* User Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-1.5 pr-3 transition-all duration-200 hover:border-[#ccf45f] hover:shadow-sm"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ccf45f] text-zinc-900">
          <UserRound size={16} strokeWidth={2} />
        </div>

        <ChevronDown
          size={16}
          className={`text-zinc-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Card */}
      <div
        className={`absolute right-0 top-full z-50 mt-3 w-60 origin-top-right rounded-2xl border border-zinc-100 bg-white p-2 shadow-xl shadow-zinc-900/10 transition-all duration-200 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        {/* Profile */}
        <Link
          to="/profile"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100">
            <User size={18} />
          </div>

          <div>
            <p className="font-semibold text-zinc-900">
              My Profile
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">
              View your profile
            </p>
          </div>
        </Link>

        <div className="my-1 h-px bg-zinc-100" />

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-1 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50">
            <LogOut size={16} />
          </div>

          <div className="text-left">
            <p className="font-midium">Logout</p>
            <p className="mt-0.5 text-xs text-red-400">
              Sign out of your account
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
