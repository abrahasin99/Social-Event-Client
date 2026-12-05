import Link from "next/link";
import { SignupToast } from "@/components/Signup-toast";

import {
  ArrowRight,
  HeartHandshake,
  Sprout,
  Users,
  Sparkles,
} from "lucide-react";

import { EventGrid } from "@/components/Event-grid";
import { Newsletter } from "@/components/Newsletter";

const values = [
  {
    icon: HeartHandshake,
    title: "Bring people together",
    text: "Meet neighbors who care about the same causes and want to make a difference.",
  },
  {
    icon: Sprout,
    title: "Turn ideas into action",
    text: "Create a local initiative, invite volunteers, and make your plan happen.",
  },
  {
    icon: Users,
    title: "See the impact",
    text: "Build momentum through shared effort and visible community participation.",
  },
];

// Keep this identical to the list in your create-event form
const EVENT_CATEGORIES = [
  "Donation",
  "Clean-up",
  "Plantation",
  "Winter relief",
  "Health camp",
  "Blood donation",
  "Food distribution",
  "Education",
  "Other",
];

export default async function HomePage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const params = (await searchParams) ?? {};

  const activeCategory = EVENT_CATEGORIES.includes(
    params.category ?? ""
  )
    ? params.category
    : undefined;

  return (
    <>

    <SignupToast />

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#101827] text-white">

        <div className="absolute -right-24 -top-40 h-130 w-130 rounded-full bg-lime/15 blur-3xl" />

        <div className="absolute -bottom-56 left-1/3 h-105 w-105 rounded-full bg-[#000080]/40 blur-3xl" />

        <div className="site-container relative grid min-h-152.5 items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr]">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-lime">
              <Sparkles size={14} />
              Community starts with you
            </span>

            <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Join hands.
              <br />

              <span className="text-lime">
                Serve your
              </span>

              <br />

              community.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Discover local initiatives,
              bring people together, and
              turn small acts of kindness
              into lasting change.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/upcoming-events"
                className="button-lime"
              >
                Browse upcoming events
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/create-event"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 font-bold text-white transition hover:border-lime hover:text-lime"
              >
                Create an event
              </Link>

            </div>

            <div className="mt-12 flex items-center gap-5 text-sm text-slate-400">

              <span className="flex -space-x-2">

                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#101827] bg-lime text-slate-950">
                  ✦
                </span>

                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#101827] bg-amber-200">
                  ♡
                </span>

                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#101827] bg-sky-200">
                  ✿
                </span>

              </span>

              <span>
                Good things grow when we do them together.
              </span>

            </div>

          </div>

          {/* Hero visual */}

          <div className="relative mx-auto w-full max-w-lg">

            <div className="absolute -inset-4 rotate-3 rounded-[2.5rem] bg-lime/20" />

            <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-slate-800 p-3 shadow-2xl">

              <div className="grid aspect-[4/4.4] place-items-center overflow-hidden rounded-[1.7rem] bg-linear-to-br from-[#d8f88b] via-[#a8ce47] to-[#365b38]">

                <div className="relative flex h-full w-full flex-col justify-end p-7">

                  <div className="absolute left-8 top-10 h-44 w-44 rounded-full border-24 border-white/20" />

                  <div className="absolute right-8 top-16 h-28 w-28 rounded-full bg-lime/70 blur-sm" />

                  <div className="relative rounded-3xl bg-slate-950/85 p-6 backdrop-blur">

                    <p className="text-xs font-bold uppercase tracking-[.2em] text-lime">
                      A little goes a long way
                    </p>

                    <p className="mt-2 text-3xl font-black leading-tight text-white">
                      Make your
                      <br />
                      neighborhood better.
                    </p>

                    <p className="mt-3 text-sm text-slate-300">
                      One event. Many helping hands.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="absolute -bottom-6 -left-5 rounded-2xl bg-lime px-5 py-4 text-slate-950 shadow-xl">

              <p className="text-xs font-bold uppercase tracking-wider">
                Your community
              </p>

              <p className="text-lg font-black">
                Your impact.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* FEATURES */}

      <section className="site-container py-20">

        <div className="mx-auto max-w-2xl text-center">

          <p className="section-kicker">
            Why GoodGround
          </p>

          <h2 className="section-title mt-3">
            Good intentions deserve{" "}
            <span className="text-lime-700 dark:text-lime">
              a place to grow.
            </span>
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            From neighborhood cleanups to
            donation drives, make it easier
            for people to find a cause and take part.
          </p>

        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">

          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"
            >

              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime-pale text-slate-950">
                <Icon size={23} />
              </span>

              <h3 className="mt-5 text-lg font-extrabold">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                {text}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* UPCOMING EVENTS */}

      <section
        id="upcoming"
        className="scroll-mt-20 bg-[#f1f5e8] py-20 dark:bg-slate-900/60"
      >

        <div className="site-container">

          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>

              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-lime-800 dark:text-lime">
                Find your next good thing
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Upcoming events
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Local people. Real causes. Shared action.
              </p>

            </div>

            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 text-sm font-bold"
            >
              Explore all events
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* Category filter */}

          <div
            className="-mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-2"
            role="tablist"
            aria-label="Filter events by category"
          >

            {["All", ...EVENT_CATEGORIES].map((category) => {
              const isActive =
                category === "All"
                  ? !activeCategory
                  : activeCategory === category;

              const href =
                category === "All"
                  ? "/#upcoming"
                  : `/?category=${encodeURIComponent(category)}#upcoming`;

              return (
                <Link
                  key={category}
                  href={href}
                  scroll={false}
                  role="tab"
                  aria-selected={isActive}
                  className={
                    isActive
                      ? "shrink-0 rounded-full bg-lime px-4 py-2 text-sm font-bold text-slate-950"
                      : "shrink-0 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-lime hover:text-slate-950 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
                  }
                >
                  {category}
                </Link>
              );
            })}

          </div>

          <EventGrid
            key={activeCategory ?? "all"}
            status="upcoming"
            limit={6}
            category={activeCategory}
          />

        </div>
      </section>

      {/* PAST EVENTS */}

      <section className="site-container py-20">

        <div className="mb-9">

          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-slate-500">
            Stories of action
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Past community events
          </h2>

        </div>

        <EventGrid
          status="past"
          limit={6}
        />

      </section>

      {/* NEWSLETTER */}

      <Newsletter />

    </>
  );
}