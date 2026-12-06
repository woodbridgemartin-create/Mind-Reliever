import { Link, useRouterState } from "@tanstack/react-router";
import { Activity, BookOpen, Flower2, Home, LifeBuoy, UserRound, BarChart3, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { activityStreak } from "@/lib/wellbeing";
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

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link to="/app" className="inline-flex shrink-0 items-center gap-3" aria-label="Mind Reliever home"><img src="/images/mind-reliever-symbol.png" alt="" className="size-10 rounded-lg object-contain" />{!compact && <span className="text-xl font-bold">Mind Reliever</span>}</Link>;
}

export function AppShell({ children }: { children: ReactNode }) {
  const account = useAccount();
  const { state } = useWellbeing();
  const pathname = useRouterState({ select: (value) => value.location.pathname });
  const streak = activityStreak(state.activities);
  const name = state.profile.name || "Your profile";
  const active = (to: string, exact: boolean) => exact ? pathname === to : pathname.startsWith(to);
  return <div className="internal-theme min-h-screen bg-background text-foreground">
    <a href="#main-content" className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus:translate-y-0">Skip to content</a>
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col bg-navigation px-5 py-7 text-navigation-foreground lg:flex">
      <Brand />
      <p className="mt-10 px-3 text-xs font-semibold text-navigation-muted">Your wellbeing space</p>
      <nav className="mt-4 space-y-2" aria-label="Main navigation">{navigation.map(({ to, label, icon: Icon, exact }) => <Link key={to} to={to} activeOptions={{ exact }} activeProps={{ "aria-current": "page" }} className={cn("flex min-h-12 items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-navigation-active", active(to, exact) ? "bg-navigation-active text-navigation-accent" : "text-navigation-muted")}><Icon className="size-5" />{label}</Link>)}</nav>
      <div className="mt-auto space-y-5">
        {!account.loading && !account.user && <Link to="/auth" className="flex min-h-11 items-center gap-3 px-3 text-sm text-navigation-accent"><UserRound className="size-4" />Sign in</Link>}
        <div className="border-l-2 border-navigation-accent pl-4"><p className="text-base leading-7">“Nothing needs to be solved all at once.”</p><p className="mt-2 text-xs text-navigation-muted">A thought for today</p></div>
        <Link to="/support" className="flex min-h-11 items-center gap-3 rounded-lg border border-navigation-muted/25 px-3 text-sm text-navigation-muted hover:bg-navigation-active"><LifeBuoy className="size-4" />Help & support<ArrowUpRight className="ml-auto size-4" /></Link>
        <Link to="/profile" className="flex items-center gap-3 border-t border-navigation-muted/25 pt-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navigation-active font-semibold text-navigation-accent">{name.charAt(0).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-sm font-semibold">{name}</p><p className="mt-1 text-xs text-navigation-muted">Profile and settings</p></div></Link>
      </div>
    </aside>
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-navigation px-4 text-navigation-foreground lg:hidden"><Brand /><Link to="/support" aria-label="Help and support" className="flex size-10 items-center justify-center rounded-lg text-navigation-muted"><LifeBuoy className="size-5" /></Link></header>
    <main id="main-content" className="min-w-0 px-4 pb-28 pt-7 sm:px-7 lg:ml-[252px] lg:px-10 lg:pb-12 lg:pt-10"><div className="mx-auto max-w-7xl">{children}</div></main>
    <nav aria-label="Main navigation" className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card px-1.5 pt-2 lg:hidden"><div className="mx-auto grid max-w-lg grid-cols-5">{navigation.map(({ to, label, mobileLabel, icon: Icon, exact }) => <Link key={to} to={to} aria-label={label} activeOptions={{ exact }} activeProps={{ "aria-current": "page" }} className={cn("flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-[10px] font-semibold", active(to, exact) ? "bg-primary-soft text-primary" : "text-muted-foreground")}><Icon className="size-5" /><span>{mobileLabel}</span></Link>)}</div></nav>
  </div>;
}
