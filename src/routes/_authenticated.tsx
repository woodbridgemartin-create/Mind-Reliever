import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,

  beforeLoad: async ({ location }) => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      try {
        window.sessionStorage.setItem(
          "mind-reliever.return-to",
          location.href,
        );
      } catch {
        // Continue to the sign-in page if session storage is unavailable.
      }

      throw redirect({
        to: "/auth",
        replace: true,
      });
    }
  },

  component: Outlet,
});
