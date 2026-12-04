
import { useEffect, useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  MessageSquare,
  X,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { me } from "../services/authService";
export default function ContactCard({ freelancer }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [user, setUser] = useState(null);
  const [loading , setLoading] = useState(false)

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
        setLoading(false);
        return;
      }
      try {
        const userData = await me();
        setUser(userData);
        
      } catch (error) {
        console.error("Get User Error:", error.response?.data || error.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);
  const curentuser = user?.id === Number(freelancer.user_id)
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm shadow-zinc-800/5">

      {/* Card Header */}
      <div>
        <h2 className="text-base font-semibold text-zinc-900">
          Contact Information
        </h2>
        <p className="mt-1 text-xs text-zinc-500">
          Get in touch and start a conversation.
        </p>
      </div>

      {/* Contact Details */}
      <div className="mt-5 space-y-4">

        {freelancer.email && (
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-50">
              <Mail size={16} className="text-violet-600" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-400">
                Email address
              </p>
              <p className="mt-1 break-all text-sm font-medium text-zinc-700">
                {freelancer.email}
              </p>
            </div>
          </div>
        )}

        {freelancer.location && (
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f9e7]">
              <MapPin size={16} className="text-[#8eae36]" />
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-400">
                Location
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-700">
                {freelancer.location}
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Divider */}
      <div className="my-5 h-px bg-zinc-100" />

      {/* Message Button */}
      {!curentuser && (
         <button
        type="button"
        onClick={() => {
          setOpen(!open);
          setSent(false);
        }}
        className={`group flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
          open
            ? "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100"
            : "bg-[#ccf45f] text-zinc-900 shadow-sm shadow-lime-200/50 hover:-translate-y-0.5 hover:bg-[#bce849] hover:shadow-md"
        }`}
      >
        {open ? (
          <>
            <X size={16} />
            Close message
          </>
        ) : (
          <>
            <MessageSquare size={16} />
            Message Me
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </>
        )}
      </button>
      )}
      {/* Animated Message Panel */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          open
            ? "mt-4 grid-rows-[1fr] opacity-100"
            : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`rounded-2xl border border-zinc-200 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-transform duration-500 ${
              open ? "translate-y-0" : "-translate-y-3"
            }`}
          >

            {/* Panel Header */}
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#f3f9e7] text-zinc-800">
                  <MessageSquare size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Send a message
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Start a conversation
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X size={17} />
              </button>
            </div>

            {/* Success Message */}
            {sent ? (
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#f3f9e7] px-4 py-8 text-center animate-in fade-in zoom-in duration-300">
                <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-[#ccf45f] text-zinc-900">
                  <Check size={23} />
                </div>

                <h3 className="text-sm font-semibold text-zinc-900">
                  Message sent!
                </h3>

                <p className="mt-1 text-xs text-zinc-500">
                  Your message has been sent successfully.
                </p>
              </div>
            ) : (
              <>
                {/* Message Input */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-700">
                    Your message
                  </label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={1000}
                    rows={5}
                    placeholder="Hi! I'd like to discuss a potential project with you..."
                    className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-3 text-sm text-zinc-800 outline-none transition-all duration-200 placeholder:text-zinc-400 focus:border-[#a3c94a] focus:bg-white focus:ring-4 focus:ring-[#ccf45f]/15"
                  />

                  <div className="flex justify-between">
                    <p className="text-[11px] text-zinc-400">
                      Be clear and professional.
                    </p>

                    <span className="text-[11px] tabular-nums text-zinc-400">
                      {message.length}/1000
                    </span>
                  </div>
                </div>

                {/* Send Button */}
                <button
                  type="button"
                  disabled={!message.trim()}
                  onClick={handleSendMessage}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-zinc-800 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none"
                >
                  <Send size={15} />
                  Send Message
                </button>

                <p className="mt-3 text-center text-[11px] text-zinc-400">
                  Your message will be sent privately.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
