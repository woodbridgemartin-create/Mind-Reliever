import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { AppShell } from "@/components/app-shell";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { WellbeingProvider } from "@/state/wellbeing";
import { AccountProvider } from "@/state/account";
import { MembershipProvider } from "@/state/membership";

const publicRoutes = [
  "/",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/contact",
  "/partners",
  "/resources",
  "/auth",
  "/reset-password",
];

function isPublicPathname(pathname: string) {
  return (
    publicRoutes.includes(pathname) ||
    pathname.startsWith("/resources/")
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl text-primary">404</p>
        <h1 className="mt-4 font-display text-3xl">
          This space could not be found
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The page may have moved. Your saved reflections and progress are
          still safely on this device.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">This page did not load</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Something went wrong. You can try again or return home; your local
          wellbeing data has not been shared.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-input bg-card px-5 text-sm font-semibold"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { title: "Mind Reliever · Space to feel steadier" },
      {
        name: "description",
        content:
          "A private, guided wellbeing space for understanding everyday anxiety and stress.",
      },
      { name: "author", content: "Mind Reliever" },
      { name: "theme-color", content: "#fbfcfb" },
      {
        property: "og:title",
        content: "Mind Reliever · Space to feel steadier",
      },
      {
        property: "og:description",
        content:
          "Gentle guidance, practical tools, and personalised 30, 90 and 365-day wellbeing programmes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icons/icon-192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isPublicRoute = isPublicPathname(pathname);
  const isAdminRoute = pathname.startsWith("/admin");

  const documentStyle =
    isPublicRoute || isAdminRoute
      ? undefined
      : {
          background: "#F5F3EA",
          color: "#263329",
        };

  return (
    <html lang="en" style={documentStyle}>
      <head>
        <HeadContent />
      </head>
      <body style={documentStyle}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((error) => {
        console.error(
          "Mind Reliever service worker registration failed:",
          error
        );
      });
    }
  }, []);

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isPublicRoute = isPublicPathname(pathname);
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <AccountProvider>
        <MembershipProvider>
          <WellbeingProvider>
            {isPublicRoute || isAdminRoute ? (
              <Outlet />
            ) : (
              <AppShell>
                <Outlet />
              </AppShell>
            )}
            <Toaster position="top-center" closeButton />
          </WellbeingProvider>
        </MembershipProvider>
      </AccountProvider>
    </QueryClientProvider>
  );
}

