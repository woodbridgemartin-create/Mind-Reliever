
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Check,
  Flower2,
  RotateCcw,
  Sparkles,
  Wind,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card, Modal, PageHeader } from "@/components/ui";
import { nextLesson } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/programme/complete")({
  head: () => ({
    meta: [
      { title: "Programme completion · Mind Reliever" },
      {
        name: "description",
        content:
          "Acknowledge your 15-day progress and choose an ongoing routine or a history-preserving new programme attempt.",
      },
      { property: "og:title", content: "Programme completion · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Your 15-day progress is complete, with gentle choices for what comes next.",
      },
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
      <div className="mx-auto max-w-xl py-12 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#E5EDE1] text-[#527B50]">
          <BookOpen className="size-7" />
        </div>

        <h1 className="mt-6 font-display text-3xl font-semibold text-[#294B32] sm:text-4xl">
          Your programme is still in progress
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#69766A]">
          You have completed {state.completedDays.length} of 15 days. Continue
          from your next available lesson.
        </p>

        <Button
          asChild
          className="mt-7 bg-[#294B32] text-white hover:bg-[#365D3F]"
        >
          <Link
            to="/programme/$day"
            params={{ day: String(next.day) }}
          >
            Continue day {next.day}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl animate-enter text-[#344238]">
      {/* COMPLETION CELEBRATION */}
      <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-[#294B32] via-[#31583B] to-[#3D6548] p-7 text-center text-white shadow-xl shadow-[#294B32]/10 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-[#D8E6CF]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 size-72 rounded-full bg-[#C58D70]/10 blur-3xl" />

        <div className="relative">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-[#E5EDE1]">
            <Check className="size-8" />
          </div>

          <Badge className="mt-6 border border-white/20 bg-white/10 text-white">
            <Sparkles className="size-3.5" />
            15 days complete
          </Badge>

          <h1 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            You made space for your wellbeing.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Not because every day was easy, but because you kept returning.
            Your lessons, reflections, and history remain available as you
            choose what comes next.
          </p>

          <div className="mx-auto mt-8 flex max-w-sm items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#D8E6CF] text-[#294B32]">
              <CalendarCheck2 className="size-5" />
            </div>
            <div className="text-left">
              <p className="text-lg font-semibold text-white">15 / 15</p>
              <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/65">
                Lessons completed
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* NEXT STEPS */}
      <div className="mt-10">
        <PageHeader
          eyebrow="What comes next"
          title="Continue in the way that fits."
          description="There is no automatic restart and no new sequence to complete. Choose an ongoing routine, or voluntarily begin a fresh 15-day attempt."
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        {/* ONGOING ROUTINE */}
        <Card className="border border-[#DCE4D7] bg-white/85 p-6 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#E5EDE1] text-[#527B50]">
              <Flower2 className="size-5" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#294B32] sm:text-3xl">
              Your ongoing wellbeing routine
            </h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-[#69766A]">
            Return to a few trusted practices. Your daily check-in, saved
            reflections, and full toolkit remain here.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <RoutineLink
              to="/tools/breathing"
              icon={<Wind />}
              title="Breathe"
              text="A 1–5 minute pause"
            />
            <RoutineLink
              to="/tools/exercises"
              icon={<Sparkles />}
              title="Practise"
              text="Suggested exercises"
            />
            <RoutineLink
              to="/"
              icon={<CalendarCheck2 />}
              title="Check in"
              text="Notice today"
            />
          </div>

          <Button
            asChild
            variant="secondary"
            className="mt-7 border border-[#DCE4D7] bg-[#E5EDE1] text-[#294B32] hover:bg-[#D8E6CF]"
          >
            <Link to="/progress">
              Review your saved progress
              <ArrowRight />
            </Link>
          </Button>
        </Card>

        {/* RESTART */}
        <Card className="flex flex-col border border-[#E8D5C8] bg-[#F7EDE7] p-6 shadow-sm sm:p-7">
          <div className="flex size-11 items-center justify-center rounded-xl bg-white text-[#A66F52]">
            <RotateCcw className="size-5" />
          </div>

          <h2 className="mt-5 font-display text-2xl font-semibold text-[#654B3D] sm:text-3xl">
            Begin the 15 days again
          </h2>

          <p className="mt-3 flex-1 text-sm leading-7 text-[#795F50]">
            Start voluntarily from Day 1. This attempt stays in your history,
            and no activity or statistics are deleted.
          </p>

          <Button
            variant="outline"
            className="mt-7 border-[#D7B8A6] bg-white/70 text-[#79523F] hover:bg-white hover:text-[#654B3D]"
            onClick={() => setRestartOpen(true)}
          >
            Restart the programme
            <RotateCcw />
          </Button>
        </Card>
      </div>

      {/* RESTART CONFIRMATION */}
      <Modal
        open={restartOpen}
        onOpenChange={setRestartOpen}
        title="Start a fresh 15-day attempt?"
        description="Your completed attempt, previous reflections, check-ins, assessments, and activity history will all be preserved."
      >
        <div className="rounded-xl border border-[#DCE4D7] bg-[#E8EFE5] p-4 text-xs leading-6 text-[#465A48]">
          The programme will return to Day 1. Previous lessons remain
          represented in your history and total statistics.
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => setRestartOpen(false)}
          >
            Not now
          </Button>

          <Button
            className="bg-[#294B32] text-white hover:bg-[#365D3F]"
            onClick={() => {
              restartProgramme();
              setRestartOpen(false);
              toast.success(
                "Your new attempt is ready. Previous history is preserved.",
              );
              void navigate({
                to: "/programme/$day",
                params: { day: "1" },
              });
            }}
          >
            <RotateCcw />
            Start Day 1
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function RoutineLink({
  to,
  icon,
  title,
  text,
}: {
  to: "/tools/breathing" | "/tools/exercises" | "/";
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Link
      to={to}
      className="rounded-xl border border-[#DCE4D7] bg-[#F5F7F1] p-4 transition-all hover:-translate-y-0.5 hover:border-[#A8BE9F] hover:bg-[#E8EFE5] [&_svg]:size-5 [&_svg]:text-[#527B50]"
    >
      {icon}
      <h3 className="mt-4 text-sm font-bold text-[#294B32]">{title}</h3>
      <p className="mt-1 text-[10px] leading-4 text-[#788378]">{text}</p>
    </Link>
  );
}
