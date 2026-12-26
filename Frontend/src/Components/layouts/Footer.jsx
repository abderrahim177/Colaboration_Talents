import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Find talent", to: "/freelancers" },
      { label: "Post a project", to: "/add-project" },
      { label: "Join CoLab", to: "/register" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-ink-900 text-[13px] font-semibold text-accent">
                C
              </span>
              <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink-900">
                CoLab
              </span>
            </Link>

            <p className="mt-4 max-w-[280px] text-[13px] leading-6 text-ink-500">
              A collaboration platform for people with modern skills. Find the
              designer, developer or editor your project is missing.
            </p>

            <p className="mt-5 text-[12px] text-ink-400">
              Built for Moroccan talents. Made for collaboration.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow text-ink-400">{column.title}</p>

              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1 text-[13px] text-ink-600 transition-colors hover:text-ink-900"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-all duration-200 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] text-ink-400">
            © {new Date().getFullYear()} CoLab. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-[12px] text-ink-400">
            <span className="size-1.5 rounded-full bg-accent-strong" />
            Casablanca · Morocco
          </div>
        </div>
      </div>
    </footer>
  );
}
