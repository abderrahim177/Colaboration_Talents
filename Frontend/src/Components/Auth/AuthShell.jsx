import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useLang } from "../../lib/i18n";

export default function AuthShell({ children, controls = null }) {
  const { t } = useLang();
  const points = [t("auth.point1"), t("auth.point2"), t("auth.point3")];

  return (
    <div className="grid min-h-screen bg-page lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden border-transparent bg-ink-950 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between lg:border-e dark:lg:border-line">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
        <div className="pointer-events-none absolute -right-24 top-1/4 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(207,245,95,0.18),transparent_65%)] blur-2xl" />

        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-[13px] font-semibold text-ink-950">
            C
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.02em]">
            CoLab
          </span>
        </Link>

        <div className="relative max-w-[400px]">
          <h2 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.035em]">
            {t("auth.panelTitle")}
          </h2>

          <p className="mt-4 text-[13px] leading-7 text-white/55">
            {t("auth.panelBody")}
          </p>

          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent/15">
                  <Check size={10} className="text-accent" />
                </span>
                <span className="text-[12.5px] leading-6 text-white/65">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-[11px] text-white/30">
          Casablanca · Rabat · Marrakech · Azilal
        </p>
      </aside>

      <main className="relative flex items-center justify-center px-5 py-12 sm:px-10">
        {controls && (
          <div className="absolute end-5 top-5 sm:end-8 sm:top-6">{controls}</div>
        )}

        <div className="w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  );
}
