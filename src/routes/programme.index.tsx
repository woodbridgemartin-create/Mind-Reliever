import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3, LockKeyhole, RotateCcw, Sparkles } from "lucide-react";
import { Badge, Card, PageHeader, ProgressBar } from "@/components/ui";
import { lessons } from "@/data/programme";
import { isDayUnlocked, nextLesson, recommendedAreas } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/programme/")({
  head: () => ({
    meta: [
      { title: "Your 15-day programme · Mind Reliever" },
      { name: "description", content: "A progressive 15-day guided programme for understanding everyday anxiety and building practical wellbeing skills." },
      { property: "og:title", content: "Your 15-day programme · Mind Reliever" },
      { property: "og:description", content: "Fifteen original guided lessons with practical exercises and private reflections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgrammePage,
});

function ProgrammePage() {
  const { state } = useWellbeing();
  const completed = state.completedDays.length;
  const next = nextLesson(state.completedDays);
  const latest = state.assessments[0];
  const recommendedDays = latest ? recommendedAreas(latest.areas).map((item) => item.lesson) : [];

  return (
    <div>
      <PageHeader eyebrow="Your guided path" title="Fifteen days. One gentler step at a time." description="Short lessons combine clear ideas, a practical exercise, and space to reflect. Complete each day to unlock the next." action={<Badge className="py-2"><Sparkles className="size-3.5" />Personalised by your reflections</Badge>} />

      <Card className="mb-7 grid gap-6 bg-secondary/55 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-4"><p className="text-xs font-bold text-secondary-foreground">Your programme</p><p className="text-xs font-semibold text-muted-foreground">{Math.round((completed / 15) * 100)}% complete</p></div>
          <ProgressBar value={(completed / 15) * 100} label="Programme progress" className="mt-3" />
          <p className="mt-3 text-xs leading-5 text-muted-foreground">{completed === 0 ? "Day one is ready when you are." : completed === 15 ? "All fifteen days are complete. Every lesson remains open to revisit." : `${completed} day${completed === 1 ? "" : "s"} complete · Day ${next.day} is ready next.`}</p>
        </div>
        <Link to="/programme/$day" params={{ day: String(next.day) }} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground">{completed === 15 ? "Review your plan" : `Continue day ${next.day}`}<ArrowRight className="size-4" /></Link>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => {
          const isComplete = state.completedDays.includes(lesson.day);
          const unlocked = isDayUnlocked(lesson.day, state.completedDays);
          const isNext = unlocked && !isComplete && lesson.day === next.day;
          const content = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className={cn("flex size-10 items-center justify-center rounded-full font-display text-lg", isComplete ? "bg-primary text-primary-foreground" : unlocked ? "bg-primary-soft text-primary" : "bg-muted text-muted-foreground")}>
                  {isComplete ? <Check className="size-4" /> : unlocked ? lesson.day : <LockKeyhole className="size-4" />}
                </span>
                <div className="flex items-center gap-2">
                  {recommendedDays.includes(lesson.day) && <Badge className="bg-sand px-2 text-[9px] text-sand-foreground">Suggested</Badge>}
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground"><Clock3 className="size-3" />{lesson.duration} min</span>
                </div>
              </div>
              <div className="mt-5 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">Day {lesson.day}{isNext ? " · Up next" : ""}</p>
                <h2 className="mt-2 font-display text-2xl leading-7">{lesson.title}</h2>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{lesson.subtitle}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-[11px] font-bold">
                <span className={isComplete ? "text-primary" : "text-muted-foreground"}>{isComplete ? "Completed · review" : unlocked ? "Open lesson" : `Complete day ${lesson.day - 1} to unlock`}</span>
                {unlocked && (isComplete ? <RotateCcw className="size-4 text-primary" /> : <ArrowRight className="size-4 text-primary" />)}
              </div>
            </>
          );
          return unlocked ? (
            <Link key={lesson.day} to="/programme/$day" params={{ day: String(lesson.day) }} className={cn("surface-card flex min-h-[18rem] flex-col rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-primary/25 hover:shadow-lifted", isNext && "border-primary/35")}>{content}</Link>
          ) : (
            <div key={lesson.day} aria-label={`Day ${lesson.day}: ${lesson.title}, locked`} className="flex min-h-[18rem] flex-col rounded-2xl border border-border/70 bg-card/45 p-5 opacity-65">{content}</div>
          );
        })}
      </div>
    </div>
  );
}
