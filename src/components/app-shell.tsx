
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Flower2,
  Heart,
  Home,
  Leaf,
  LifeBuoy,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { activityStreak } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";

const navigation = [
  {
    to: "/app",
    label: "Home",
    mobileLabel: "Home",
    icon: Home,
    exact: true,
  },
  {
    to: "/programme",
    label: "Programme",
    mobileLabel: "Programme",
    icon: BookOpen,
    exact: false,
  },
  {
    to: "/tools",
    label: "Wellbeing tools",
    mobileLabel: "Tools",
    icon: Flower2,
    exact: false,
  },
  {
    to: "/progress",
    label: "My progress",
    mobileLabel: "Progress",
    icon: BarChart3,
    exact: false,
  },
  {
    to: "/profile",
    label: "My profile",
    mobileLabel: "Profile",
    icon: UserRound,
    exact: false,
  },
] as const;

const supportEmail = "support@mindreliever.com";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/app"
      className="inline-flex shrink-0 items-center gap-3"
      aria-label="Mind Reliever home"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-300/10 text-teal-300 shadow-[0_0_20px_rgba(45,212,191,0.08)]">
        <Leaf className="size-5" strokeWidth={2} />
      </span>

      {!compact && (
        <span className="font-display text-[1.3rem] font-semibold tracking-[-0.04em] text-white">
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
  const profileName = state.profile.name || "Your profile";
  const initials = profileName.trim().charAt(0).toUpperCase() || "M";

  function isActive(to: string, exact: boolean) {
    return exact ? pathname === to : pathname.startsWith(to);
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07111f] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 size-[500px] rounded-full bg-cyan-500/[0.035] blur-[130px]" />
        <div className="absolute -bottom-60 left-1/3 size-[500px] rounded-full bg-teal-500/[0.035] blur-[130px]" />
      </div>

      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-full bg-teal-400 px-5 py-3 text-sm font-semibold text-[#06202b] shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-white/[0.07] bg-[#081522] px-5 py-7 text-white lg:flex">
        <div className="px-2">
          <Brand />

          <p className="ml-[3.25rem] mt-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-teal-200/50">
            Your wellbeing space
          </p>
        </div>

        <div className="mt-12">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>

          <nav className="space-y-1.5" aria-label="Main navigation">
            {navigation.map(({ to, label, icon: Icon, exact }) => {
              const active = isActive(to, exact);

              return (
                <Link
                  key={to}
                  to={to}
                  activeOptions={{ exact }}
                  activeProps={{ "aria-current": "page" }}
                  className={cn(
                    "group relative flex min-h-[48px] items-center gap-3.5 rounded-xl border border-transparent px-4 text-[13px] font-medium text-slate-400 transition-all duration-200 hover:border-white/[0.06] hover:bg-white/[0.045] hover:text-white",
                    active &&
                      "border-teal-300/15 bg-teal-300/[0.10] text-teal-100 shadow-[inset_0_0_20px_rgba(45,212,191,0.025)]"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-[18px] shrink-0 transition-colors",
                      active
                        ? "text-teal-300"
                        : "text-slate-500 group-hover:text-teal-200"
                    )}
                    strokeWidth={1.9}
                  />

                  <span>{label}</span>

                  {active && (
                    <span className="ml-auto size-1.5 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.65)]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#102a37] to-[#101d2c] p-4">
            <div className="flex size-9 items-center justify-center rounded-xl border border-teal-300/15 bg-teal-300/10 text-teal-300">
              <Heart className="size-[17px]" strokeWidth={1.9} />
            </div>

            <p className="mt-4 font-display text-[17px] leading-6 tracking-[-0.02em] text-white/90">
              “Nothing needs to be solved all at once.”
            </p>

            <p className="mt-3 text-[10px] font-medium text-teal-200/50">
              A thought for today
            </p>
          </div>

          <a
            href={`mailto:${supportEmail}`}
            className="flex min-h-11 items-center gap-3 rounded-xl border border-white/[0.08] px-4 text-xs font-medium text-slate-400 transition-all hover:border-teal-300/20 hover:bg-teal-300/[0.06] hover:text-white"
          >
            <LifeBuoy className="size-[17px] text-teal-300/80" />
            Help & support
            <ArrowUpRight className="ml-auto size-4 opacity-50" />
          </a>

          <Link
            to="/profile"
            aria-label="Open profile and settings"
            aria-current={pathname === "/profile" ? "page" : undefined}
            className="flex items-center gap-3 border-t border-white/[0.08] px-2 pt-5 transition-colors hover:text-teal-200"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-teal-300/25 bg-teal-300/10 text-sm font-semibold text-teal-200">
              {initials}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white/90">
                {profileName}
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Personal settings
              </p>
            </div>

            <UserRound className="size-4 text-slate-500" />
          </Link>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex h-[4.25rem] items-center justify-between border-b border-white/[0.08] bg-[#081522]/95 px-4 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-300/10 text-teal-300">
            <Leaf className="size-[18px]" />
          </span>

          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Mind Reliever
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${supportEmail}`}
            aria-label="Contact support"
            className="flex size-9 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-colors hover:bg-teal-300/10 hover:text-teal-300"
          >
            <LifeBuoy className="size-[17px]" />
          </a>

          <Link
            to="/progress"
            className="flex min-h-9 items-center gap-2 rounded-xl border border-teal-300/15 bg-teal-300/[0.08] px-3 text-xs font-semibold text-teal-200"
            aria-label={`${streak} day activity streak`}
          >
            <Activity className="size-3.5" />
            {streak}
          </Link>
        </div>
      </header>

      {/* Main workspace */}
      <main
        id="main-content"
        className="relative z-10 min-h-screen w-full px-4 pb-32 pt-6 sm:px-7 sm:pt-8 lg:ml-[264px] lg:min-h-screen lg:w-[calc(100%-264px)] lg:px-8 lg:pb-14 lg:pt-9 xl:px-12"
      >
        <div className="w-full min-w-0">
          {children}
        </div>
      </main>

      {/* Mobile bottom navigation */}
      <nav
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#081522]/95 px-1.5 pt-2 shadow-[0_-8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl lg:hidden"
        aria-label="Main navigation"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {navigation.map(
            ({ to, label, mobileLabel, icon: Icon, exact }) => {
              const active = isActive(to, exact);

              return (
                <Link
                  key={to}
                  to={to}
                  activeOptions={{ exact }}
                  activeProps={{ "aria-current": "page" }}
                  className={cn(
                    "relative flex min-h-[3.7rem] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-slate-500 transition-colors",
                    active && "text-teal-300"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-xl transition-colors",
                      active && "bg-teal-300/10"
                    )}
                  >
                    <Icon
                      className="size-[18px]"
                      strokeWidth={active ? 2.2 : 1.7}
                    />
                  </span>

                  <span>{mobileLabel}</span>

                  <span
                    className={cn(
                      "absolute top-0 h-0.5 w-5 rounded-full bg-transparent",
                      active && "bg-teal-300"
                    )}
                  />

                  <span className="sr-only">{label}</span>
                </Link>
              );
            }
          )}
        </div>
      </nav>
    </div>
  );
}



