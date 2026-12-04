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
  ShieldCheck,
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const googleEnabled =
    process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe: true,
        callbackURL: "/",
      });

      if (error) {
        throw new Error(
          error.message || "Invalid email or password."
        );
      }

      if (!data) {
        throw new Error("Unable to complete sign in.");
      }

      toast.success("Welcome back!");

      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        throw new Error(
          error.message || "Google sign in failed."
        );
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to connect with Google."
      );
    }
  }

  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 py-16">

      {/* Background decoration */}

      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-lime/20 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-lime/20 blur-[100px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-2">

        {/* Left panel */}

        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#111827] p-10 text-white lg:flex">

          <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[50px] border-lime/10" />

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
              Good things
              <br />
              happen when
              <br />
              <span className="text-lime">we come together.</span>
            </h1>

            <p className="mt-6 max-w-sm text-base leading-8 text-slate-300">
              Connect with people who care.
              Discover meaningful initiatives
              and make a difference in your community.
            </p>

          </div>

          <div className="relative flex items-center gap-2 text-sm text-slate-400">
            <ShieldCheck size={17} className="text-lime" />
            A community built on kindness and action.
          </div>

        </div>

        {/* Right panel */}

        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile logo */}

            <Link
              href="/"
              className="mb-10 flex items-center gap-3 lg:hidden"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime text-xl font-black text-slate-950">
                g.
              </span>

              <span className="text-xl font-black text-slate-950 dark:text-white">
                good<span className="text-lime-700 dark:text-lime">ground</span>
              </span>
            </Link>

            <div>

              <span className="text-xs font-black uppercase tracking-[.2em] text-lime-800 dark:text-lime">
                Welcome back
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Continue discovering opportunities
                to serve your community.
              </p>

            </div>

            {/* Email form */}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {/* Email */}

              <div>
                <label
                  htmlFor="email"
                  className="field-label"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="form-control"
                    style={{ paddingLeft: "3rem" }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}

              <div>
                <label
                  htmlFor="password"
                  className="field-label"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="form-control"
                    style={{ paddingLeft: "3rem", paddingRight: "3rem" }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700 dark:hover:text-white"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="button-lime mt-3 w-full py-4 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            </form>

            {/* Google sign in (at the end) */}

            {googleEnabled && (
              <>
                <div className="my-7 flex items-center gap-4">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />

                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Or continue with Google
                  </span>

                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                >
                  <FcGoogle size={21} />
                  Continue with Google
                </button>
              </>
            )}

            {/* Register link */}

            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}

              <Link
                href="/sign-up"
                className="font-extrabold text-lime-800 hover:underline dark:text-lime"
              >
                Create an account
              </Link>
            </p>

            <p className="mt-8 text-center text-xs leading-6 text-slate-400">
              By continuing, you agree to use GoodGround
              responsibly and help build a better community.
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}