"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      toast.error(
        "Use at least 8 characters, including uppercase and lowercase letters."
      );

      return;
    }

    setLoading(true);

    try {
      const result = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (result.error) {
        throw new Error(
          result.error.message ||
            "Unable to create account."
        );
      }

      toast.success(
        "Account created successfully!"
      );

      router.push("/");
      router.refresh();

    } catch (e) {
      toast.error(
        e instanceof Error
          ? e.message
          : "Registration failed."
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
          Join the community
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Create an account and start making a difference.
        </p>

        <div className="mt-7 space-y-4">

          {/* Name */}

          <div>

            <label
              className="field-label"
              htmlFor="name"
            >
              Full name
            </label>

            <input
              id="name"
              className="form-control"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

          </div>

          {/* Email */}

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

          {/* Password */}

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
              minLength={8}
              required
            />

            <p className="mt-1 text-xs text-slate-400">
              At least 8 characters, one uppercase
              and one lowercase letter.
            </p>

          </div>

        </div>

        <button
          disabled={loading}
          className="button-lime mt-7 w-full"
        >
          {loading
            ? "Creating account..."
            : "Create account"}
        </button>

        <p className="mt-6 text-center text-sm text-slate-500">

          Already have an account?

          {" "}

          <Link
            className="font-bold text-lime-800 dark:text-lime"
            href="/sign-in"
          >
            Sign in
          </Link>

        </p>

      </form>
    </section>
  );
}