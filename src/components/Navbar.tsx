
"use client";

import Link from "next/link";
import { useState } from "react";
import { CiLogin, CiLogout } from "react-icons/ci";
import { usePathname, useRouter } from "next/navigation";

import {
  Menu,
  X,
  ChevronDown,
  LogOut,
  UserRound,
  PlusCircle,
  CalendarDays,
  ListChecks,
} from "lucide-react";

import { ThemeToggle } from "@/components/Theme-toggle";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const avatarFallback = (
    <span className="grid h-full w-full place-items-center rounded-full bg-lime text-slate-950">
      {user?.name?.charAt(0).toUpperCase() || <UserRound size={17} />}
    </span>
  );

  const avatar = user?.image && !imageError ? (
    <img
      src={user.image}
      alt={`${user.name || "User"}'s profile`}
      className="h-full w-full rounded-full object-cover"
      onError={() => setImageError(true)}
    />
  ) : (
    avatarFallback
  );

  async function signOut() {
    try {
      await authClient.signOut();

      setProfileOpen(false);
      setMenuOpen(false);
      toast.success("You have been signed out.");

      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    }
  }

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      onClick={() => setMenuOpen(false)}
      className={`nav-link ${pathname === href ? "nav-link-active" : ""}`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="site-container flex h-19 items-center justify-between gap-4">

        {/* Logo */}

        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="GoodGround home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-lime text-xl font-black text-slate-950">
            g.
          </span>

          <span className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
            good
            <span className="text-lime-700 dark:text-lime">ground</span>
          </span>
        </Link>

        {/* Desktop navigation */}

        <div className="hidden items-center gap-8 md:flex">
          {navLink("/", "Home")}
          {navLink("/upcoming-events", "Upcoming Events")}
        </div>

        {/* Desktop actions */}

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />

          {!isPending && user ? (
            <>
              {/* Profile dropdown */}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-expanded={profileOpen}
                  className="flex items-center gap-2 rounded-full border border-slate-200 p-1.5 pr-3 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900"
                >
                  <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full">
                    {avatar}
                  </span>

                  <span className="max-w-28 truncate text-sm font-semibold">
                    {user.name}
                  </span>

                  <ChevronDown size={15} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">

                    <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3 dark:border-slate-800">
                      <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                        {avatar}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">
                          {user.name}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      onClick={() => setProfileOpen(false)}
                      className="dropdown-link"
                      href="/create-event"
                    >
                      <PlusCircle size={16} />
                      Create Event
                    </Link>

                    <Link
                      onClick={() => setProfileOpen(false)}
                      className="dropdown-link"
                      href="/manage-events"
                    >
                      <CalendarDays size={16} />
                      Manage Events
                    </Link>

                    <Link
                      onClick={() => setProfileOpen(false)}
                      className="dropdown-link"
                      href="/joined-events"
                    >
                      <ListChecks size={16} />
                      Joined Events
                    </Link>

                    <button
                      onClick={signOut}
                      className="dropdown-link w-full text-left text-rose-600"
                    >
                      <LogOut size={16} />
                      Log Out
                    </button>
                  </div>
                )}
              </div>

              {/* Separate logout button */}

              <button
                onClick={signOut}
                className="button-dark px-4! py-2.5! text-sm"
              >
                <CiLogout />
                Logout
              </button>
            </>
          ) : !isPending ? (
            <Link
              href="/sign-in"
              className="button-dark px-5! py-2.5! text-sm"
            >
              <CiLogin />
              Login
            </Link>
          ) : (
            <span className="h-10 w-28 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
          )}
        </div>

        {/* Mobile actions */}

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          {user && (
            <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
              {avatar}
            </span>
          )}

          <button
            className="icon-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="site-container flex flex-col items-start gap-4">

            {navLink("/", "Home")}
            {navLink("/upcoming-events", "Upcoming Events")}

            {user ? (
              <>
                <div className="flex items-center gap-3 pt-2">
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                    {avatar}
                  </span>

                  <div className="min-w-0 text-sm">
                    <p className="truncate font-bold">{user.name}</p>
                    <p className="truncate text-slate-500">{user.email}</p>
                  </div>
                </div>

                {navLink("/create-event", "Create Event")}
                {navLink("/manage-events", "Manage Events")}
                {navLink("/joined-events", "Joined Events")}

                <button onClick={signOut} className="button-dark w-full">
                  <CiLogout />
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/sign-in"
                className="button-dark w-full text-center"
              >
                <CiLogin />
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
