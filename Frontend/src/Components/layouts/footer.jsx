import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 mx-auto rounded-2xl bg-white">
      <div className="mx-auto flex h-[68px] items-center justify-between px-5">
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