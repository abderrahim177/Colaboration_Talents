import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import UserDropdown from "./UserDropDown";
import { me } from "../services/authService";
import { useTheme } from "../../lib/theme";
import { useLang } from "../../lib/i18n";

export default function Header({ theme: variant = "light" }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { theme, toggle } = useTheme();
  const { t, lang, setLang } = useLang();

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.findTalent"), path: "/freelancers" },
    { name: t("nav.postProject"), path: "/add-project" },
  ];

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

  const dark = variant === "dark" && !scrolled;

  const controls = (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={toggle}
        aria-label={t("theme.toggle")}
        title={theme === "dark" ? t("theme.light") : t("theme.dark")}
        className={`flex size-8 items-center justify-center rounded-full border transition-colors ${
          dark
            ? "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
            : "border-line text-fg-muted hover:border-fg-subtle hover:text-fg"
        }`}
      >
        {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
      </button>

      <div
        className={`flex items-center rounded-full border p-0.5 ${
          dark ? "border-white/15" : "border-line"
        }`}
        role="group"
        aria-label={t("lang.switch")}
      >
        {["en", "ar"].map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            className={`rounded-full px-2 py-1 text-[10.5px] font-semibold uppercase tracking-wide transition-colors ${
              lang === code
                ? dark
                  ? "bg-white text-ink-950"
                  : "bg-strong text-on-strong"
                : dark
                  ? "text-white/50 hover:text-white"
                  : "text-fg-subtle hover:text-fg"
            }`}
          >
            {code}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-all duration-300 ${
          variant === "dark"
            ? scrolled
              ? "border-line bg-page/85 backdrop-blur-xl"
              : "border-transparent bg-transparent"
            : scrolled
              ? "border-line/80 bg-page/85 backdrop-blur-xl"
              : "border-transparent bg-page/60 backdrop-blur-md"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-3">
          <Link to="/" className="group flex items-center gap-2.5">
            <span
              className={`relative flex size-9 items-center justify-center rounded-xl text-[13px] font-semibold transition-transform duration-300 group-hover:-rotate-6 ${
                dark ? "bg-accent text-accent-ink" : "bg-strong text-on-strong"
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
                dark ? "text-white" : "text-fg"
              }`}
            >
              CoLab
            </span>
          </Link>

          <nav
            className={`hidden items-center gap-1 rounded-full border p-1 md:flex ${
              dark ? "border-white/12 bg-white/[0.06]" : "border-line/70 bg-surface/70"
            }`}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? dark
                        ? "bg-white font-medium text-ink-950"
                        : "bg-strong font-medium text-on-strong"
                      : dark
                        ? "text-white/60 hover:text-white"
                        : "text-fg-muted hover:text-fg"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">{controls}</div>

            {!loading &&
              (user ? (
                <UserDropdown user={user} />
              ) : (
                <div className="hidden items-center gap-1.5 lg:flex">
                  <Link
                    to="/login"
                    className={`rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                      dark
                        ? "text-white/60 hover:text-white"
                        : "text-fg-soft hover:text-fg"
                    }`}
                  >
                    {t("nav.login")}
                  </Link>

                  <Link
                    to="/register"
                    className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                      dark
                        ? "bg-accent text-accent-ink hover:bg-accent-strong"
                        : "bg-strong text-on-strong hover:opacity-90"
                    }`}
                  >
                    {t("nav.join")}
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
              aria-label={t("nav.menu")}
              className={`flex size-9 items-center justify-center rounded-xl border md:hidden ${
                dark ? "border-white/15 text-white" : "border-line text-fg-soft"
              }`}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`overflow-hidden border-b border-line bg-surface transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="shell flex flex-col gap-1 py-3">
          <div className="mb-2 flex items-center justify-between rounded-xl bg-canvas px-3 py-2 sm:hidden">
            <span className="text-[11px] font-medium text-fg-muted">
              {t("theme.toggle")} · {t("lang.switch")}
            </span>
            {controls}
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2.5 text-sm ${
                  isActive ? "bg-canvas font-medium text-fg" : "text-fg-muted"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mt-1 flex gap-2 border-t border-line pt-3 lg:hidden">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-xl border border-line py-2.5 text-center text-[13px] font-medium text-fg-soft"
            >
              {t("nav.login")}
            </Link>
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-xl bg-strong py-2.5 text-center text-[13px] font-medium text-on-strong"
            >
              {t("nav.join")}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
