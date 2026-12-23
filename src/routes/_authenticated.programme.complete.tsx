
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
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button, Modal } from "@/components/ui";
import { getProgrammeDuration, getProgrammeLessons } from "@/data/programmes";
import { nextLesson } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/_authenticated/programme/complete")({
  head: () => ({
    meta: [
      { title: "Programme completion · Mind Reliever" },
      {
        name: "description",
        content:
          "Celebrate your progress and choose what comes next in your wellbeing journey.",
      },
      { property: "og:title", content: "Programme completion · Mind Reliever" },
      {
        property: "og:description",
        content: "Your wellbeing progress, with gentle choices for what comes next.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgrammeCompletePage,
});

const programmeNames = {
  "30-day": "30-day programme",
  "90-day": "90-day programme",
  "365-day": "365-day programme",
} as const;

function ProgrammeCompletePage() {
  const { state, restartProgramme } = useWellbeing();
  const navigate = useNavigate();
  const [restartOpen, setRestartOpen] = useState(false);

  const programmeId = state.activeProgrammeId ?? "30-day";
  const programmeDuration = getProgrammeDuration(programmeId);
  const programmeName = programmeNames[programmeId];
  const lessons = getProgrammeLessons(programmeId);

  const programmeProgress = state.programmeProgress?.[programmeId];

  const completedDays =
    programmeProgress?.completedDays ??
    (programmeId === "30-day" ? state.completedDays : []);

  const completedCount = completedDays.length;
  const complete = completedCount >= programmeDuration;

  if (!complete) {
    const next = nextLesson(
      completedDays,
      programmeDuration,
      lessons,
    );

    return (
      <div className="mx-auto max-w-xl py-12 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#E5EDE1] text-[#365B3D]">
          <BookOpen className="size-7" />
        </div>

        <h1 className="mt-6 font-display text-3xl font-semibold text-[#294B32] sm:text-4xl">
          Your programme is still in progress
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#586B5B]">
          You have completed {completedCount} of {programmeDuration} days
          in your {programmeName}. Continue from your next available lesson.
        </p>

        <Button
          asChild
          className="mt-7 !bg-[#294B32] !text-white hover:!bg-[#365D3F]"
        >
          <Link to="/programme/$day" params={{ day: String(next.day) }}>
            Continue day {next.day}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 pb-10 text-[#293D2E]">
      <section
        style={{
          backgroundColor: "#294B32",
          color: "#FFFFFF",
        }}
        className="relative isolate overflow-hidden rounded-3xl border border-[#31583B] px-6 py-10 text-center shadow-lg shadow-[#294B32]/10 sm:px-12 sm:py-14"
      >
        <div
          className="pointer-events-none absolute -right-20 -top-24 -z-10 size-80 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(216, 230, 207, 0.10)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-20 -z-10 size-72 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(197, 141, 112, 0.15)" }}
        />

        <div
          className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-white/20"
          style={{ backgroundColor: "rgba(255,255,255,0.10)", color: "#E5EDE1" }}
        >
          <Check className="size-8" strokeWidth={2.5} />
        </div>

        <div
          className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em]"
          style={{ backgroundColor: "rgba(255,255,255,0.10)", color: "#F1F5ED" }}
        >
          <Sparkles className="size-4" style={{ color: "#D8E6CF" }} />
          {programmeDuration} days complete
        </div>

        <h1
          className="mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
          style={{ color: "#FFFFFF" }}
        >
          You made space for your wellbeing.
        </h1>

        <p
          className="mx-auto mt-5 max-w-xl text-sm leading-7 sm:text-base"
          style={{ color: "#E5EDE1" }}
        >
          Not because every day was easy, but because you kept returning.
          Your lessons, reflections, and history remain available as you
          choose what comes next.
        </p>

        <div
          className="mx-auto mt-9 flex max-w-xs items-center justify-center gap-4 rounded-2xl border border-white/20 px-6 py-5"
          style={{ backgroundColor: "#203D29" }}
        >
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "#D8E6CF", color: "#294B32" }}
          >
            <CalendarCheck2 className="size-6" />
          </div>
          <div className="text-left">
            <p className="text-2xl font-bold tracking-tight" style={{ color: "#FFFFFF" }}>
              {programmeDuration} / {programmeDuration}
            </p>
            <p
              className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em]"
              style={{ color: "#D8E6CF" }}
            >
              Lessons completed
            </p>
          </div>
        </div>
      </section>

      <section className="px-1 pt-2">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#688064]">
          What comes next
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#294B32] sm:text-4xl">
          Continue in the way that fits.
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#586B5B] sm:text-base">
          There is no automatic restart and no new sequence to complete.
          Choose an ongoing routine, or voluntarily begin a fresh attempt
          of this programme.
        </p>
      </section>

      <div className="grid items-stretch gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border border-[#D5E0D0] bg-[#EDF2E9] p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#D8E6CF] text-[#365B3D]">
              <Flower2 className="size-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#688064]">
                Keep going gently
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#294B32] sm:text-3xl">
                Your ongoing wellbeing routine
              </h3>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-[#586B5B]">
            Return to a few trusted practices. Your daily check-in, saved
            reflections, and full toolkit remain here.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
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
            className="mt-7 !border-[#C9D8C3] !bg-[#DCE8D7] !text-[#294B32] hover:!bg-[#D1E0CB]"
          >
            <Link to="/progress">
              Review your saved progress
              <ArrowRight />
            </Link>
          </Button>
        </section>

        <section className="flex flex-col rounded-2xl border border-[#E5D1C3] bg-[#F5EAE2] p-6 shadow-sm sm:p-8">
          <div className="flex size-12 items-center justify-center rounded-xl bg-[#EBD8CA] text-[#81583F]">
            <RotateCcw className="size-6" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.13em] text-[#946E58]">
            A fresh beginning
          </p>

          <h3 className="mt-2 font-display text-2xl font-semibold text-[#654B3D] sm:text-3xl">
            Begin the programme again
          </h3>

          <p className="mt-3 flex-1 text-sm leading-7 text-[#725747]">
            Start voluntarily from Day 1 of your {programmeName}. This
            attempt stays in your history, and no activity or statistics
            are deleted.
          </p>

          <Button
            variant="outline"
            className="mt-7 !border-[#D3B6A4] !bg-[#FFF9F5] !text-[#79523F] hover:!bg-white"
            onClick={() => setRestartOpen(true)}
          >
            Restart the programme
            <RotateCcw />
          </Button>
        </section>
      </div>

      <Modal
        open={restartOpen}
        onOpenChange={setRestartOpen}
        title="Start a fresh programme attempt?"
        description="Your completed attempt, previous reflections, check-ins, assessments, and activity history will all be preserved."
      >
        <div className="rounded-xl border border-[#D5E0D0] bg-[#EDF2E9] p-4 text-xs leading-6 text-[#465A48]">
          The {programmeName} will return to Day 1. Previous lessons remain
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
            className="!bg-[#294B32] !text-white hover:!bg-[#365D3F]"
            onClick={() => {
              restartProgramme(programmeId);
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
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Link
      to={to}
      className="group rounded-xl border border-[#D2DFCC] bg-[#F7F8F3] p-4 transition-all hover:-translate-y-0.5 hover:border-[#A8BE9F] hover:bg-white"
    >
      <div className="flex size-9 items-center justify-center rounded-lg bg-[#E5EDE1] text-[#365B3D] [&_svg]:size-5">
        {icon}
      </div>
      <h4 className="mt-4 text-sm font-bold text-[#294B32]">{title}</h4>
      <p className="mt-1 text-xs leading-5 text-[#586B5B]">{text}</p>
      <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#527B50]">
        Explore
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
