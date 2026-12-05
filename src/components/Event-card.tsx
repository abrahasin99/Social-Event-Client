
"use client";

import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Users,
  ArrowUpRight,
} from "lucide-react";

import type { SocialEvent } from "@/types/event";
import { formatEventDate } from "@/lib/utils";

export function EventCard({
  event,
  past = false,
}: {
  event: SocialEvent;
  past?: boolean;
}) {
  const eventLocation = [
    event.area,
    event.location,
    event.city,
  ]
    .filter(Boolean)
    .join(", ");

  // Static card for past events
  if (past) {
    return (
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {/* Event image */}
        <div className="relative h-48 overflow-hidden bg-lime-100 dark:bg-slate-800">
          {event.imageUrl ? (
            <img
              src={event.imageUrl}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-lime-100 to-lime-300 dark:from-slate-800 dark:to-slate-700">
              <span className="text-5xl">🌱</span>
            </div>
          )}

          {/* Category badge */}
          <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-slate-950">
            {event.category || "Community event"}
          </span>
        </div>

        {/* Event information */}
        <div className="p-5">
          <h3 className="line-clamp-2 text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
            {event.title}
          </h3>

          <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={15} className="shrink-0" />

            <span className="truncate">
              {eventLocation || "Location not specified"}
            </span>
          </p>
        </div>
      </article>
    );
  }

  // Interactive card for upcoming events
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
      {/* Event image */}
      <div className="relative h-48 overflow-hidden bg-lime-100 dark:bg-slate-800">
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-lime-100 to-lime-300 dark:from-slate-800 dark:to-slate-700">
            <span className="text-5xl">🌱</span>
          </div>
        )}

        {/* Category badge */}
        <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-slate-950">
          {event.category || "Community event"}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Date */}
        <div className="flex items-center gap-2 text-xs font-semibold text-lime-800 dark:text-lime-400">
          <CalendarDays size={14} />
          {formatEventDate(event.date)}
        </div>

        {/* Title */}
        <h3 className="mt-3 line-clamp-2 text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          {event.title}
        </h3>

        {/* Location */}
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <MapPin size={15} />

          <span className="truncate">
            {eventLocation}
          </span>
        </p>

        {/* Description */}
        <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {event.description}
        </p>

        {/* Organizer */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">
              Organized by
            </p>

            <p className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
              {event.organizerName || "Community organizer"}
            </p>
          </div>

          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Users size={14} />
            {event.joinedCount ?? 0}
          </div>
        </div>

        {/* Explore event button */}
        <Link
          href={`/events/${event._id}`}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-lime-400 hover:text-slate-950 dark:bg-lime-400 dark:text-slate-950 dark:hover:bg-lime-300"
        >
          Explore event
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
