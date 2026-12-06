
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  Flower2,
  Home,
  LifeBuoy,
  UserRound,
  BarChart3,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";
import { useAccount } from "@/state/account";

const navigation = [
  { to: "/app", label: "Home", mobileLabel: "Home", icon: Home, exact: true },
  { to: "/programme", label: "Programme", mobileLabel: "Programme", icon: BookOpen, exact: false },
  { to: "/tools", label: "Wellbeing tools", mobileLabel: "Tools", icon: Flower2, exact: false },
  { to: "/progress", label: "My progress", mobileLabel: "Progress", icon: BarChart3, exact: false },
  { to: "/profile", label: "My profile", mobileLabel: "Profile", icon: UserRound, exact: false },
] as const;

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/app"
      className="group inline-flex shrink-0 items-center gap-3"
      aria-label="Mind Reliever home"
    >
      <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-sky-300/20 to-teal-300/10 shadow-inner shadow-white/10">
        <svg
          viewBox="0 0 48 48"
          className="size-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="mind-reliever-gradient"
              x1="8"
              y1="5"
              x2="40"
              y2="43"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7DD3FC" />
              <stop offset="0.55" stopColor="#5EEAD4" />
              <stop offset="1" stopColor="#2DD4BF" />
            </linearGradient>
          </defs>
          <path
            d="M24 39C13.8 32.9 9 25.9 9 19.2C9 13.7 12.7 10 17.1 10C20.2 10 22.7 12 24 15.1C25.3 12 27.8 10 30.9 10C35.3 10 39 13.7 39 19.2C39 25.9 34.2 32.9 24 39Z"
            stroke="url(#mind-reliever-gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 35C20.8 28.6 20.8 21.7 24 15.1C27.2 21.7 27.2 28.6 24 35Z"
            fill="url(#mind-reliever-gradient)"
            fillOpacity=".8"
          />
          <path
            d="M13.5 23.5C17.5 23.5 21.1 25.4 24 29.2C26.9 25.4 30.5 23.5 34.5 23.5"
            stroke="url(#mind-reliever-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[17px] font-extrabold tracking-[-0.7px] text-white">
            Mind Reliever
          </span>
          <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[2px] text-teal-100/60">
            Space to feel steadier
          </span>
        </span>
      )}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const account = useAccount();
  const { state } = useWellbeing();

  const pathname = useRouterState({
    select: (value) => value.location.pathname,
  });

  const name = state.profile.name || "Your profile";

  const active = (to: string, exact: boolean) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-[#F4F8FA] text-[#202B40]">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#202B50] shadow-xl transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-white/[0.06] bg-[#17243D] px-5 py-7 text-white lg:flex">
        <Brand />

        <div className="mt-12">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[2px] text-sky-100/45">
            Your personal space
          </p>

          <nav className="mt-4 space-y-1.5" aria-label="Main navigation">
            {navigation.map(({ to, label, icon: Icon, exact }) => {
              const selected = active(to, exact);

              return (
                <Link
                  key={to}
                  to={to}
                  activeOptions={{ exact }}
                  activeProps={{ "aria-current": "page" }}
                  className={cn(
                    "group relative flex min-h-[49px] items-center gap-3 overflow-hidden rounded-xl border px-3.5 text-[13px] font-semibold transition-all duration-200",
                    selected
                      ? "border-white/[0.09] bg-gradient-to-r from-teal-400/20 to-sky-400/10 text-white shadow-inner shadow-white/[0.03]"
                      : "border-transparent text-sky-100/65 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  {selected && (
                    <span className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-gradient-to-b from-teal-300 to-sky-300" />
                  )}

                  <Icon
                    className={cn(
                      "size-[19px] shrink-0 transition-colors",
                      selected
                        ? "text-teal-200"
                        : "text-sky-100/55 group-hover:text-teal-200",
                    )}
                    strokeWidth={1.9}
                  />

                  {label}

                  {selected && (
                    <span className="ml-auto size-1.5 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto space-y-5">
          {!account.loading && !account.user && (
            <Link
              to="/auth"
              className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-[13px] font-semibold text-sky-100/75 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <UserRound className="size-[18px]" />
              Sign in
            </Link>
          )}

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#24476A] via-[#1D4054] to-[#15534F] p-4">
            <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full border border-white/[0.09]" />
            <div className="pointer-events-none absolute -right-4 -top-4 size-20 rounded-full border border-white/[0.08]" />

            <div className="relative flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-teal-200">
              <Sparkles className="size-4" />
            </div>

            <p className="relative mt-3 text-[13px] font-semibold leading-5 text-white">
              Take things one step at a time.
            </p>

            <p className="relative mt-1.5 text-[11px] leading-5 text-sky-100/65">
              Small moments of progress matter.
            </p>
          </div>

          <Link
            to="/support"
            className="flex min-h-11 items-center gap-3 rounded-xl border border-white/10 px-3.5 text-[12px] font-semibold text-sky-100/70 transition-all hover:border-teal-300/30 hover:bg-white/[0.06] hover:text-white"
          >
            <LifeBuoy className="size-[17px]" />
            Help & support
            <ArrowUpRight className="ml-auto size-3.5 opacity-60" />
          </Link>

          <Link
            to="/profile"
            className="flex min-w-0 items-center gap-3 border-t border-white/10 pt-5 transition-opacity hover:opacity-80"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-sky-300 to-teal-300 text-sm font-extrabold text-[#172B40] shadow-lg shadow-teal-950/20">
              {name.charAt(0).toUpperCase()}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-bold text-white">
                {name}
              </span>
              <span className="mt-1 block text-[10px] text-sky-100/55">
                Profile and settings
              </span>
            </span>

            <ArrowUpRight className="size-3.5 shrink-0 text-sky-100/40" />
          </Link>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-white/[0.08] bg-[#17243D] px-4 text-white shadow-lg shadow-[#17243D]/10 lg:hidden">
        <Brand />

        <Link
          to="/support"
          aria-label="Help and support"
          className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-sky-100/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LifeBuoy className="size-[19px]" />
        </Link>
      </header>

      {/* Main content */}
      <main
        id="main-content"
        className="min-w-0 px-4 pb-28 pt-7 sm:px-7 lg:ml-[264px] lg:px-10 lg:pb-12 lg:pt-10 xl:px-12"
      >
        <div className="mx-auto w-full max-w-[1320px]">
          {children}
        </div>
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Main navigation"
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#17243D]/95 px-1.5 pt-2 shadow-[0_-10px_35px_rgba(23,36,61,0.2)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {navigation.map(({ to, label, mobileLabel, icon: Icon, exact }) => {
            const selected = active(to, exact);

            return (
              <Link
                key={to}
                to={to}
                aria-label={label}
                activeOptions={{ exact }}
                activeProps={{ "aria-current": "page" }}
                className={cn(
                  "relative flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-bold transition-colors",
                  selected
                    ? "text-teal-200"
                    : "text-sky-100/50 hover:text-sky-100",
                )}
              >
                {selected && (
                  <span className="absolute left-1/2 top-0 h-[2px] w-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-300 to-sky-300" />
                )}

                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-xl transition-colors",
                    selected
                      ? "bg-gradient-to-br from-teal-400/20 to-sky-300/10"
                      : "bg-transparent",
                  )}
                >
                  <Icon
                    className="size-[19px]"
                    strokeWidth={selected ? 2.3 : 1.8}
                  />
                </span>

                <span>{mobileLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

