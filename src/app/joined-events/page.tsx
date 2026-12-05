
"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  CalendarCheck,
} from "lucide-react";

import { toast } from "sonner";

import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

import type {
  SocialEvent,
} from "@/types/event";

import {
  EventCard,
} from "@/components/Event-card";

export default function JoinedEventsPage() {
  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const [events, setEvents] =
    useState<SocialEvent[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchJoinedEvents() {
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

        const data = await api.getJoinedEvents(
          session.user.email,
          token
        );

        if (!cancelled) {
          setEvents(
            data.sort(
              (a, b) =>
                new Date(a.date).getTime() -
                new Date(b.date).getTime()
            )
          );
        }
      } catch (error) {
        if (!cancelled) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load joined events."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchJoinedEvents();

    return () => {
      cancelled = true;
    };
  }, [session?.user?.email, isPending]);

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
      <p className="text-xs font-black uppercase tracking-[.2em] text-lime-800 dark:text-lime">
        Your community calendar
      </p>

      <h1 className="mt-3 text-4xl font-black">
        Joined events
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Events you have signed up to support.
      </p>

      {loading ? (
        <div className="mt-10 h-52 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />
      ) : !events.length ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
          <CalendarCheck
            className="mx-auto text-slate-400"
            size={34}
          />

          <h2 className="mt-4 text-xl font-bold">
            No joined events yet
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Find a cause that matters to you
            and get involved.
          </p>

          <Link
            href="/upcoming-events"
            className="button-lime mt-5"
          >
            Explore events
          </Link>
        </div>
      ) : (
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event._id}
              event={event}
            />
          ))}
        </div>
      )}
    </section>
  );
}
