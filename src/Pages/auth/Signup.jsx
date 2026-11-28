import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import {
  Code2,
  Mail,
  Lock,
  UserRound,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();

  const { signUp, signInWithGoogle } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error } = await signUp({
        email,
        password,
        fullName,
      });

      if (error) throw error;

      if (data.session) {
        navigate("/code-studio", { replace: true });
      } else {
        setSuccess(
          "Account created! Please check your email and verify your account before signing in."
        );
      }
    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    setGoogleLoading(true);

    const { error } = await signInWithGoogle();

    if (error) {
      setError(error.message);
      setGoogleLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101010] px-4 py-12 text-white">

      <div className="w-full max-w-[430px]">

        {/* BRAND */}
        <div className="mb-9 text-center">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0440B] shadow-lg shadow-orange-950/30">
            <Code2 size={28} />
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight">
            INVIANTS
          </h1>

          <p className="mt-1 text-[10px] font-bold tracking-[0.3em] text-[#85847E]">
            CODE STUDIO
          </p>

        </div>

        {/* SIGNUP CARD */}
        <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-2xl sm:p-8">

          <div className="mb-7">

            <div className="mb-3 flex items-center gap-2 text-[#F0440B]">
              <Sparkles size={16} />

              <span className="text-xs font-semibold">
                Join INVIANTS
              </span>
            </div>

            <h2 className="text-2xl font-bold">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-[#85847E]">
              Start your coding journey with us.
            </p>

          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="mb-5 flex gap-3 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
              <CheckCircle2 size={18} className="shrink-0" />
              {success}
            </div>
          )}

          {/* GOOGLE SIGNUP */}
          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={googleLoading || loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#202020] py-3 text-sm font-semibold transition hover:bg-[#292929] disabled:opacity-50"
          >
            {googleLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <svg viewBox="0 0 48 48" className="h-[18px] w-[18px]">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" transform="translate(0 4)" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.78 46.98 31.8 46.98 24.55z" />
                <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
            )}

            Continue with Google
          </button>

          {/* DIVIDER */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />

            <span className="text-[11px] text-[#77766F]">
              OR SIGN UP WITH EMAIL
            </span>

            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* FORM */}
          <form onSubmit={handleSignup} className="space-y-5">

            {/* FULL NAME */}
            <div>

              <label className="mb-2 block text-xs font-semibold text-[#D8D6CD]">
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101010] px-4 transition focus-within:border-[#F0440B]">

                <UserRound size={17} className="text-[#77766F]" />

                <input
                  type="text"
                  required
                  minLength={2}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-[#555]"
                />

              </div>
            </div>

            {/* EMAIL */}
            <div>

              <label className="mb-2 block text-xs font-semibold text-[#D8D6CD]">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101010] px-4 transition focus-within:border-[#F0440B]">

                <Mail size={17} className="text-[#77766F]" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-[#555]"
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div>

              <label className="mb-2 block text-xs font-semibold text-[#D8D6CD]">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101010] px-4 transition focus-within:border-[#F0440B]">

                <Lock size={17} className="text-[#77766F]" />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-[#555]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#77766F] hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>

              </div>

              <p className="mt-2 text-[10px] text-[#77766F]">
                Use at least 8 characters.
              </p>

            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading || googleLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0440B] py-3.5 text-sm font-bold text-white transition hover:bg-[#D83B09] disabled:opacity-50"
            >

              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight size={17} />
                </>
              )}

            </button>

          </form>

          {/* LOGIN LINK */}
          <p className="mt-7 text-center text-sm text-[#85847E]">

            Already have an account?{" "}

            <Link
              to="/code-studio/login"
              className="font-semibold text-[#F0440B] hover:underline"
            >
              Sign In
            </Link>

          </p>

        </div>

        <p className="mt-7 text-center text-[11px] text-[#555]">
          © 2026 INVIANTS. Built for developers.
        </p>

      </div>
    </div>
  );
}