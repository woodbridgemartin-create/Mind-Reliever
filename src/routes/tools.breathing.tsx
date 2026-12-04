import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { BreathingStudio } from "@/components/breathing-studio";
import { PageHeader } from "@/components/ui";

export const Route = createFileRoute("/tools/breathing")({
  head: () => ({
    meta: [
      { title: "Breathing studio · Mind Reliever" },
      { name: "description", content: "Five guided breathing patterns with accurate visual timing, pause, resume, and flexible session lengths." },
      { property: "og:title", content: "Breathing studio · Mind Reliever" },
      { property: "og:description", content: "A gentle visual breathing space with five guided patterns." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BreathingPage,
});

function BreathingPage() {
  return <div><Link to="/tools" className="mb-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground"><ArrowLeft className="size-4" />All tools</Link><PageHeader eyebrow="Breathing studio" title="Let your breath set the pace." description="Follow the circle without forcing a deep breath. Pause, finish, or return to normal breathing at any time." /><BreathingStudio /></div>;
}
