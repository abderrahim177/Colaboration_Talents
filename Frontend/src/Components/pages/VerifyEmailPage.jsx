import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import api, { isDemoMode } from "../Api/axios";
import { useLang } from "../../lib/i18n";
import AuthShell from "../Auth/AuthShell";
import DisplayControls from "../layouts/DisplayControls";
import VerifyCodeInput from "../Auth/VerifyCodeInput";

const EMAIL_KEY = "colab-verify-email";
const CODE_LENGTH = 6;

function formatCountdown(seconds) {
  const safe = Math.max(0, seconds);
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, lang } = useLang();

  const demo = isDemoMode();
  const state = location.state || {};

  const [email] = useState(
    () =>
      state.email ||
      sessionStorage.getItem(EMAIL_KEY) ||
      (demo ? "abdo@colab.ma" : "")
  );
  const [sent, setSent] = useState(state.verificationSent !== false);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [cooldown, setCooldown] = useState(
    Number(state.resendAfter ?? (state.email ? 60 : 0))
  );

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setCooldown((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown > 0]);

  const errorText = (current) => {
    if (!current) return "";
    switch (current.code) {
      case "code_invalid":
        return current.attemptsLeft
          ? t("verify.errorInvalidLeft", { n: current.attemptsLeft })
          : t("verify.errorInvalid");
      case "code_expired":
        return t("verify.errorExpired");
      case "too_many_attempts":
        return t("verify.errorTooMany");
      case "rate_limited":
        return t("verify.errorRate");
      case "email_already_verified":
        return t("verify.alreadyVerified");
      case "verification_not_found":
        return t("verify.notFound");
      default:
        return current.message || t("verify.errorGeneric");
    }
  };

  const verify = async (value) => {
    const candidate = (value ?? code).trim();

    if (candidate.length !== CODE_LENGTH || loading) return;

    setError(null);
    setNotice("");
    setLoading(true);

    try {
      const { data } = await api.post("/verify-email", {
        email,
        code: candidate,
      });

      if (data?.access_token) {
        localStorage.setItem("token", data.access_token);
      }

      sessionStorage.removeItem(EMAIL_KEY);
      navigate("/", { replace: true });
    } catch (err) {
      const payload = err.response?.data || {};

      setError({
        code: payload.code,
        message: payload.message,
        attemptsLeft: payload.attempts_left,
      });
      setCode("");
      setResetKey((key) => key + 1);
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (resending || cooldown > 0) return;

    setResending(true);
    setError(null);
    setNotice("");

    try {
      const { data } = await api.post("/resend-verification-code", { email });

      setNotice(data?.message || t("verify.successSent"));
      setSent(true);
      setCooldown(Number(data?.retry_after ?? 60));
      setCode("");
      setResetKey((key) => key + 1);
    } catch (err) {
      const payload = err.response?.data || {};

      if (payload.retry_after) setCooldown(Number(payload.retry_after));
      setError({
        code: payload.code,
        message: payload.message,
      });
    } finally {
      setResending(false);
    }
  };

  if (!email) {
    return (
      <AuthShell controls={<DisplayControls />}>
        <div className="rounded-[24px] border border-line bg-surface p-8 text-center">
          <p className="text-[13px] text-fg-soft">{t("verify.noEmail")}</p>

          <Link
            to="/register"
            className="mt-4 inline-flex rounded-full bg-strong px-5 py-2.5 text-[12.5px] font-medium text-on-strong"
          >
            {t("verify.createAccount")}
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell controls={<DisplayControls />}>
      <div className="rounded-[24px] border border-line bg-surface p-6 shadow-[0_40px_80px_-60px_rgba(13,18,16,0.6)] sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wide text-fg-muted">
            <ShieldCheck size={12} />
            {t("verify.step")}
          </span>

          <span className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-[#4F6B12]">
            <MailCheck size={17} />
          </span>
        </div>

        <h1 className="mt-4 text-[24px] font-semibold tracking-[-0.03em] text-fg">
          {t("verify.title")}
        </h1>

        <p className="mt-2 text-[12.5px] leading-6 text-fg-muted">
          {t("verify.lead")}
        </p>

        <p
          dir="ltr"
          className={`mt-0.5 break-all text-[12.5px] font-medium leading-6 text-fg ${
            lang === "ar" ? "text-right" : "text-left"
          }`}
        >
          {email}
        </p>

        <p className="mt-0.5 text-[12.5px] leading-6 text-fg-muted">
          {t("verify.lead2")}
        </p>

        {!sent && (
          <p className="mt-4 rounded-xl border border-[#F3D6D6] bg-[#FDF3F3] px-3 py-2 text-[11.5px] text-[#9B3B3B]">
            {t("verify.notSent")}
          </p>
        )}

        {notice && (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-accent-soft px-3 py-2 text-[11.5px] text-[#4F6B12]">
            <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
            <span>{notice}</span>
          </p>
        )}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            verify(code);
          }}
          className="mt-5"
        >
          <label className="mb-2 block text-[11.5px] font-semibold text-fg-soft">
            {t("verify.codeLabel")}
          </label>

          <VerifyCodeInput
            length={CODE_LENGTH}
            value={code}
            onChange={(next) => {
              setCode(next);
              if (error) setError(null);
            }}
            onComplete={verify}
            disabled={loading}
            invalid={Boolean(error)}
            resetKey={resetKey}
          />

          {error && (
            <p
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl border border-[#F3D6D6] bg-[#FDF3F3] px-3 py-2 text-[11.5px] text-[#9B3B3B]"
            >
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>{errorText(error)}</span>
            </p>
          )}

          <button
            type="submit"
            data-testid="verify-submit"
            disabled={loading || code.length !== CODE_LENGTH}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[13px] font-semibold transition-all duration-300 ${
              loading
                ? "bg-strong text-on-strong"
                : code.length === CODE_LENGTH
                  ? "bg-strong text-on-strong hover:opacity-90"
                  : "bg-line text-fg-muted"
            }`}
          >
            {loading ? (
              <>
                <LoaderCircle size={15} className="animate-spin" />
                {t("verify.verifying")}
              </>
            ) : (
              <>
                {t("verify.verify")}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={resend}
            data-testid="resend"
            disabled={resending || cooldown > 0}
            className="text-[12px] font-medium text-fg-soft underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-fg hover:decoration-accent-strong disabled:text-fg-subtle disabled:no-underline disabled:opacity-80"
          >
            {resending
              ? t("verify.sending")
              : cooldown > 0
                ? t("verify.resendIn", { time: formatCountdown(cooldown) })
                : t("verify.resend")}
          </button>

          <span className="text-[10.5px] text-fg-subtle">
            {t("verify.resendHint")}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line-soft pt-4">
          <Link
            to="/register"
            className="text-[11.5px] font-medium text-fg-muted transition-colors hover:text-fg"
          >
            {t("verify.anotherEmail")}
          </Link>

          <Link
            to="/login"
            className="text-[11.5px] font-medium text-fg-muted transition-colors hover:text-fg"
          >
            {t("verify.backToSignIn")}
          </Link>
        </div>

        {demo && (
          <p
            data-testid="demo-note"
            className="mt-4 rounded-xl border border-dashed border-line bg-canvas px-3 py-2 text-center text-[10.5px] leading-5 text-fg-subtle"
          >
            {t("verify.demo")}
          </p>
        )}
      </div>
    </AuthShell>
  );
}
