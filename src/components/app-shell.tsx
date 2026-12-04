
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  Flower2,
  Heart,
  Home,
  Leaf,
  LifeBuoy,
  UserRound,
  ArrowUpRight,
} from "lucide-react";
import type { ReactNode } from "react";
import { activityStreak } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";

const navigation = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/programme", label: "Programme", icon: BookOpen, exact: false },
  { to: "/tools", label: "Wellbeing tools", icon: Flower2, exact: false },
  { to: "/progress", label: "My progress", icon: BarChart3, exact: false },
  { to: "/profile", label: "My profile", icon: UserRound, exact: false },
] as const;

const supportEmail = "support@mindreliever.com";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/app"
      className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
      aria-label="Mind Reliever home"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
        <Leaf className="size-5" strokeWidth={1.9} />
      </span>

      {!compact && (
        <span className="font-display text-[1.4rem] font-semibold tracking-[-0.045em] text-slate-900">
          Mind Reliever
        </span>
      )}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { state } = useWellbeing();

  const pathname = useRouterState({
    select: (value) => value.location.pathname,
  });

  const streak = activityStreak(state.activities);

  return (
    <div className="min-h-screen bg-[#fbfcfb] text-slate-900">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-full bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[270px] flex-col border-r border-slate-200/80 bg-white px-6 py-7 lg:flex">
        <div className="px-1">
          <Brand />
          <p className="mt-2 pl-[3.25rem] text-[10px] font-semibold uppercase tracking-[0.19em] text-slate-400">
            Your wellbeing space
          </p>
        </div>

        <div className="mt-12">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Your space
          </p>

          <nav className="space-y-1.5" aria-label="Main navigation">
            {navigation.map(({ to, label, icon: Icon, exact }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact }}
                activeProps={{ "aria-current": "page" }}
                className="group flex min-h-12 items-center gap-3.5 rounded-xl border border-transparent px-4 text-sm font-medium text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-950 aria-[current=page]:border-teal-100 aria-[current=page]:bg-teal-50 aria-[current=page]:text-teal-800"
              >
                <Icon
                  className="size-[1.15rem] shrink-0"
                  strokeWidth={1.8}
                />
                {label}
                {pathname === to || (!exact && pathname.startsWith(to)) ? (
                  <span className="ml-auto size-1.5 rounded-full bg-teal-600" />
                ) : null}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto space-y-5">
          <div className="rounded-2xl border border-slate-100 bg-[#f8faf9] p-5">
            <div className="mb-4 flex size-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Heart className="size-[1.1rem]" strokeWidth={1.7} />
            </div>

            <p className="font-display text-lg leading-6 text-slate-800">
              “Nothing needs to be solved all at once.”
            </p>

            <p className="mt-3 text-[11px] font-medium text-slate-400">
              A thought for today
            </p>
          </div>

          <a
            href={`mailto:${supportEmail}`}
            className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
          >
            <LifeBuoy className="size-[1.1rem]" />
            Help & support
            <ArrowUpRight className="ml-auto size-4 opacity-60" />
          </a>

          <Link
            to="/profile"
            aria-label="Open profile and settings"
            aria-current={pathname === "/profile" ? "page" : undefined}
            className="flex items-center gap-3 border-t border-slate-200 px-2 pt-5 transition-colors hover:text-teal-700"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-teal-100 bg-teal-50 font-display text-base font-semibold text-teal-800">
              {state.profile.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800">
                {state.profile.name}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Your profile
              </p>
            </div>

            <UserRound className="ml-auto size-4 text-slate-400" />
          </Link>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-[4.5rem] items-center justify-between border-b border-slate-200/80 bg-white/95 px-5 backdrop-blur-xl lg:hidden">
        <Brand />

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${supportEmail}`}
            aria-label="Contact support"
            className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-800"
          >
            <LifeBuoy className="size-[1.1rem]" />
          </a>

          <Link
            to="/progress"
            className="flex min-h-10 items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3.5 text-xs font-semibold text-teal-800"
            aria-label={`${streak} day activity streak`}
          >
            <span className="size-1.5 rounded-full bg-teal-600" />
            {streak} day{streak === 1 ? "" : "s"}
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto min-h-[calc(100vh-4.5rem)] w-full max-w-[100rem] px-4 pb-32 pt-6 sm:px-7 sm:pt-9 lg:min-h-screen lg:pb-14 lg:pl-[18.5rem] lg:pr-10 lg:pt-10 xl:pl-[19.5rem]"
      >
        <div className="mx-auto w-full max-w-6xl">
          {children}
        </div>
      </main>

      <nav
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 pt-2 shadow-[0_-8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl lg:hidden"
        aria-label="Main navigation"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {navigation.map(({ to, label, icon: Icon, exact }) => {
            const active = exact
              ? pathname === to
              : pathname.startsWith(to);

            return (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact }}
                activeProps={{ "aria-current": "page" }}
                className={cn(
                  "relative flex min-h-[3.65rem] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-slate-400 transition-colors",
                  active && "text-teal-800"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-12 items-center justify-center rounded-full transition-colors",
                    active && "bg-teal-50"
                  )}
                >
                  <Icon
                    className="size-[1.15rem]"
                    strokeWidth={active ? 2.2 : 1.7}
                  />
                </span>

                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}


