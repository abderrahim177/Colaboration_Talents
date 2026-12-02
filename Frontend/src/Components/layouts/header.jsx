
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import UserDropdown from "./UserDropDown";
import { me } from "../services/authService";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Find talent", path: "/freelancers" },
  { name: "Post a project", path: "/add-project" },
];

export default function Header() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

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
        console.log(userData);
        
      } catch (error) {
        console.error("Get User Error:", error.response?.data || error.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  return (
    <header className="fixed top-0 left-0 mx-auto max-w-[1060px] rounded-2xl right-0 z-50 border-b border-zinc-100 bg-white">
      <div className="mx-auto flex h-[60px] max-w-[1060px] items-center justify-between px-5">

        <Link to="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
            <span className="text-xs font-semibold">C</span>
          </div>
          <span className="text-[20px] font-semibold text-zinc-900">
            CoLab
          </span>
        </Link>

        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `group relative py-1 text-[16px] transition-colors duration-200 ${
                  isActive
                    ? "font-medium text-[#a3c94a]"
                    : "text-zinc-500 hover:text-zinc-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#a3c94a] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        {!loading && (
          user ? (
            <UserDropdown />
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-[18px] text-zinc-500 hover:text-zinc-900"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-medium text-gray-700 transition bg-[#ccf45f]"
              >
                Join CoLab
                <ArrowUpRight size={13} />
              </Link>
            </div>
          )
        )}

      </div>
    </header>
  );
}
