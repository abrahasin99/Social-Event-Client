"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowRight,
  Eye,
  EyeOff,
  HeartHandshake,
  Loader2,
  LockKeyhole,
  Mail,
  UserRound,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [photoURL, setPhotoURL] = useState("");

  const googleEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";

  const passwordValid =
    password.length >= 6 && /[A-Z]/.test(password) && /[a-z]/.test(password);

  const inputClass =
    "block h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-lime-600 focus:ring-2 focus:ring-lime-600/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500";

  const passwordInputClass =
    "block h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-lime-600 focus:ring-2 focus:ring-lime-600/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500";

  const iconClass =
    "pointer-events-none absolute left-4 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/2 text-slate-400";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (name.trim().length < 2) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!passwordValid) {
      toast.error(
        "Password must have at least 8 characters, including uppercase and lowercase letters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        image: photoURL.trim() || undefined,
        callbackURL: "/",
      });

      if (error) {
        throw new Error(error.message || "Unable to create your account.");
      }

      if (!data) {
        throw new Error("Unable to complete registration.");
      }

      toast.success("Account Successfully Created, Welcome to GoodGround!");

      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
    setGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/?signup=success",
      });

      if (error) {
        throw new Error(error.message || "Google registration failed.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to connect with Google.",
      );

      setGoogleLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 py-16">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-lime/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-lime/20 blur-[100px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-2">
        {/* Left panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#111827] p-10 text-white lg:flex">
          <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-50 border-lime/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-lime/10 blur-3xl" />

          <Link href="/" className="relative flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime text-xl font-black text-slate-950">
              g.
            </span>

            <span className="text-xl font-black tracking-tight">
              good<span className="text-lime">ground</span>
            </span>
          </Link>

          <div className="relative py-16">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-lime text-slate-950">
              <HeartHandshake size={32} />
            </div>

            <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight">
              Be part of
              <br />
              something
              <br />
              <span className="text-lime">meaningful.</span>
            </h1>

            <p className="mt-6 max-w-sm text-base leading-8 text-slate-300">
              Create initiatives, meet volunteers, support local causes, and
              turn your ideas into real community impact.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Discover meaningful local events",
                "Connect with like-minded people",
                "Make a difference together",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-slate-300"
                >
                  <CheckCircle2 size={17} className="shrink-0 text-lime" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center gap-2 text-sm text-slate-400">
            <ShieldCheck size={17} className="text-lime" />
            Join a community built on kindness and action.
          </div>
        </div>

        {/* Right panel */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <Link href="/" className="mb-10 flex items-center gap-3 lg:hidden">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime text-xl font-black text-slate-950">
                g.
              </span>

              <span className="text-xl font-black text-slate-950 dark:text-white">
                good<span className="text-lime-700 dark:text-lime">ground</span>
              </span>
            </Link>

            <div>
              <span className="text-xs font-black uppercase tracking-[.2em] text-lime-800 dark:text-lime">
                Get started
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Create your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Join people who are making their communities better.
              </p>
            </div>

            {/* Google registration */}
            {googleEnabled && (
              <>
                <button
                  type="button"
                  onClick={handleGoogleSignUp}
                  disabled={googleLoading || loading}
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                >
                  {googleLoading ? (
                    <Loader2 size={19} className="animate-spin" />
                  ) : (
                    <FcGoogle size={21} />
                  )}

                  {googleLoading
                    ? "Connecting to Google..."
                    : "Continue with Google"}
                </button>

                <div className="my-7 flex items-center gap-4">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />

                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Or register with email
                  </span>

                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                </div>
              </>
            )}

            {/* Registration form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="name" className="field-label">
                  Full name
                </label>

                <div className="relative mt-2">
                  <UserRound className={iconClass} />

                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    className={inputClass}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="field-label">
                  Email address
                </label>

                <div className="relative mt-2">
                  <Mail className={iconClass} />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              {/* Profile Photo URL */}
              <div>
                <label htmlFor="photoURL" className="field-label">
                  Profile photo URL{" "}
                  <span className="text-slate-400">(Optional)</span>
                </label>

                <input
                  id="photoURL"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  className={inputClass + " mt-2"}
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="field-label">
                  Password
                </label>

                <div className="relative mt-2">
                  <LockKeyhole className={iconClass} />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    className={passwordInputClass}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    maxLength={128}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-slate-700 dark:hover:text-white"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <p
                  className={`mt-2 text-xs ${
                    password.length === 0
                      ? "text-slate-400"
                      : passwordValid
                        ? "text-green-600"
                        : "text-rose-500"
                  }`}
                >
                  Use at least 6 characters, including uppercase and lowercase
                  letters.
                </p>
              </div>

              {/* Confirm password */}
              <div>
                <label htmlFor="confirmPassword" className="field-label">
                  Confirm password
                </label>

                <div className="relative mt-2">
                  <LockKeyhole className={iconClass} />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter your password again"
                    className={passwordInputClass}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 transition hover:text-slate-700 dark:hover:text-white"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {confirmPassword.length > 0 && (
                  <p
                    className={`mt-2 text-xs ${
                      password === confirmPassword
                        ? "text-green-600"
                        : "text-rose-500"
                    }`}
                  >
                    {password === confirmPassword
                      ? "Passwords match."
                      : "Passwords do not match."}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={
                  loading ||
                  googleLoading ||
                  !passwordValid ||
                  password !== confirmPassword
                }
                className="button-lime mt-3 w-full py-4 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Login link */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-extrabold text-lime-800 hover:underline dark:text-lime"
              >
                Sign in
              </Link>
            </p>

            <p className="mt-8 text-center text-xs leading-6 text-slate-400">
              By creating an account, you agree to participate responsibly and
              contribute positively to your community.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
