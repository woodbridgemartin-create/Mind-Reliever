
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/tools")({
  head: () => ({
    meta: [
      { title: "Wellbeing tools · Mind Reliever" },
      {
        name: "description",
        content:
          "Mind Reliever breathing, relaxation and everyday wellbeing practices.",
      },
      { property: "og:title", content: "Wellbeing tools · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Practical breathing and relaxation tools for everyday wellbeing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ToolsLayout,
});

function ToolsLayout() {
  return <Outlet />;
}

