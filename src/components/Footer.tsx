import Link from "next/link";

import {
  Heart,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-slate-950 text-white">

      <div className="site-container grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr]">

        {/* Brand */}

        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-black"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-slate-950">
              g.
            </span>

            goodground
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Small acts. Stronger communities.
            Find people, create initiatives,
            and make local change happen together.
          </p>

          <div className="mt-5 flex gap-3 text-slate-400">

            <a
              aria-label="Instagram"
              href="#"
              className="social-link"
            >
              <Instagram size={17} />
            </a>

            <a
              aria-label="Facebook"
              href="#"
              className="social-link"
            >
              <Facebook size={17} />
            </a>

            <a
              aria-label="LinkedIn"
              href="#"
              className="social-link"
            >
              <Linkedin size={17} />
            </a>

          </div>
        </div>

        {/* Quick links */}

        <div>
          <h3 className="font-bold">
            Explore
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">

            <Link
              className="hover:text-lime"
              href="/upcoming-events"
            >
              Upcoming Events
            </Link>

            <Link
              className="hover:text-lime"
              href="/create-event"
            >
              Create Event
            </Link>

            <Link
              className="hover:text-lime"
              href="/joined-events"
            >
              Joined Events
            </Link>

          </div>
        </div>

        {/* Purpose */}

        <div>
          <h3 className="font-bold">
            Our purpose
          </h3>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            A community-powered space for
            volunteering, sharing resources,
            and turning good intentions into
            meaningful action.
          </p>
        </div>

      </div>

      {/* Copyright */}

      <div className="border-t border-white/10">

        <div className="site-container flex flex-col justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">

          <span>
            © {new Date().getFullYear()} GoodGround.
            Built for communities.
          </span>

          <span className="inline-flex items-center gap-1">
            Made with

            <Heart
              size={12}
              className="fill-lime text-lime"
            />

            for social good
          </span>

        </div>
      </div>
    </footer>
  );
}