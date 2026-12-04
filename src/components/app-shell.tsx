
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  Flower2,
  Heart,
  Home,
  Leaf,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { activityStreak } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";

const navigation = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/programme", label: "Programme", icon: BookOpen, exact: false },
  { to: "/tools", label: "Tools", icon: Flower2, exact: false },
  { to: "/progress", label: "Progress", icon: BarChart3, exact: false },
  { to: "/profile", label: "Profile", icon: UserRound, exact: false },
] as const;

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/app"
      className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap"
      aria-label="Mind Reliever home"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-[0.9rem] bg-primary text-primary-foreground shadow-soft">
        <Leaf className="size-5" strokeWidth={1.8} />
      </span>

      {!compact && (
        <span className="whitespace-nowrap font-display text-[1.65rem] font-medium leading-none tracking-[-0.035em]">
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
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border/75 bg-card/65 px-5 py-7 backdrop-blur-xl lg:flex">
        <div className="px-3">
          <Brand />
        </div>

        <nav className="mt-12 space-y-1.5" aria-label="Main navigation">
          {navigation.map(({ to, label, icon: Icon, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              activeProps={{ "aria-current": "page" }}
              className="group flex min-h-12 items-center gap-3.5 rounded-xl px-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary"
            >
              <Icon className="size-[1.15rem]" strokeWidth={1.8} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="mb-5 rounded-2xl bg-secondary/70 p-5">
            <Heart className="mb-4 size-5 text-primary" strokeWidth={1.7} />

            <p className="font-display text-xl leading-6 text-secondary-foreground">
              “Nothing needs to be solved all at once.”
            </p>

            <p className="mt-3 text-[11px] font-semibold text-muted-foreground">
              A thought for today
            </p>
          </div>

          <Link
            to="/profile"
            aria-label="Open profile and settings"
            aria-current={pathname === "/profile" ? "page" : undefined}
            className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sand font-display text-base text-sand-foreground">
              {state.profile.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-bold">
                {state.profile.name}
              </p>
              <p className="text-[10px] text-muted-foreground">
                Private local profile
              </p>
            </div>
          </Link>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-[4.75rem] items-center justify-between border-b border-border/60 bg-background/90 px-5 backdrop-blur-xl lg:hidden">
        <Brand />

        <Link
          to="/progress"
          className="flex min-h-10 items-center gap-2 rounded-full bg-secondary px-3.5 text-xs font-bold text-secondary-foreground"
          aria-label={`${streak} day activity streak`}
        >
          <span className="size-1.5 rounded-full bg-primary" />
          {streak} day{streak === 1 ? "" : "s"}
        </Link>
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-[90rem] px-4 pb-32 pt-6 sm:px-7 sm:pt-9 lg:pb-14 lg:pl-[18.5rem] lg:pr-10 lg:pt-10 xl:pl-[19rem]"
      >
        <div className="mx-auto w-full max-w-6xl">
          {children}
        </div>
      </main>

      <nav
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-card/95 px-2 pt-2 shadow-lifted backdrop-blur-xl lg:hidden"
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
                  "relative flex min-h-[3.65rem] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-semibold text-muted-foreground transition-colors",
                  active && "text-primary"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-12 items-center justify-center rounded-full transition-colors",
                    active && "bg-primary-soft"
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

