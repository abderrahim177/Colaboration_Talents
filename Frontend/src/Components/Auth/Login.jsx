
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, GitBranch } from "lucide-react";
import { loginSchema } from "../../Components/validation/loginSchema";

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

export default function LoginForm({
  onSubmit,
  onGoogle,
  onGithub,
  loading,
  error = [],
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = loginSchema.safeParse({
      email,
      password,
      rememberMe,
    });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });

      return;
    }

    setErrors({});
    onSubmit?.(result.data);
  };

  return (
    <div className="w-full max-w-[400px] space-y-6">

      {/* Backend Errors */}
      {error?.length > 0 && (
        <div className="rounded-md border border-red-200 bg-red-50 py-2 px-3">
          {error.map((message, index) => (
            <p key={index} className="text-sm text-red-700 font-medium">
              {message}
            </p>
          ))}
        </div>
      )}

      {/* Heading */}
      <div className="space-y-2 text-center">
        <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-zinc-900 text-sm font-semibold text-white">
          C
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Welcome back
        </h1>

        <p className="text-sm text-zinc-500">
          Enter your credentials to access your account
        </p>
      </div>

      {/* Social Login */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onGoogle?.()}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 hover:border-zinc-300"
        >
          <GoogleIcon />
          Google
        </button>

        <button
          type="button"
          onClick={() => onGithub?.()}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 hover:border-zinc-300"
        >
          <GitBranch size={16} />
          GitHub
        </button>
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200" />
        </div>

        <div className="relative flex justify-center">
          <span className="bg-white px-3 text-xs text-zinc-400">
            Or continue with email
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="login-email"
            className="text-sm font-medium text-zinc-900"
          >
            Email
          </label>

          <input
            id="login-email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            autoComplete="email"
            className={`flex h-10 w-full rounded-lg border bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:ring-2 ${
              errors.email
                ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                : "border-zinc-200 focus:border-violet-400 focus:ring-violet-100"
            }`}
          />

          {errors.email && (
            <p className="text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="text-sm font-medium text-zinc-900"
            >
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-xs font-medium text-violet-600 transition hover:text-violet-700 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              autoComplete="current-password"
              className={`flex h-10 w-full rounded-lg border bg-white px-3 py-2 pr-10 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:ring-2 ${
                errors.password
                  ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                  : "border-zinc-200 focus:border-violet-400 focus:ring-violet-100"
              }`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-zinc-700"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-red-600">{errors.password}</p>
          )}
        </div>

        {/* Remember */}
        <div className="flex items-center gap-2">
          <input
            id="remember-me"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="size-4 rounded border-zinc-300 accent-violet-600"
          />

          <label htmlFor="remember-me" className="text-sm text-zinc-500">
            Remember me
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full font-semibold py-3 rounded-xl text-xs transition-all shadow-md mt-2 cursor-pointer flex items-center justify-center gap-2 ${
            loading
              ? "bg-emerald-950/80 text-white/80 cursor-not-allowed shadow-none"
              : "bg-emerald-800 hover:bg-emerald-900 active:scale-[0.99] text-white shadow-emerald-900/10"
          }`}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Sign in en cours ...</span>
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-zinc-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-violet-600 transition hover:text-violet-700 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
