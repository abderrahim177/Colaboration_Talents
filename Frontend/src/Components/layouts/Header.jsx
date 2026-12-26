import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import UserDropdown from "./UserDropDown";
import { me } from "../services/authService";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Find talent", path: "/freelancers" },
  { name: "Post a project", path: "/add-project" },
];

export default function Header({ theme = "light" }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const userData = await me();
        setUser(userData);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = theme === "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-all duration-300 ${
          dark
            ? scrolled
              ? "border-white/10 bg-ink-950/85 backdrop-blur-xl"
              : "border-transparent bg-transparent"
            : scrolled
              ? "border-line/80 bg-white/85 backdrop-blur-xl"
              : "border-transparent bg-white/60 backdrop-blur-md"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-2.5">
            <span
              className={`relative flex size-9 items-center justify-center rounded-xl text-[13px] font-semibold transition-transform duration-300 group-hover:-rotate-6 ${
                dark ? "bg-accent text-ink-950" : "bg-ink-900 text-accent"
              }`}
            >
              C
              <span
                className={`absolute -right-1 -top-1 size-2 rounded-full ${
                  dark ? "bg-white" : "bg-accent"
                }`}
              />
            </span>
            <span
              className={`text-[19px] font-semibold tracking-[-0.02em] ${
                dark ? "text-white" : "text-ink-900"
              }`}
            >
              CoLab
            </span>
          </Link>

          <nav
            className={`hidden items-center gap-1 rounded-full border p-1 md:flex ${
              dark ? "border-white/12 bg-white/[0.06]" : "border-line/70 bg-white/70"
            }`}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? dark
                        ? "bg-white font-medium text-ink-950"
                        : "bg-ink-900 font-medium text-white"
                      : dark
                        ? "text-white/60 hover:text-white"
                        : "text-ink-500 hover:text-ink-900"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {!loading &&
              (user ? (
                <UserDropdown user={user} />
              ) : (
                <div className="hidden items-center gap-1.5 sm:flex">
                  <Link
                    to="/login"
                    className={`rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                      dark
                        ? "text-white/60 hover:text-white"
                        : "text-ink-600 hover:text-ink-900"
                    }`}
                  >
                    Log in
                  </Link>

                  <Link
                    to="/register"
                    className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-all duration-300 hover:shadow-[0_10px_30px_-12px_rgba(13,18,16,0.7)] ${
                      dark
                        ? "bg-accent text-ink-950 hover:bg-accent-strong"
                        : "bg-ink-900 text-white hover:bg-ink-800"
                    }`}
                  >
                    Join CoLab
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              ))}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              className={`flex size-9 items-center justify-center rounded-xl border md:hidden ${
                dark ? "border-white/15 text-white" : "border-line text-ink-700"
              }`}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`overflow-hidden border-b border-line bg-white transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="shell flex flex-col gap-1 py-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2.5 text-sm ${
                  isActive
                    ? "bg-canvas font-medium text-ink-900"
                    : "text-ink-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mt-1 flex gap-2 border-t border-line pt-3">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-xl border border-line py-2.5 text-center text-[13px] font-medium text-ink-700"
            >
              Log in
            </Link>
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-xl bg-ink-900 py-2.5 text-center text-[13px] font-medium text-white"
            >
              Join CoLab
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
