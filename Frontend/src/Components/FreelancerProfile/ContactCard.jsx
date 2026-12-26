import { useEffect, useState } from "react";
import { Mail, MapPin, Send, MessageSquare, X, ArrowUpRight, Check } from "lucide-react";
import { me } from "../services/authService";

export default function ContactCard({ freelancer }) {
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
    <section className="rounded-[22px] border border-line bg-white p-6">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
        Contact
      </h2>
      <p className="mt-1 text-[12px] text-ink-500">
        Start a conversation about your project.
      </p>

      <div className="mt-5 space-y-3">
        <div className="flex items-start gap-3 rounded-2xl border border-line-soft bg-canvas/60 p-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white text-ink-500 shadow-sm">
            <Mail size={14} />
          </span>

          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.1em] text-ink-400">
              Email
            </p>
            <p className="mt-0.5 break-all text-[12.5px] font-medium text-ink-700">
              {freelancer.email || "Available on request"}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-line-soft bg-canvas/60 p-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white text-ink-500 shadow-sm">
            <MapPin size={14} />
          </span>

          <div>
            <p className="text-[10px] uppercase tracking-[0.1em] text-ink-400">
              Location
            </p>
            <p className="mt-0.5 text-[12.5px] font-medium text-ink-700">
              {freelancer.location || "Morocco"}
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
              ? "border border-line bg-canvas text-ink-600 hover:bg-line-soft"
              : "bg-ink-900 text-white hover:bg-ink-800 hover:shadow-[0_16px_36px_-22px_rgba(13,18,16,0.8)]"
          }`}
        >
          {open ? (
            <>
              <X size={15} />
              Close message
            </>
          ) : (
            <>
              <MessageSquare size={15} className="text-accent" />
              Message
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
                <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-accent text-ink-950">
                  <Check size={20} />
                </span>

                <h3 className="text-[13px] font-semibold text-ink-900">
                  Message sent
                </h3>

                <p className="mt-1 text-[11.5px] text-ink-500">
                  Your message has been sent successfully.
                </p>
              </div>
            ) : (
              <>
                <label className="text-[11px] font-semibold text-ink-700">
                  Your message
                </label>

                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={1000}
                  rows={5}
                  placeholder="Hi! I'd like to discuss a potential project with you..."
                  className="mt-2 w-full resize-none rounded-xl border border-line bg-white px-3.5 py-3 text-[12.5px] text-ink-800 outline-none transition-all duration-200 placeholder:text-ink-400 focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5"
                />

                <div className="mt-1.5 flex justify-between">
                  <p className="text-[10.5px] text-ink-400">
                    Be clear and professional.
                  </p>

                  <span className="text-[10.5px] tabular-nums text-ink-400">
                    {message.length}/1000
                  </span>
                </div>

                <button
                  type="button"
                  disabled={!message.trim()}
                  onClick={handleSendMessage}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 py-2.5 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-ink-800 disabled:opacity-40"
                >
                  <Send size={13} />
                  Send message
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
