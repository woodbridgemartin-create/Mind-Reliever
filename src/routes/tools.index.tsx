
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  AudioLines,
  BookOpenCheck,
  Clock3,
  Flower2,
  Search,
  Wind,
} from "lucide-react";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/tools/")({
  head: () => ({
    meta: [
      { title: "Wellbeing tools · Mind Reliever" },
      {
        name: "description",
        content:
          "Guided breathing, relaxation, grounding, and a searchable library of practical wellbeing exercises.",
      },
      { property: "og:title", content: "Wellbeing tools · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Practical support for a difficult moment or a small daily pause.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ToolsPage,
});

const toolSections = [
  {
    to: "/tools/breathing" as const,
    icon: Wind,
    title: "Breathing studio",
    description:
      "Follow gentle visual timing for five guided breathing patterns.",
    meta: "1–5 minute sessions",
    number: "01",
  },
  {
    to: "/tools/relaxation" as const,
    icon: Flower2,
    title: "Relaxation studio",
    description:
      "Unwind with guided relaxation, mindfulness, and grounding.",
    meta: "2–12 minute practices",
    number: "02",
  },
  {
    to: "/tools/exercises" as const,
    icon: BookOpenCheck,
    title: "Exercise library",
    description:
      "Find the right practice by need, category, or available time.",
    meta: "18 practical exercises",
    number: "03",
  },
];

export default function ToolsPage() {
  const { state } = useWellbeing();

  const completed = state.activities.filter((item) =>
    ["exercise", "breathing", "relaxation"].includes(item.kind),
  ).length;

  return (
    <div className="space-y-8 text-white">
      {/* PAGE INTRODUCTION */}
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400">
            Your toolkit
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Find a little space.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
            Choose what fits this moment. Every tool can be used on its own,
            without following the programme.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2.5 text-xs font-semibold text-teal-300">
          <Clock3 className="size-4" />
          {completed} practices completed
        </div>
      </section>

      {/* TOOL CARDS */}
      <section className="grid gap-5 lg:grid-cols-3">
        {toolSections.map(
          ({ to, icon: Icon, title, description, meta, number }) => (
            <Link
              key={to}
              to={to}
              className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-white/70 bg-gradient-to-br from-white via-[#fbfdff] to-[#edf5f7] p-6 shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-black/20"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-800">
                  <Icon className="size-6" strokeWidth={1.7} />
                </div>

                <span className="text-xs font-bold tracking-widest text-slate-400">
                  {number}
                </span>
              </div>

              <div className="mt-auto pt-12">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-800">
                  {meta}
                </p>

                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#12243b] sm:text-3xl">
                  {title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-teal-800">
                    Open studio
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>

                  <span className="text-[10px] font-medium text-slate-400">
                    Explore
                  </span>
                </div>
              </div>
            </Link>
          ),
        )}
      </section>

      {/* RELAXATION AUDIO */}
      <section className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-gradient-to-r from-[#172c42] to-[#13263c] p-6 shadow-lg shadow-black/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-teal-300/20 bg-teal-300/10 text-teal-300">
            <AudioLines className="size-5" />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-300">
              Coming soon
            </p>

            <h2 className="mt-1 font-display text-xl font-semibold text-white">
              Relaxation audio
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-slate-300">
              Sample cards are clearly marked while legitimate audio is being
              prepared. The app will never pretend a sound is playing.
            </p>
          </div>
        </div>

        <Link
          to="/tools/relaxation"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-teal-300/30 bg-teal-300/10 px-5 text-xs font-bold text-teal-300 transition-colors hover:bg-teal-300/20"
        >
          View samples
          <ArrowRight className="size-4" />
        </Link>
      </section>

      {/* EXERCISE SEARCH */}
      <Link
        to="/tools/exercises"
        className="group flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-semibold text-slate-200 transition-all hover:border-teal-300/30 hover:bg-teal-300/5 hover:text-teal-300"
      >
        <Search className="size-4 text-teal-400" />
        Search all wellbeing exercises
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

