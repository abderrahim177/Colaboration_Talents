import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Explore", path: "/explore" },
  { name: "Freelancers", path: "/freelancers" },
  { name: "Projects", path: "/projects" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-100 bg-white">
      <div className="mx-auto flex h-[68px] w-full max-w-[1160px] items-center justify-between px-5">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
            <span className="text-xs font-semibold">C</span>
          </div>

          <span className="text-[20px] font-semibold text-zinc-900">
            CoLab
          </span>
        </Link>

        {/* Navigation */}
        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-[18px] transition ${
                  isActive
                    ? "font-medium text-zinc-900"
                    : "text-zinc-500 hover:text-zinc-900"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-[18px] text-zinc-500 hover:text-zinc-900"
          >
            Log in
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-[15px] font-medium text-white transition hover:bg-zinc-800"
          >
            Join CoLab
            <ArrowUpRight size={13} />
          </Link>
        </div>

      </div>
    </header>
  );
}