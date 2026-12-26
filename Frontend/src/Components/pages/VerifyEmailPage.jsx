import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { ArrowRight, LoaderCircle, MailCheck } from "lucide-react";
import api from "../Api/axios";
import { useLang } from "../../lib/i18n";

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const { t } = useLang();
  const location = useLocation();

  const email = location.state?.email || "";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleVerify = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(code)) {
      setError(t("verify.invalidCode"));
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/verify-email", { email, code });

      localStorage.setItem("token", response.data.access_token);

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || t("verify.failed"));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setSuccess("");

    try {
      setResending(true);

      const response = await api.post("/resend-verification-code", { email });

      setSuccess(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || t("verify.resendFailed"));
    } finally {
      setResending(false);
    }
  };

  if (!email) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas px-5">
        <div className="w-full max-w-sm rounded-[24px] border border-line bg-surface p-8 text-center">
          <p className="text-[13px] text-fg-soft">
            {t("verify.noEmail")}
          </p>

          <Link
            to="/register"
            className="mt-4 inline-flex rounded-full bg-strong px-5 py-2.5 text-[12.5px] font-medium text-on-strong"
          >
            {t("verify.createAccount")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-5 py-16">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />

      <div className="relative w-full max-w-[420px] rounded-[26px] border border-line bg-surface p-8 shadow-[0_40px_80px_-60px_rgba(13,18,16,0.6)]">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-[#4F6B12]">
          <MailCheck size={19} />
        </span>

        <h1 className="mt-5 text-[24px] font-semibold tracking-[-0.03em] text-fg">
          {t("verify.title")}
        </h1>

        <p className="mt-2 text-[12.5px] leading-6 text-fg-muted">
          {t("verify.lead")}{" "}
          <span className="font-medium text-fg">{email}</span>. {t("verify.lead2")}
        </p>

        <form onSubmit={handleVerify} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-[11.5px] font-semibold text-fg-soft">
              {t("verify.code")}
            </label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
              placeholder="000000"
              className="w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-center text-[22px] font-semibold tracking-[0.5em] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:border-ink-400 focus:ring-4 focus:ring-ink-900/5"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-[#FDF3F3] px-3 py-2 text-[11.5px] text-[#9B3B3B]">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-xl bg-accent-soft px-3 py-2 text-[11.5px] text-[#4F6B12]">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || code.length !== 6}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-strong py-3 text-[13px] font-semibold text-on-strong transition-all duration-300 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? (
              <>
                <LoaderCircle size={15} className="animate-spin" />
                {t("verify.verifying")}
              </>
            ) : (
              <>
                {t("verify.verify")}
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="text-[12px] font-medium text-fg-soft underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-fg hover:decoration-accent-strong disabled:opacity-50"
          >
            {resending ? t("verify.sending") : t("verify.resend")}
          </button>
        </div>
      </div>
    </div>
  );
}
