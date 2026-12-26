import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, GitBranch, LoaderCircle } from "lucide-react";
import { registerSchema } from "../validation/registerSchema";
import { useLang } from "../../lib/i18n";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11c-.5 2.5-2 4.6-4.2 6v5h6.8c4-3.7 6-9 6-14.6Z"
      />
      <path
        fill="#FF3D00"
        d="M24 44c5.6 0 10.3-1.9 13.7-5l-6.8-5c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H6v5.2C9.4 38.9 16.2 44 24 44Z"
      />
      <path
        fill="#4CAF50"
        d="M12.6 27.5a12 12 0 0 1 0-7V15H6a20 20 0 0 0 0 18l6.6-5.5Z"
      />
      <path
        fill="#1976D2"
        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.2 5.8 29.6 4 24 4 16.2 4 9.4 9.1 6 15l6.6 5.5c1.6-4.8 6.1-8.4 11.4-8.4Z"
      />
    </svg>
  );
}

const fieldClass = (invalid) =>
  `flex h-11 w-full rounded-xl border bg-surface px-3.5 text-[13px] text-fg outline-none transition-all duration-200 placeholder:text-fg-subtle focus:ring-4 ${
    invalid
      ? "border-[#E4A3A3] focus:border-[#D98B8B] focus:ring-[#FBEDED]"
      : "border-line focus:border-ink-400 focus:ring-ink-900/5"
  }`;

export default function RegisterForm({
  onSubmit,
  onGoogle,
  onGithub,
  loading,
  error = [],
}) {
  const { t } = useLang();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = registerSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      });

      return;
    }

    setErrors({});

    onSubmit?.({
      name: result.data.name,
      email: result.data.email,
      password: result.data.password,
      password_confirmation: result.data.confirmPassword,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-[13px] font-semibold text-fg lg:hidden"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-strong text-[11px] text-accent">
            C
          </span>
          CoLab
        </Link>

        <h1 className="text-[26px] font-semibold tracking-[-0.03em] text-fg">
          {t("auth.create")}
        </h1>

        <p className="mt-1.5 text-[13px] text-fg-muted">
          {t("auth.createLead")}
        </p>
      </div>

      {error?.length > 0 && (
        <div className="rounded-xl border border-[#F3D6D6] bg-[#FDF3F3] px-3.5 py-2.5">
          {error.map((message, index) => (
            <p key={index} className="text-[12px] font-medium text-[#9B3B3B]">
              {message}
            </p>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onGoogle?.()}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface text-[12.5px] font-medium text-fg-soft transition-colors hover:border-fg-subtle hover:bg-canvas"
        >
          <GoogleIcon />
          {t("auth.google")}
        </button>

        <button
          type="button"
          onClick={() => onGithub?.()}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface text-[12.5px] font-medium text-fg-soft transition-colors hover:border-fg-subtle hover:bg-canvas"
        >
          <GitBranch size={15} />
          {t("auth.github")}
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-line" />
        </div>

        <div className="relative flex justify-center">
          <span className="bg-surface px-3 text-[11px] text-fg-subtle">
            {t("auth.orRegister")}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label
            htmlFor="register-name"
            className="text-[11.5px] font-semibold text-fg-soft"
          >
            {t("auth.fullName")}
          </label>

          <input
            id="register-name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            autoComplete="name"
            className={fieldClass(Boolean(errors.name))}
          />

          {errors.name && (
            <p className="text-[11px] text-[#B04545]">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="register-email"
            className="text-[11.5px] font-semibold text-fg-soft"
          >
            {t("auth.email")}
          </label>

          <input
            id="register-email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            autoComplete="email"
            className={fieldClass(Boolean(errors.email))}
          />

          {errors.email && (
            <p className="text-[11px] text-[#B04545]">{errors.email}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="register-password"
            className="text-[11.5px] font-semibold text-fg-soft"
          >
            {t("auth.password")}
          </label>

          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              autoComplete="new-password"
              className={`${fieldClass(Boolean(errors.password))} pr-10`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle transition-colors hover:text-fg-soft"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          <p className="text-[10.5px] text-fg-subtle">
            {t("auth.atLeast8")}
          </p>

          {errors.password && (
            <p className="text-[11px] text-[#B04545]">{errors.password}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="register-confirm-password"
            className="text-[11.5px] font-semibold text-fg-soft"
          >
            {t("auth.confirmPassword")}
          </label>

          <div className="relative">
            <input
              id="register-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }}
              autoComplete="new-password"
              className={`${fieldClass(Boolean(errors.confirmPassword))} pr-10`}
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle transition-colors hover:text-fg-soft"
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          {errors.confirmPassword && (
            <p className="text-[11px] text-[#B04545]">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-strong py-3 text-[13px] font-semibold text-on-strong transition-all duration-300 hover:opacity-90 disabled:opacity-70"
        >
          {loading ? (
            <>
              <LoaderCircle size={15} className="animate-spin" />
              {t("auth.creating")}
            </>
          ) : (
            t("auth.createBtn")
          )}
        </button>
      </form>

      <p className="text-center text-[12.5px] text-fg-muted">
        {t("auth.haveAccount")}{" "}
        <Link
          to="/login"
          className="font-semibold text-fg underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent-strong"
        >
          {t("auth.signIn")}
        </Link>
      </p>
    </div>
  );
}
