import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarCheck2, Check, Flower2, RotateCcw, Sparkles, Wind } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card, Modal, PageHeader } from "@/components/ui";
import { nextLesson } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/programme/complete")({
  head: () => ({
    meta: [
      { title: "Programme completion · Mind Reliever" },
      { name: "description", content: "Acknowledge your 15-day progress and choose an ongoing routine or a history-preserving new programme attempt." },
      { property: "og:title", content: "Programme completion · Mind Reliever" },
      { property: "og:description", content: "Your 15-day progress is complete, with gentle choices for what comes next." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgrammeCompletePage,
});

function ProgrammeCompletePage() {
  const { state, restartProgramme } = useWellbeing();
  const navigate = useNavigate();
  const [restartOpen, setRestartOpen] = useState(false);
  const complete = state.completedDays.length === 15;

  if (!complete) {
    const next = nextLesson(state.completedDays);
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <BookOpen className="mx-auto size-8 text-primary" />
        <h1 className="mt-5 font-display text-4xl">Your programme is still in progress</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">You have completed {state.completedDays.length} of 15 days. Continue from your next available lesson.</p>
        <Button asChild className="mt-6"><Link to="/programme/$day" params={{ day: String(next.day) }}>Continue day {next.day}<ArrowRight /></Link></Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl animate-enter">
      <Card className="relative overflow-hidden bg-primary p-7 text-center text-primary-foreground shadow-lifted sm:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary-foreground text-primary"><Check className="size-7" /></div>
        <Badge className="mt-6 bg-primary-foreground/12 text-primary-foreground"><Sparkles className="size-3.5" />15 days complete</Badge>
        <h1 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">You made space for your wellbeing.</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-primary-foreground/75">Not because every day was easy, but because you kept returning. Your lessons, reflections, and history remain available as you choose what comes next.</p>
      </Card>

      <div className="mt-9"><PageHeader eyebrow="What comes next" title="Continue in the way that fits." description="There is no automatic restart and no new sequence to complete. Choose an ongoing routine, or voluntarily begin a fresh 15-day attempt." /></div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <div className="flex items-center gap-3"><Flower2 className="size-5 text-primary" /><h2 className="font-display text-3xl">Your ongoing wellbeing routine</h2></div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Return to a few trusted practices. Your daily check-in, saved reflections, and full toolkit remain here.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <RoutineLink to="/tools/breathing" icon={<Wind />} title="Breathe" text="A 1–5 minute pause" />
            <RoutineLink to="/tools/exercises" icon={<Sparkles />} title="Practise" text="Suggested exercises" />
            <RoutineLink to="/" icon={<CalendarCheck2 />} title="Check in" text="Notice today" />
          </div>
          <Button asChild variant="secondary" className="mt-6"><Link to="/progress">Review your saved progress<ArrowRight /></Link></Button>
        </Card>

        <Card className="flex flex-col bg-secondary/50 p-6">
          <RotateCcw className="size-6 text-primary" />
          <h2 className="mt-5 font-display text-3xl">Begin the 15 days again</h2>
          <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">Start voluntarily from Day 1. This attempt stays in your history, and no activity or statistics are deleted.</p>
          <Button variant="outline" className="mt-6" onClick={() => setRestartOpen(true)}>Restart the programme</Button>
        </Card>
      </div>

      <Modal open={restartOpen} onOpenChange={setRestartOpen} title="Start a fresh 15-day attempt?" description="Your completed attempt, previous reflections, check-ins, assessments, and activity history will all be preserved.">
        <div className="rounded-xl bg-secondary/55 p-4 text-xs leading-5">The programme will return to Day 1. Previous lessons remain represented in your history and total statistics.</div>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Button variant="outline" onClick={() => setRestartOpen(false)}>Not now</Button><Button onClick={() => { restartProgramme(); setRestartOpen(false); toast.success("Your new attempt is ready. Previous history is preserved."); void navigate({ to: "/programme/$day", params: { day: "1" } }); }}><RotateCcw />Start Day 1</Button></div>
      </Modal>
    </div>
  );
}

function RoutineLink({ to, icon, title, text }: { to: "/tools/breathing" | "/tools/exercises" | "/"; icon: React.ReactNode; title: string; text: string }) {
  return <Link to={to} className="rounded-xl bg-secondary/55 p-4 transition-colors hover:bg-primary-soft [&_svg]:size-5 [&_svg]:text-primary">{icon}<h3 className="mt-4 text-sm font-bold">{title}</h3><p className="mt-1 text-[10px] leading-4 text-muted-foreground">{text}</p></Link>;
}
