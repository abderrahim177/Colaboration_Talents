import { Moon, Sun } from "lucide-react";
import { useLang } from "../../lib/i18n";
import { useTheme } from "../../lib/theme";

/**
 * Theme and language switches for the standalone auth screens, which sit
 * outside the main header. Same behaviour as the header controls.
 */
export default function DisplayControls() {
  const { theme, toggle } = useTheme();
  const { lang, setLang, t } = useLang();

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={toggle}
        data-testid="theme-toggle"
        aria-label={t("theme.toggle")}
        title={theme === "dark" ? t("theme.light") : t("theme.dark")}
        className="flex size-8 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg"
      >
        {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
      </button>

      <div
        className="flex items-center rounded-full border border-line p-0.5"
        role="group"
        aria-label={t("lang.switch")}
      >
        {["en", "ar"].map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            data-testid={`lang-${code}`}
            aria-pressed={lang === code}
            className={`rounded-full px-2 py-1 text-[10.5px] font-semibold uppercase tracking-wide transition-colors ${
              lang === code
                ? "bg-strong text-on-strong"
                : "text-fg-subtle hover:text-fg"
            }`}
          >
            {code}
          </button>
        ))}
      </div>
    </div>
  );
}
