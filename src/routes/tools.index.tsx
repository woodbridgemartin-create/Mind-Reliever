import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, AudioLines, BookOpenCheck, Clock3, Flower2, Search, Wind } from "lucide-react";
import { Badge, Card, PageHeader } from "@/components/ui";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/tools/")({
  head: () => ({
    meta: [
      { title: "Wellbeing tools · Mind Reliever" },
      { name: "description", content: "Guided breathing, relaxation, grounding, and a searchable library of practical wellbeing exercises." },
      { property: "og:title", content: "Wellbeing tools · Mind Reliever" },
      { property: "og:description", content: "Practical support for a difficult moment or a small daily pause." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ToolsPage,
});

const toolSections = [
  { to: "/tools/breathing" as const, icon: Wind, title: "Breathing studio", description: "Follow gentle visual timing for five guided breathing patterns.", meta: "1–5 minute sessions", tone: "bg-secondary/65" },
  { to: "/tools/relaxation" as const, icon: Flower2, title: "Relaxation studio", description: "Unwind with guided relaxation, mindfulness, and grounding.", meta: "2–12 minute practices", tone: "bg-sand/60" },
  { to: "/tools/exercises" as const, icon: BookOpenCheck, title: "Exercise library", description: "Find the right practice by need, category, or available time.", meta: "18 practical exercises", tone: "bg-primary-soft/50" },
];

export default function ToolsPage() {
  const { state } = useWellbeing();
  const completed = state.activities.filter((item) => ["exercise", "breathing", "relaxation"].includes(item.kind)).length;
  return (
    <div>
      <PageHeader eyebrow="Your toolkit" title="Find a little space." description="Choose what fits this moment. Every tool can be used on its own, without following the programme." action={<Badge className="py-2"><Clock3 className="size-3.5" />{completed} practices completed</Badge>} />
      <div className="grid gap-5 lg:grid-cols-3">
        {toolSections.map(({ to, icon: Icon, title, description, meta, tone }) => (
          <Link key={to} to={to} className={`group surface-card flex min-h-[20rem] flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-lifted ${tone}`}>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-card text-primary shadow-soft"><Icon className="size-6" strokeWidth={1.6} /></div>
            <div className="mt-auto pt-16"><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">{meta}</p><h2 className="mt-2 font-display text-3xl">{title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p><span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-primary">Open studio<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span></div>
          </Link>
        ))}
      </div>
      <Card className="mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4"><div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><AudioLines className="size-5" /></div><div><h2 className="font-display text-2xl">Relaxation audio</h2><p className="mt-1 max-w-xl text-xs leading-5 text-muted-foreground">Sample cards are clearly marked while legitimate audio is being prepared. The app will never pretend a sound is playing.</p></div></div>
        <Link to="/tools/relaxation" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-xs font-bold">View samples<ArrowRight className="size-4" /></Link>
      </Card>
      <Link to="/tools/exercises" className="mt-6 flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold text-primary hover:bg-secondary/50"><Search className="size-4" />Search all wellbeing exercises</Link>
    </div>
  );
}
