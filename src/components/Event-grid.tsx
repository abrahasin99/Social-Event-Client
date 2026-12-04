"use client";

import {
  useEffect,
  useState,
} from "react";

import { api } from "@/lib/api";

import type {
  SocialEvent,
} from "@/types/event";

import {
  EventCard,
} from "@/components/Event-card";

import {
  SkeletonCard,
} from "@/components/Skeleton-card";

import {
  CalendarX,
} from "lucide-react";

export function EventGrid({
  status = "upcoming",
  limit,
  category,
}: {
  status?: "upcoming" | "past";
  limit?: number;
  category?: string;
}) {
  const [events, setEvents] =
    useState<SocialEvent[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    api
      .getEvents(status)
      .then((data) => {
        if (active) {
          // Filter by category first, then apply the limit
          const filtered = category
            ? data.filter(
                (event) =>
                  event.category === category
              )
            : data;

          setEvents(
            limit
              ? filtered.slice(0, limit)
              : filtered
          );
        }
      })
      .catch((err: Error) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [status, limit, category]);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({
          length: limit || 6,
        }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        {error}. Check that your Express API is
        running and NEXT_PUBLIC_API_URL is correct.
      </div>
    );
  }

  if (!events.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 px-6 py-14 text-center dark:border-slate-700">

        <CalendarX
          className="mx-auto text-slate-400"
          size={34}
        />

        <h3 className="mt-4 text-lg font-bold">
          {category
            ? `No ${status} ${category.toLowerCase()} events yet`
            : `No ${status} events yet`}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Be the first to bring your community together.
        </p>

      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {events.map((event) => (
        <EventCard
          key={event._id}
          event={event}
          past={status === "past"}
        />
      ))}

    </div>
  );
}