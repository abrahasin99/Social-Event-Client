import { EventGrid } from "@/components/event-grid";

export default function UpcomingEventsPage() {
  return (
    <section className="site-container min-h-[65vh] py-16">

      <p className="text-xs font-extrabold uppercase tracking-[.2em] text-lime-800 dark:text-lime">
        Find a way to help
      </p>

      <h1 className="mt-3 text-4xl font-black tracking-tight">
        Upcoming events
      </h1>

      <p className="mt-3 max-w-2xl leading-7 text-slate-500">
        Discover local initiatives and join
        people making a positive difference.
      </p>

      <div className="mt-10">
        <EventGrid status="upcoming" />
      </div>

    </section>
  );
}