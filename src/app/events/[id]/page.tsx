
"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import Link from "next/link";

import {
  CalendarDays,
  MapPin,
  Users,
  ArrowLeft,
  Trash2,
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

export default function EventDetailsPage() {
  const params = useParams<{ id: string }>();

  const router = useRouter();

  const { data: session } =
    authClient.useSession();

  const [event, setEvent] =
    useState<SocialEvent | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [joining, setJoining] =
    useState(false);

  const [confirmingRemove, setConfirmingRemove] =
    useState(false);

  const [removing, setRemoving] =
    useState(false);

  const userEmail = session?.user?.email;

  // Refetch when the signed-in user changes.
  useEffect(() => {
    setLoading(true);

    api
      .getEvent(params.id)
      .then(setEvent)
      .catch((err: Error) =>
        toast.error(err.message)
      )
      .finally(() => setLoading(false));
  }, [params.id, userEmail]);

  const isOrganizer =
    !!session?.user?.email &&
    event?.organizerEmail === session.user.email;

  async function join() {
    if (!session?.user) {
      router.push("/sign-in");
      return;
    }

    if (joining || event?.isJoined) {
      return;
    }

    setJoining(true);

    try {
      const token = await getTokenFromClient();

      if (!token) {
        toast.error("Please sign in again to continue.");
        return;
      }

      await api.joinEvent(params.id, token);

      toast.success("You joined this event!");

      const updated = await api.getEvent(params.id);

      // Force isJoined to true even if the API doesn't return it.
      setEvent({ ...updated, isJoined: true });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Could not join event.";

      if (/already/i.test(message)) {
        setEvent((current) =>
          current
            ? { ...current, isJoined: true }
            : current
        );
      }

      toast.error(message);
    } finally {
      setJoining(false);
    }
  }

  async function removeEvent() {
    if (!session?.user || !isOrganizer) {
      toast.error("You are not authorized to remove this event.");
      return;
    }

    setRemoving(true);

    try {
      const token = await getTokenFromClient();

      if (!token) {
        toast.error("Please sign in again to continue.");
        return;
      }

      await api.deleteEvent(params.id, token);

      toast.success("Your event has been removed.");

      router.push("/manage-events");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Could not remove event."
      );

      setConfirmingRemove(false);
    } finally {
      setRemoving(false);
    }
  }

  if (loading) {
    return (
      <div className="site-container min-h-[60vh] py-20">
        <div className="h-80 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="site-container py-24 text-center">
        <h1 className="text-3xl font-black">
          Event not found
        </h1>

        <Link
          href="/upcoming-events"
          className="button-lime mt-6"
        >
          Browse events
        </Link>
      </div>
    );
  }

  return (
    <section className="site-container max-w-5xl py-12">
      <Link
        href="/upcoming-events"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500"
      >
        <ArrowLeft size={16} />
        Back to events
      </Link>

      <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {/* Image */}
        <div className="h-64 bg-lime-pale sm:h-96">
          {event.imageUrl ? (
            <img
              src={event.imageUrl}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-7xl">
              🌱
            </div>
          )}
        </div>

        <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-[1fr_280px]">
          {/* Event information */}
          <div>
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-slate-950">
              {event.category || "Community initiative"}
            </span>

            <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
              {event.title}
            </h1>

            <p className="mt-5 whitespace-pre-wrap leading-8 text-slate-600 dark:text-slate-300">
              {event.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <p className="flex items-center gap-3 text-sm">
                <CalendarDays className="text-lime-700 dark:text-lime" />
                {formatEventDate(event.date)}
              </p>

              <p className="flex items-center gap-3 text-sm">
                <MapPin className="text-lime-700 dark:text-lime" />
                {[
                  event.area,
                  event.location,
                  event.city,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>

              <p className="flex items-center gap-3 text-sm">
                <Users className="text-lime-700 dark:text-lime" />
                {event.joinedCount ?? 0} people joined
              </p>
            </div>
          </div>

          {/* Join card */}
          <aside className="h-fit rounded-2xl bg-slate-50 p-5 dark:bg-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Organized by
            </p>

            <p className="mt-2 font-bold">
              {event.organizerName || "Community organizer"}
            </p>

            <p className="mt-5 text-sm text-slate-500">
              {event.capacity
                ? `${event.capacity} volunteer spots`
                : "Everyone is welcome"}
            </p>

            <button
              disabled={
                joining ||
                event.isJoined ||
                isOrganizer
              }
              onClick={join}
              className="button-lime mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              {joining
                ? "Joining..."
                : event.isJoined
                ? "Already joined"
                : isOrganizer
                ? "You're the organizer"
                : "Join this event"}
            </button>

            {!session?.user && (
              <p className="mt-3 text-center text-xs text-slate-500">
                Sign in to join this event.
              </p>
            )}

            {/* Remove event (organizer only) */}
            {isOrganizer && (
              <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-700">
                {!confirmingRemove ? (
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmingRemove(true)
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-rose-300 px-4 py-3 text-sm font-bold text-rose-600 transition hover:bg-rose-50 dark:border-rose-500/50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 size={16} />
                    Remove event
                  </button>
                ) : (
                  <div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Remove this event?
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      This permanently deletes the
                      event for everyone who joined.
                      You can't undo this.
                    </p>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={removeEvent}
                        disabled={removing}
                        className="flex-1 rounded-full bg-rose-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {removing
                          ? "Removing..."
                          : "Yes, remove"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setConfirmingRemove(false)
                        }
                        disabled={removing}
                        className="flex-1 rounded-full border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-white disabled:opacity-60 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
