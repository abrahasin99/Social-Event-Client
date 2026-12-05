
"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  Save,
} from "lucide-react";

import { toast } from "sonner";

import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

import type {
  CreateEventPayload,
  SocialEvent,
} from "@/types/event";

import {
  toDateTimeLocal,
} from "@/lib/utils";

export default function EditEventPage() {
  const params =
    useParams<{ id: string }>();

  const router = useRouter();

  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const [event, setEvent] =
    useState<SocialEvent | null>(null);

  const [form, setForm] =
    useState<CreateEventPayload | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchEvent() {
      try {
        const data = await api.getEvent(params.id);

        if (cancelled) return;

        setEvent(data);

        setForm({
          title: data.title,
          description: data.description,
          category: data.category,
          location: data.location,
          area: data.area || "",
          city: data.city || "",
          date: toDateTimeLocal(data.date),
          imageUrl: data.imageUrl || "",
          capacity: data.capacity,
        });
      } catch (error) {
        if (!cancelled) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load event."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchEvent();

    return () => {
      cancelled = true;
    };
  }, [params.id]);

  function update<K extends keyof CreateEventPayload>(
    key: K,
    value: CreateEventPayload[K]
  ) {
    setForm((current) =>
      current
        ? {
            ...current,
            [key]: value,
          }
        : current
    );
  }

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!form) return;

    if (
      !form.title?.trim() ||
      !form.description?.trim() ||
      !form.location?.trim() ||
      !form.date
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (new Date(form.date).getTime() <= Date.now()) {
      toast.error("Choose a future date and time.");
      return;
    }

    setSaving(true);

    try {
      const token = await getTokenFromClient();

      if (!token) {
        toast.error("Please sign in again to continue.");
        return;
      }

      await api.updateEvent(
        params.id,
        {
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
          location: form.location.trim(),
          date: new Date(form.date).toISOString(),
          capacity: form.capacity
            ? Number(form.capacity)
            : null,
        },
        token
      );

      toast.success("Event updated successfully.");

      router.push("/manage-events");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update event."
      );
    } finally {
      setSaving(false);
    }
  }

  if (isPending || loading) {
    return (
      <div className="site-container min-h-[60vh] py-20">
        <div className="h-80 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="site-container py-24 text-center">
        <h1 className="text-3xl font-black">
          Sign in required
        </h1>

        <Link
          href="/sign-in"
          className="button-lime mt-5"
        >
          Sign in
        </Link>
      </div>
    );
  }

  if (!event || !form) {
    return (
      <div className="site-container py-24 text-center">
        <h1 className="text-3xl font-black">
          Event not found
        </h1>

        <Link
          href="/manage-events"
          className="button-lime mt-5"
        >
          Back to events
        </Link>
      </div>
    );
  }

  if (event.organizerEmail !== session.user.email) {
    return (
      <div className="site-container py-24 text-center">
        <h1 className="text-3xl font-black">
          You cannot edit this event
        </h1>

        <Link
          href="/manage-events"
          className="button-lime mt-5"
        >
          Back to your events
        </Link>
      </div>
    );
  }

  return (
    <section className="site-container max-w-3xl py-12">
      <Link
        href="/manage-events"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500"
      >
        <ArrowLeft size={16} />
        Back to manage events
      </Link>

      <form
        onSubmit={submit}
        className="mt-7 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 sm:p-9"
      >
        <p className="text-xs font-black uppercase tracking-[.2em] text-lime-800 dark:text-lime">
          Update your initiative
        </p>

        <h1 className="mt-3 text-3xl font-black">
          Edit event
        </h1>

        <div className="mt-7 space-y-5">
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
              value={form.title}
              onChange={(e) =>
                update("title", e.target.value)
              }
              required
              maxLength={100}
            />
          </div>

          <div>
            <label
              className="field-label"
              htmlFor="description"
            >
              Description *
            </label>

            <textarea
              id="description"
              className="form-control min-h-32"
              value={form.description}
              onChange={(e) =>
                update("description", e.target.value)
              }
              required
              maxLength={2000}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="field-label"
                htmlFor="area"
              >
                Area
              </label>

              <input
                id="area"
                className="form-control"
                value={form.area || ""}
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
                value={form.city || ""}
                onChange={(e) =>
                  update("city", e.target.value)
                }
              />
            </div>
          </div>

          <div>
            <label
              className="field-label"
              htmlFor="location"
            >
              Venue / location *
            </label>

            <input
              id="location"
              className="form-control"
              value={form.location}
              onChange={(e) =>
                update("location", e.target.value)
              }
              required
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="field-label"
                htmlFor="date"
              >
                Date and time *
              </label>

              <input
                id="date"
                type="datetime-local"
                className="form-control"
                min={new Date(
                  Date.now() + 60000
                ).toISOString().slice(0, 16)}
                value={form.date}
                onChange={(e) =>
                  update("date", e.target.value)
                }
                required
              />
            </div>

            <div>
              <label
                className="field-label"
                htmlFor="capacity"
              >
                Volunteer capacity
              </label>

              <input
                id="capacity"
                type="number"
                min="1"
                className="form-control"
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

          <div>
            <label
              className="field-label"
              htmlFor="imageUrl"
            >
              Cover image URL
            </label>

            <input
              id="imageUrl"
              type="url"
              className="form-control"
              value={form.imageUrl || ""}
              onChange={(e) =>
                update("imageUrl", e.target.value)
              }
            />
          </div>
        </div>

        <button
          disabled={saving}
          className="button-lime mt-8 w-full disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
          <Save size={17} />
        </button>
      </form>
    </section>
  );
}
