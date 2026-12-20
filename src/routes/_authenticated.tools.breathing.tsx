
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { BreathingStudio } from "@/components/breathing-studio";
import { PageHeader } from "@/components/ui";

export const Route = createFileRoute("/_authenticated/tools/breathing")({
  head: () => ({
    meta: [
      { title: "Breathing studio · Mind Reliever" },
      {
        name: "description",
        content:
          "Five guided breathing patterns with accurate visual timing, pause, resume, and flexible session lengths.",
      },
      { property: "og:title", content: "Breathing studio · Mind Reliever" },
      {
        property: "og:description",
        content: "A gentle visual breathing space with five guided patterns.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BreathingPage,
});

function BreathingPage() {
  return (
    <div className="min-h-screen">
      <Link
        to="/tools"
        className="mb-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#D8E2D4] bg-[#E8EFE5] px-4 text-sm font-semibold text-[#34543A] transition-colors hover:bg-[#DCE8D8]"
      >
        <ArrowLeft className="size-4" />
        All tools
      </Link>

      <PageHeader
        eyebrow="Breathing studio"
        title="Let your breath set the pace."
        description="Follow the circle without forcing a deep breath. Pause, finish, or return to normal breathing at any time."
      />

      <div className="mt-7 rounded-3xl border border-[#DDE5D8] bg-[#FAF9F4] p-4 shadow-[0_12px_35px_rgba(41,75,50,0.07)] sm:p-6 lg:p-8">
        <BreathingStudio />
      </div>
    </div>
  );
}

