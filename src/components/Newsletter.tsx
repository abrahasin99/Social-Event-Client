"use client";

import {
  useState,
} from "react";

import { toast } from "sonner";

import {
  ArrowRight,
} from "lucide-react";

import {
  api,
} from "@/lib/api";

export function Newsletter() {
  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
      )
    ) {
      toast.error(
        "Enter a valid email address."
      );
      return;
    }

    setLoading(true);

    try {
      const result = await api.subscribe(
        email.trim()
      );

      toast.success(
        result.message ||
          "Thanks for subscribing!"
      );

      setEmail("");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Subscription failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="site-container pb-20">

      <div className="overflow-hidden rounded-[2rem] bg-lime px-6 py-12 text-slate-950 sm:px-12 md:flex md:items-center md:justify-between md:gap-10">

        <div className="max-w-lg">

          <p className="text-xs font-black uppercase tracking-[.2em]">
            Stay in the loop
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Good news. Good people. Good change.
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-800/80">
            Get updates about community events
            and ways to get involved.
          </p>

        </div>

        <form
          onSubmit={submit}
          className="mt-8 flex w-full max-w-md gap-2 rounded-full bg-white p-1.5 shadow-lg md:mt-0"
        >

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Your email address"
            className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-sm text-slate-900 outline-none"
            aria-label="Email address"
          />

          <button
            disabled={loading}
            className="flex shrink-0 items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
          >
            {loading
              ? "Joining..."
              : "Subscribe"}

            <ArrowRight size={15} />
          </button>

        </form>

      </div>
    </section>
  );
}