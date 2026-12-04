"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  ImagePlus,
  Users,
  Send,
  Tag,
} from "lucide-react";

import { toast } from "sonner";

import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

import type {
  CreateEventPayload,
} from "@/types/event";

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

// Inline padding so it always beats the padding set in `.form-control`
const withIcon = { paddingLeft: "2.75rem" };

export default function CreateEventPage() {
  const router = useRouter();

  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const [submitting, setSubmitting] =
    useState(false);

  const [form, setForm] =
    useState<CreateEventPayload>({
      title: "",
      description: "",
      category: "",
      location: "",
      area: "",
      city: "Dhaka",
      date: "",
      imageUrl: "",
      capacity: null,
    });

  if (!isPending && !session?.user) {
    return (
      <div className="site-container grid min-h-[65vh] place-items-center py-16">

        <div className="max-w-md text-center">

          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-lime">
            <Users />
          </div>

          <h1 className="mt-5 text-3xl font-black">
            Sign in to create an event
          </h1>

          <p className="mt-3 text-slate-500">
            Your community initiative starts with an account.
          </p>

          <Link
            href="/sign-in"
            className="button-dark mt-6"
          >
            Sign in
          </Link>

        </div>
      </div>
    );
  }

  function update<K extends keyof CreateEventPayload>(
    key: K,
    value: CreateEventPayload[K]
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.category ||
      !form.location.trim() ||
      !form.date
    ) {
      toast.error(
        "Please complete all required fields."
      );
      return;
    }

    if (
      new Date(form.date).getTime() <= Date.now()
    ) {
      toast.error(
        "Choose a future date and time."
      );
      return;
    }

    setSubmitting(true);

    try {
      await api.createEvent({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        location: form.location.trim(),
        capacity: form.capacity
          ? Number(form.capacity)
          : null,
        date: new Date(form.date).toISOString(),
      });

      toast.success(
        "Your event has been published!"
      );

      router.push("/manage-events");
      router.refresh();

    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to publish event."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="site-container max-w-5xl py-12 sm:py-16">

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500"
      >
        <ArrowLeft size={16} />
        Back home
      </Link>

      <div className="mt-7 grid gap-10 lg:grid-cols-[.75fr_1.25fr]">

        {/* Left information */}

        <div>

          <p className="text-xs font-black uppercase tracking-[.2em] text-lime-800 dark:text-lime">
            Start something good
          </p>

          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            Create an event.
            <br />

            <span className="text-lime-700 dark:text-lime">
              Make an impact.
            </span>
          </h1>

          <p className="mt-5 leading-7 text-slate-500">
            Bring your community together around
            a cause. Share the details, invite
            volunteers, and make it happen.
          </p>

          <div className="mt-8 rounded-3xl bg-[#F6FFD8] p-6 text-slate-900">

            <div className="flex items-center gap-3">

              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime">
                <MapPin size={19} />
              </span>

              <p className="font-bold">
                Make it local
              </p>

            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              A clear location and date help
              nearby volunteers plan their participation.
            </p>

          </div>

        </div>

        {/* Form */}

        <form
          onSubmit={submit}
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 sm:p-8"
        >

          <div className="mb-7">

            <h2 className="text-2xl font-black">
              Event details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Fields marked with * are required.
            </p>

          </div>

          <div className="space-y-5">

            {/* Title */}

            <div>
              <label
                className="field-label"
                htmlFor="title"
              >
                Event title *
              </label>

              <input
                id="title"
                className="form-control"
                placeholder="e.g. Winter Clothes Distribution"
                value={form.title}
                onChange={(e) =>
                  update("title", e.target.value)
                }
                maxLength={100}
                required
              />
            </div>

            {/* Category */}

            <div>
              <label
                className="field-label"
                htmlFor="category"
              >
                Event category *
              </label>

              <div className="relative">

                <Tag
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={17}
                />

                <select
                  id="category"
                  className="form-control"
                  style={withIcon}
                  value={form.category}
                  onChange={(e) =>
                    update("category", e.target.value)
                  }
                  required
                >
                  <option value="" disabled>
                    Select a category
                  </option>

                  {EVENT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

              </div>
            </div>

            {/* Description */}

            <div>
              <label
                className="field-label"
                htmlFor="description"
              >
                What is this event about? *
              </label>

              <textarea
                id="description"
                className="form-control min-h-32 resize-y"
                placeholder="Describe the cause, activities, and how volunteers can help..."
                value={form.description}
                onChange={(e) =>
                  update("description", e.target.value)
                }
                maxLength={2000}
                required
              />
            </div>

            {/* Area and city */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label
                  className="field-label"
                  htmlFor="area"
                >
                  Area / neighborhood
                </label>

                <input
                  id="area"
                  className="form-control"
                  placeholder="Mirpur 10"
                  value={form.area}
                  onChange={(e) =>
                    update("area", e.target.value)
                  }
                />
              </div>

              <div>
                <label
                  className="field-label"
                  htmlFor="city"
                >
                  City
                </label>

                <input
                  id="city"
                  className="form-control"
                  placeholder="Dhaka"
                  value={form.city}
                  onChange={(e) =>
                    update("city", e.target.value)
                  }
                />
              </div>

            </div>

            {/* Location */}

            <div>
              <label
                className="field-label"
                htmlFor="location"
              >
                Venue / full location *
              </label>

              <div className="relative">

                <MapPin
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={17}
                />

                <input
                  id="location"
                  className="form-control"
                  style={withIcon}
                  placeholder="Community center, road, landmark..."
                  value={form.location}
                  onChange={(e) =>
                    update("location", e.target.value)
                  }
                  required
                />

              </div>
            </div>

            {/* Date and capacity */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label
                  className="field-label"
                  htmlFor="date"
                >
                  Date and time *
                </label>

                <div className="relative">

                  <CalendarDays
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    id="date"
                    type="datetime-local"
                    min={new Date(
                      Date.now() + 60000
                    ).toISOString().slice(0, 16)}
                    className="form-control"
                    style={withIcon}
                    value={form.date}
                    onChange={(e) =>
                      update("date", e.target.value)
                    }
                    required
                  />

                </div>
              </div>

              <div>
                <label
                  className="field-label"
                  htmlFor="capacity"
                >
                  Volunteer capacity
                </label>

                <div className="relative">

                  <Users
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    id="capacity"
                    type="number"
                    min="1"
                    className="form-control"
                    style={withIcon}
                    placeholder="No limit"
                    value={form.capacity ?? ""}
                    onChange={(e) =>
                      update(
                        "capacity",
                        e.target.value
                          ? Number(e.target.value)
                          : null
                      )
                    }
                  />

                </div>
              </div>

            </div>

            {/* Image URL */}

            <div>

              <label
                className="field-label"
                htmlFor="imageUrl"
              >
                Cover image URL
              </label>

              <div className="relative">

                <ImagePlus
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={17}
                />

                <input
                  id="imageUrl"
                  type="url"
                  className="form-control"
                  style={withIcon}
                  placeholder="https://example.com/event-image.jpg"
                  value={form.imageUrl}
                  onChange={(e) =>
                    update("imageUrl", e.target.value)
                  }
                />

              </div>

              <p className="mt-1.5 text-xs text-slate-400">
                Use a publicly accessible image URL.
              </p>

            </div>

          </div>

          {/* Submit */}

          <button
            disabled={submitting || isPending}
            className="button-lime mt-8 w-full py-4 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? "Publishing..."
              : "Publish Event"}

            <Send size={17} />
          </button>

        </form>
      </div>
    </section>
  );
}