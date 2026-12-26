import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../../lib/i18n";

export default function Footer() {
  const { t } = useLang();

  const columns = [
    {
      title: t("footer.platform"),
      links: [
        { label: t("footer.findTalent"), to: "/freelancers" },
        { label: t("footer.postProject"), to: "/add-project" },
        { label: t("footer.join"), to: "/register" },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("footer.about"), to: "/about" },
        { label: t("footer.contact"), to: "/contact" },
        { label: t("footer.privacy"), to: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-strong text-[13px] font-semibold text-on-strong">
                C
              </span>
              <span className="text-[19px] font-semibold tracking-[-0.02em] text-fg">
                CoLab
              </span>
            </Link>

            <p className="mt-4 max-w-[300px] text-[13px] leading-6 text-fg-muted">
              {t("footer.blurb")}
            </p>

            <p className="mt-5 text-[12px] text-fg-subtle">{t("footer.built")}</p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow text-fg-subtle">{column.title}</p>

              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1 text-[13px] text-fg-soft transition-colors hover:text-fg"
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
          <p className="text-[12px] text-fg-subtle">
            © {new Date().getFullYear()} CoLab. {t("footer.rights")}
          </p>

          <div className="flex items-center gap-2 text-[12px] text-fg-subtle">
            <span className="size-1.5 rounded-full bg-accent-strong" />
            {t("footer.where")}
          </div>
        </div>
      </div>
    </footer>
  );
}
