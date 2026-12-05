
"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  CalendarDays,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";

import { toast } from "sonner";

import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

import type {
  SocialEvent,
} from "@/types/event";

import {
  formatEventDate,
} from "@/lib/utils";

export default function ManageEventsPage() {
  const router = useRouter();

  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const [events, setEvents] =
    useState<SocialEvent[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [deleting, setDeleting] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchMyEvents() {
      if (isPending) return;

      if (!session?.user?.email) {
        setLoading(false);
        setEvents([]);
        return;
      }

      setLoading(true);

      try {
        const token = await getTokenFromClient();

        if (!token) {
          throw new Error("Please sign in again to continue.");
        }

        const data = await api.getMyEvents(
          session.user.email,
          token
        );

        if (!cancelled) {
          setEvents(data);
        }
      } catch (error) {
        if (!cancelled) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load your events."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchMyEvents();

    return () => {
      cancelled = true;
    };
  }, [session?.user?.email, isPending]);

  async function remove(id: string) {
    if (
      !window.confirm(
        "Delete this event? This action cannot be undone."
      )
    ) {
      return;
    }

    setDeleting(id);

    try {
      const token = await getTokenFromClient();

      if (!token) {
        throw new Error("Please sign in again to continue.");
      }

      await api.deleteEvent(id, token);

      setEvents((current) =>
        current.filter((event) => event._id !== id)
      );

      toast.success("Event deleted.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Delete failed."
      );
    } finally {
      setDeleting(null);
    }
  }

  if (!isPending && !session?.user) {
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

  return (
    <section className="site-container min-h-[65vh] py-14">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[.2em] text-lime-800 dark:text-lime">
            Your initiatives
          </p>

          <h1 className="mt-3 text-4xl font-black">
            Manage events
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Update or remove events you have created.
          </p>
        </div>

        <Link
          href="/create-event"
          className="button-lime"
        >
          <Plus size={17} />
          Create event
        </Link>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="mt-10 h-48 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />
      ) : !events.length ? (
        /* Empty state */
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
          <CalendarDays
            className="mx-auto text-slate-400"
            size={34}
          />

          <h2 className="mt-4 text-xl font-bold">
            You haven't created an event yet
          </h2>

          <Link
            href="/create-event"
            className="button-dark mt-5"
          >
            Create your first event
          </Link>
        </div>
      ) : (
        /* Event list */
        <div className="mt-9 space-y-4">
          {events.map((event) => (
            <article
              key={event._id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <h2 className="truncate text-lg font-extrabold">
                  {event.title}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  {event.location}
                  {" · "}
                  {formatEventDate(event.date)}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                <Link
                  href={`/events/${event._id}`}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-bold dark:border-slate-700"
                >
                  View
                </Link>

                <button
                  onClick={() =>
                    router.push(
                      `/manage-events/${event._id}/edit`
                    )
                  }
                  className="rounded-full border border-slate-200 p-2.5 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                  aria-label="Edit event"
                >
                  <Pencil size={16} />
                </button>

                <button
                  disabled={deleting === event._id}
                  onClick={() => remove(event._id)}
                  className="rounded-full border border-rose-200 p-2.5 text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                  aria-label="Delete event"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
