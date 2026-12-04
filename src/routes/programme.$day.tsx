import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3, Lightbulb, LockKeyhole, PenLine } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card } from "@/components/ui";
import { getLesson } from "@/data/programme";
import { isDayUnlocked, recommendedAreas } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/programme/$day")({
  loader: ({ params }) => {
    const day = Number(params.day);
    if (!Number.isInteger(day) || !getLesson(day)) throw notFound();
    return { day };
  },
  head: ({ loaderData }) => {
    const lesson = loaderData ? getLesson(loaderData.day) : undefined;
    const title = lesson ? `Day ${lesson.day}: ${lesson.title} · Mind Reliever` : "Guided lesson · Mind Reliever";
    const description = lesson?.subtitle ?? "A guided Mind Reliever wellbeing lesson.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  component: LessonPage,
});

function LessonPage() {
  const { day } = Route.useLoaderData();
  const lesson = getLesson(day)!;
  const { state, hydrated, completeDay, saveReflection } = useWellbeing();
  const navigate = useNavigate();
  const [reflection, setReflection] = useState(state.reflections[day] ?? "");
  const unlocked = isDayUnlocked(day, state.completedDays);
  const isComplete = state.completedDays.includes(day);
  const recommended = state.assessments[0] ? recommendedAreas(state.assessments[0].areas).some((item) => item.lesson === day) : false;

  useEffect(() => {
    if (hydrated) setReflection(state.reflections[day] ?? "");
  }, [hydrated, day]); // Restore the saved reflection once the local profile is available.

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-xl py-12 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-secondary text-primary"><LockKeyhole className="size-6" /></div>
        <h1 className="mt-6 font-display text-4xl">This lesson will meet you later</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Complete day {day - 1} first. The programme builds gradually, with time to practise each idea.</p>
        <Button asChild className="mt-7"><Link to="/programme/$day" params={{ day: String(day - 1) }}><ArrowLeft />Return to day {day - 1}</Link></Button>
      </div>
    );
  }

  function handleComplete() {
    completeDay(day, reflection.trim());
    toast.success(isComplete ? "Your reflection has been updated." : `Day ${day} complete. Day ${Math.min(day + 1, 15)} is now ready.`);
    void navigate({ to: day === 15 ? "/programme/complete" : "/programme" });
  }

  return (
    <article className="mx-auto max-w-3xl animate-enter">
      <Link to="/programme" className="mb-7 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" />Your programme</Link>
      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Day {day} of 15</Badge>
          <Badge className="bg-card"><Clock3 className="size-3.5" />{lesson.duration} minutes</Badge>
          {recommended && <Badge className="bg-sand text-sand-foreground">Suggested for you</Badge>}
          {isComplete && <Badge className="bg-primary-soft text-primary"><Check className="size-3.5" />Completed</Badge>}
        </div>
        <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-[-0.025em] sm:text-5xl">{lesson.title}</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">{lesson.introduction}</p>
      </header>

      <div className="space-y-8 py-8">
        {lesson.education.map((section, index) => (
          <section key={section.heading} className="grid gap-3 sm:grid-cols-[2rem_1fr] sm:gap-4">
            <span className="hidden font-display text-lg text-primary/55 sm:block">0{index + 1}</span>
            <div><h2 className="font-display text-2xl">{section.heading}</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">{section.body}</p></div>
          </section>
        ))}
      </div>

      <Card className="bg-secondary/55 p-6 sm:p-7">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary"><Lightbulb className="size-5" /></div>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Put it into practice</p>
        <h2 className="mt-2 font-display text-3xl">{lesson.exercise.title}</h2>
        <ol className="mt-5 space-y-4">
          {lesson.exercise.instructions.map((instruction, index) => <li key={instruction} className="flex gap-3 text-sm leading-6 text-secondary-foreground"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-[10px] font-bold text-primary">{index + 1}</span>{instruction}</li>)}
        </ol>
      </Card>

      <section className="mt-8">
        <div className="flex items-center gap-3"><PenLine className="size-5 text-primary" /><h2 className="font-display text-2xl">Your private reflection</h2></div>
        <label htmlFor="lesson-reflection" className="mt-4 block text-sm font-semibold leading-6">{lesson.reflection}</label>
        <textarea id="lesson-reflection" value={reflection} onChange={(event) => setReflection(event.target.value)} className="input-calm mt-3 min-h-36 resize-y bg-card text-sm leading-6" onBlur={() => saveReflection(day, reflection.trim())} placeholder="Write as much or as little as feels useful…" maxLength={5000} />
        <div className="mt-2 flex items-center justify-between gap-3"><p className="text-[10px] text-muted-foreground">Saved only on this device</p><Button variant="ghost" size="sm" onClick={() => { saveReflection(day, reflection.trim()); toast.success("Reflection saved."); }}>Save reflection</Button></div>
      </section>

      <Card className="mt-8 flex items-start gap-3 bg-sand/55 p-5"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sand-foreground" /><p className="text-sm leading-6 text-sand-foreground"><span className="font-bold">Keep this with you:</span> {lesson.takeaway}</p></Card>

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" asChild><Link to="/programme">Back to all days</Link></Button>
        <Button size="lg" onClick={handleComplete}>{isComplete ? "Save and return" : day === 15 ? "Complete programme" : "Mark complete and continue"}<ArrowRight /></Button>
      </div>
    </article>
  );
}
