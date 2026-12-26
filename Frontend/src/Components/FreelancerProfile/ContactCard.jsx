import { useEffect, useState } from "react";
import { Mail, MapPin, Send, MessageSquare, X, ArrowUpRight, Check } from "lucide-react";
import { me } from "../services/authService";
import { useLang } from "../../lib/i18n";

export default function ContactCard({ freelancer }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [user, setUser] = useState(null);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    setSent(true);
    setMessage("");

    setTimeout(() => {
      setSent(false);
      setOpen(false);
    }, 1800);
  };

  useEffect(() => {
    const getUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        return;
      }

      try {
        const userData = await me();
        setUser(userData);
      } catch {
        setUser(null);
      }
    };

    getUser();
  }, []);

  const isCurrentUser = user?.id === Number(freelancer.user_id);

  return (
    <section className="rounded-[22px] border border-line bg-surface p-6">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
        {t("profile.contact")}
      </h2>
      <p className="mt-1 text-[12px] text-fg-muted">
        {t("profile.contactLead")}
      </p>

      <div className="mt-5 space-y-3">
        <div className="flex items-start gap-3 rounded-2xl border border-line-soft bg-canvas/60 p-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-surface text-fg-muted shadow-sm">
            <Mail size={14} />
          </span>

          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
              {t("common.email")}
            </p>
            <p className="mt-0.5 break-all text-[12.5px] font-medium text-fg-soft">
              {freelancer.email || t("common.onRequest")}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-line-soft bg-canvas/60 p-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-surface text-fg-muted shadow-sm">
            <MapPin size={14} />
          </span>

          <div>
            <p className="text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
              {t("common.location")}
            </p>
            <p className="mt-0.5 text-[12.5px] font-medium text-fg-soft">
              {freelancer.location || t("common.morocco")}
            </p>
          </div>
        </div>
      </div>

      {!isCurrentUser && (
        <button
          type="button"
          onClick={() => {
            setOpen(!open);
            setSent(false);
          }}
          className={`group mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-[12.5px] font-semibold transition-all duration-300 ${
            open
              ? "border border-line bg-canvas text-fg-soft hover:bg-line-soft"
              : "bg-strong text-on-strong hover:opacity-90 hover:shadow-[0_16px_36px_-22px_rgba(13,18,16,0.8)]"
          }`}
        >
          {open ? (
            <>
              <X size={15} />
              {t("profile.closeMessage")}
            </>
          ) : (
            <>
              <MessageSquare size={15} className="text-accent" />
              {t("profile.message")}
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </>
          )}
        </button>
      )}

      <div
        className={`grid transition-all duration-500 ease-out ${
          open
            ? "mt-4 grid-rows-[1fr] opacity-100"
            : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-2xl border border-line bg-canvas/60 p-4">
            {sent ? (
              <div className="scale-in flex flex-col items-center justify-center px-4 py-8 text-center">
                <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-accent text-accent-ink">
                  <Check size={20} />
                </span>

                <h3 className="text-[13px] font-semibold text-fg">
                  {t("profile.sent")}
                </h3>

                <p className="mt-1 text-[11.5px] text-fg-muted">
                  {t("profile.sentBody")}
                </p>
              </div>
            ) : (
              <>
                <label className="text-[11px] font-semibold text-fg-soft">
                  {t("profile.feedback")}
                </label>

                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={1000}
                  rows={5}
                  placeholder={t("profile.messagePlaceholder")}
                  className="mt-2 w-full resize-none rounded-xl border border-line bg-surface px-3.5 py-3 text-[12.5px] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5"
                />

                <div className="mt-1.5 flex justify-between">
                  <p className="text-[10.5px] text-fg-subtle">
                    {t("profile.beClear")}
                  </p>

                  <span className="text-[10.5px] tabular-nums text-fg-subtle">
                    {message.length}/1000
                  </span>
                </div>

                <button
                  type="button"
                  disabled={!message.trim()}
                  onClick={handleSendMessage}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-strong py-2.5 text-[12px] font-semibold text-on-strong transition-all duration-300 hover:opacity-90 disabled:opacity-40"
                >
                  <Send size={13} />
                  {t("profile.send")}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
