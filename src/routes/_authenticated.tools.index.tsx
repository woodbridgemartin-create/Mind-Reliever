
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

export const Route = createFileRoute("/_authenticated/tools/")({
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
    accent: "bg-[#E5EDE1] text-[#527B50]",
  },
  {
    to: "/tools/relaxation" as const,
    icon: Flower2,
    title: "Relaxation studio",
    description:
      "Unwind with guided relaxation, mindfulness, and grounding.",
    meta: "2–12 minute practices",
    number: "02",
    accent: "bg-[#F7EDE7] text-[#A66F52]",
  },
  {
    to: "/tools/exercises" as const,
    icon: BookOpenCheck,
    title: "Exercise library",
    description:
      "Find the right practice by need, category, or available time.",
    meta: "18 practical exercises",
    number: "03",
    accent: "bg-[#E9EDE4] text-[#667B51]",
  },
];

export default function ToolsPage() {
  const { state } = useWellbeing();

  const completed = state.activities.filter((item) =>
    ["exercise", "breathing", "relaxation"].includes(item.kind),
  ).length;

  return (
    <div className="space-y-8 text-[#344238]">
      {/* PAGE INTRODUCTION */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#294B32] to-[#3D6548] px-6 py-8 shadow-lg shadow-[#294B32]/10 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#D8E6CF]/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D8E6CF]">
              Your toolkit
            </p>

            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Find a little space.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              Choose what fits this moment. Every tool can be used on its own,
              without following the programme.
            </p>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white">
            <Clock3 className="size-4 text-[#D8E6CF]" />
            {completed} practices completed
          </div>
        </div>
      </section>

      {/* TOOL CARDS */}
      <section>
        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
            Explore your options
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#294B32]">
            Choose what you need today
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {toolSections.map(
            ({ to, icon: Icon, title, description, meta, number, accent }) => (
              <Link
                key={to}
                to={to}
                className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-[#E1E7DD] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#A8BE9F] hover:shadow-lg hover:shadow-[#294B32]/10"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex size-12 items-center justify-center rounded-2xl ${accent}`}
                  >
                    <Icon className="size-6" strokeWidth={1.7} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-[#A0A99D]">
                    {number}
                  </span>
                </div>

                <div className="mt-auto pt-12">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#66805F]">
                    {meta}
                  </p>

                  <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#294B32] sm:text-3xl">
                    {title}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#69766A]">
                    {description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E6EAE2] pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#527B50]">
                      Open studio
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>

                    <span className="text-[10px] font-medium text-[#929B90]">
                      Explore
                    </span>
                  </div>
                </div>
              </Link>
            ),
          )}
        </div>
      </section>

      {/* RELAXATION AUDIO */}
      <section className="flex flex-col gap-5 rounded-2xl border border-[#E8D5C8] bg-[#F7EDE7] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#E8D5C8] bg-white text-[#A66F52]">
            <AudioLines className="size-5" />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A66F52]">
              Coming soon
            </p>

            <h2 className="mt-1 font-display text-xl font-semibold text-[#654B3D]">
              Relaxation audio
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-[#795F50]">
              Sample cards are clearly marked while legitimate audio is being
              prepared. The app will never pretend a sound is playing.
            </p>
          </div>
        </div>

        <Link
          to="/tools/relaxation"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D7B8A6] bg-white/70 px-5 text-xs font-bold text-[#875B45] transition-colors hover:bg-white"
        >
          View samples
          <ArrowRight className="size-4" />
        </Link>
      </section>

      {/* EXERCISE SEARCH */}
      <Link
        to="/tools/exercises"
        className="group flex items-center justify-center gap-3 rounded-xl border border-[#DCE4D7] bg-white/70 px-5 py-4 text-sm font-semibold text-[#527B50] transition-all hover:border-[#A8BE9F] hover:bg-[#E8EFE5] hover:text-[#294B32]"
      >
        <Search className="size-4" />
        Search all wellbeing exercises
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

