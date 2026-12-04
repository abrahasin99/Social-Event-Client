"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
      });

      if (result.error) {
        throw new Error(
          result.error.message ||
            "Unable to sign in."
        );
      }

      toast.success("Welcome back!");

      router.push("/");
      router.refresh();

    } catch (e) {
      toast.error(
        e instanceof Error
          ? e.message
          : "Sign in failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="site-container grid min-h-[70vh] place-items-center py-14">

      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >

        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-xl font-black text-slate-950">
          g.
        </span>

        <h1 className="mt-6 text-3xl font-black">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Sign in to keep doing good in your community.
        </p>

        <div className="mt-7 space-y-4">

          <div>

            <label
              className="field-label"
              htmlFor="email"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>

          <div>

            <label
              className="field-label"
              htmlFor="password"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

        </div>

        <button
          disabled={loading}
          className="button-lime mt-7 w-full"
        >
          {loading
            ? "Signing in..."
            : "Sign in"}
        </button>

        <p className="mt-6 text-center text-sm text-slate-500">

          New to GoodGround?

          {" "}

          <Link
            className="font-bold text-lime-800 dark:text-lime"
            href="/sign-up"
          >
            Create an account
          </Link>

        </p>

      </form>
    </section>
  );
}