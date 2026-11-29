import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white">
      <div className="container-main flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xs font-semibold text-zinc-900">
          CoLab
        </Link>

        <p className="text-[11px] text-zinc-400">
          Built for Moroccan talents. Made for collaboration.
        </p>

        <div className="flex gap-4 text-[11px] text-zinc-500">
          <Link to="/about" className="hover:text-zinc-900">
            About
          </Link>

          <Link to="/contact" className="hover:text-zinc-900">
            Contact
          </Link>

          <Link to="/privacy" className="hover:text-zinc-900">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}