
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Flower2,
  Headphones,
  Heart,
  LockKeyhole,
  Sparkles,
  Wind,
  Brain,
  Activity,
  BookOpen,
  Waves,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mind Reliever | Make space for a steadier mind" },
      {
        name: "description",
        content:
          "Explore a guided 15-day wellbeing programme, breathing practices, relaxation tools and practical ways to support your everyday wellbeing.",
      },
      {
        property: "og:title",
        content: "Mind Reliever | Make space for a steadier mind",
      },
      {
        property: "og:description",
        content:
          "A more considered approach to everyday wellbeing. Explore guided practices and a 15-day programme.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PublicHomepage,
});

const programmeDays = [
  "Understanding your stress",
  "Recognising worry patterns",
  "Understanding your triggers",
  "Calming your breathing",
  "Relaxation techniques",
  "Managing overthinking",
  "Building emotional awareness",
  "Improving everyday sleep habits",
  "Challenging unhelpful thoughts",
  "Building confidence",
  "Managing uncertainty",
  "Developing healthy routines",
  "Handling difficult moments",
  "Reflecting on your progress",
  "Creating a continuing wellbeing plan",
];

const plans = [
  {
    name: "Free",
    price: "£0",
    period: "Forever",
    description: "A simple place to begin.",
    features: [
      "Daily check-ins and reflections",
      "Guided wellbeing assessment",
      "Core breathing and exercise tools",
      "Local progress history",
    ],
  },
  {
    name: "Premium Monthly",
    price: "£6.99",
    period: "per month",
    description: "Flexible access, month to month.",
    features: [
      "Full 15-day programme",
      "Full exercise and breathing library",
      "Relaxation content",
      "Enhanced progress and personalisation",
    ],
  },
  {
    name: "Premium Quarterly",
    price: "£17.99",
    period: "every 3 months",
    description: "A little more time to build a routine.",
    features: [
      "Everything in Premium",
      "Three-month billing",
      "Full programme and library",
      "Enhanced progress and personalisation",
    ],
  },
  {
    name: "Premium Annual",
    price: "£49.99",
    period: "per year",
    description: "Our best-value annual option.",
    trial: "3-day free trial intended",
    best: true,
    features: [
      "Everything in Premium",
      "Annual billing",
      "Full programme and library",
      "Enhanced progress and personalisation",
    ],
  },
];

const faqs = [
  {
    question: "What is Mind Reliever?",
    answer:
      "Mind Reliever is a self-guided digital wellbeing space designed to help you understand everyday stress and anxiety, explore practical techniques and build small, manageable habits.",
  },
  {
    question: "What is the 15-day programme?",
    answer:
      "It is a structured introduction to everyday wellbeing, with a different topic to explore each day. Lessons are designed to be completed at your own pace, without pressure to finish everything at once.",
  },
  {
    question: "Do I need to complete all 15 days?",
    answer:
      "No. You can work through the programme at a pace that suits you and revisit lessons whenever you want. The aim is to make the experience manageable, not another thing to worry about.",
  },
  {
    question: "Do I need an account?",
    answer:
      "An account will be required for the full member experience, including access to your personal programme and progress. Account registration is being prepared.",
  },
  {
    question: "Can I use the tools independently?",
    answer:
      "The breathing and relaxation tools are designed to be useful independently of the 15-day programme, whenever you would like to take a short pause.",
  },
  {
    question: "How does the free trial work?",
    answer:
      "The intended offer is a three-day free trial on the annual Premium plan, followed by £49.99 per year unless cancelled before the trial ends. Trial eligibility and billing arrangements will be confirmed when subscriptions are available.",
  },
  {
    question: "Is Mind Reliever a therapy service?",
    answer:
      "No. Mind Reliever provides self-guided educational wellbeing content and practical exercises. It does not provide therapy, medical advice, diagnosis or treatment.",
  },
];

function PublicHomepage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900 selection:bg-teal-100 selection:text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="Mind Reliever home"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-100">
              <Waves className="size-5" strokeWidth={1.8} />
            </span>
            <span className="text-[1.3rem] font-semibold tracking-[-0.045em] text-slate-900">
              mind<span className="text-teal-700">reliever</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            <a href="#approach" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-teal-700">
              Our approach
            </a>
            <a href="#programme" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-teal-700">
              The programme
            </a>
            <a href="#tools" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-teal-700">
              Wellbeing tools
            </a>
            <a href="#pricing" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-teal-700">
              Pricing
            </a>
            <a href="#faqs" className="text-[13px] font-medium text-slate-600 transition-colors hover:text-teal-700">
              FAQs
            </a>
          </nav>

          <Link
            to="/subscription"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-xs font-bold text-white transition-all hover:bg-teal-800 sm:px-5"
          >
            Explore plans
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#fbfcfb]">
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[38rem] rounded-full bg-teal-100/70 blur-[110px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 size-[28rem] rounded-full bg-emerald-50 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:px-12 lg:pb-32 lg:pt-28">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-teal-800 shadow-sm">
              <Sparkles className="size-3.5" />
              A more considered approach to wellbeing
            </div>

            <h1 className="text-[3.35rem] font-semibold leading-[1.04] tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-[5.2rem]">
              Make space
              <br />
              for a <span className="text-teal-700">steadier</span>
              <br />
              mind.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Everyday life can feel overwhelming. Mind Reliever brings
              together guided learning, practical exercises and moments of
              calm to help you better understand how you feel.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#pricing"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-lg bg-teal-700 px-7 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition-all hover:-translate-y-0.5 hover:bg-teal-800"
              >
                Explore plans
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#programme"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-200 hover:bg-teal-50"
              >
                Discover the programme
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-slate-200 pt-6 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal-700" />
                Work at your own pace
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal-700" />
                Practical everyday tools
              </span>
            </div>
          </div>

          {/* Product preview */}
          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="absolute -inset-8 rounded-[3rem] bg-teal-100/70 blur-3xl" />

            <div className="relative rounded-[1.7rem] border border-slate-200 bg-white p-4 shadow-[0_30px_90px_rgba(15,23,42,0.09)] sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Waves className="size-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Mind Reliever</p>
                    <p className="text-[10px] text-slate-500">Your wellbeing space</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1.5 text-[9px] font-semibold text-teal-800">
                  <span className="size-1.5 rounded-full bg-teal-600" />
                  YOUR SPACE
                </div>
              </div>

              <div className="px-2 pb-2 pt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-teal-700">
                  A moment for yourself
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-slate-900 sm:text-[1.8rem]">
                  Start where you are.
                </h2>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  A little time to pause, reset and reconnect with yourself.
                </p>
              </div>

              <div className="relative mt-5 flex min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#e5f5ef] via-[#d9eee8] to-[#edf5f0]">
                <div className="absolute left-1/2 top-1/2 size-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-700/10" />
                <div className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-700/15" />
                <div className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50" />
                <div className="relative flex size-[76px] items-center justify-center rounded-full border border-teal-700/15 bg-white/80 text-teal-800 shadow-sm">
                  <Wind className="size-8" strokeWidth={1.4} />
                </div>
                <p className="relative mt-5 text-lg font-semibold tracking-tight text-slate-800">
                  Take a breath.
                </p>
                <p className="relative mt-1 text-[11px] text-teal-900/65">
                  Slow down. Find your moment.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 bg-[#fbfcfb] p-4">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <BookOpen className="size-4" />
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">15 days</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">Guided programme</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-[#fbfcfb] p-4">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Headphones className="size-4" />
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">Daily tools</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">Practical practices</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 px-1 pt-4">
                <p className="text-[9px] font-medium tracking-[0.12em] text-slate-400">
                  SMALL STEPS. REAL LIFE.
                </p>
                <div className="flex gap-1">
                  <span className="size-1.5 rounded-full bg-teal-600" />
                  <span className="size-1.5 rounded-full bg-slate-200" />
                  <span className="size-1.5 rounded-full bg-slate-200" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex">
              <div className="flex size-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <Activity className="size-4" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-800">Progress, at your pace</p>
                <p className="mt-0.5 text-[9px] text-slate-500">One step at a time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-5 py-8 sm:px-8 md:grid-cols-4 lg:px-12">
          {[
            { icon: BookOpen, title: "15-day programme", sub: "A guided starting point" },
            { icon: Wind, title: "Breathing practices", sub: "Make space to pause" },
            { icon: Headphones, title: "Guided experiences", sub: "Explore at your pace" },
            { icon: Heart, title: "Everyday wellbeing", sub: "Small, practical steps" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <item.icon className="size-[18px]" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">{item.title}</p>
                <p className="mt-1 text-[10px] text-slate-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-20 bg-[#fbfcfb] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
              A different kind of wellbeing space
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.05em] text-slate-900 sm:text-5xl">
              Not another thing to get right.
              <br />
              <span className="text-slate-400">A space to work things out.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Wellbeing is personal. There is no single route or perfect
              routine. Mind Reliever brings together useful ideas and
              practical techniques to help you find what works for you.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Brain,
                number: "01",
                title: "Understand yourself",
                description:
                  "Explore your experiences, recognise patterns and build a better understanding of what you are feeling.",
              },
              {
                icon: Wind,
                number: "02",
                title: "Find a little calm",
                description:
                  "Discover breathing, relaxation and grounding practices that can fit into ordinary moments.",
              },
              {
                icon: Sparkles,
                number: "03",
                title: "Build small habits",
                description:
                  "Work through gentle guidance and find practical steps you may want to return to.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/[0.04] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <item.icon className="size-5" strokeWidth={1.6} />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.16em] text-slate-300">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
                <div className="mt-7 h-px w-full bg-slate-100" />
                <div className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-teal-700">
                  Explore at your pace
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-20 border-y border-slate-200 bg-white py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20 lg:px-12">
          <div className="lg:sticky lg:top-28">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
              Your guided starting point
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-slate-900 sm:text-5xl">
              Fifteen days.
              <br />
              <span className="text-teal-700">One step at a time.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
              A structured introduction to everyday wellbeing. Each day
              brings a different topic to explore, with the freedom to take
              things at a pace that feels manageable.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-[#fbfcfb] p-4">
                <Clock3 className="size-5 text-teal-700" />
                <p className="mt-3 text-sm font-semibold text-slate-900">Your own pace</p>
                <p className="mt-1 text-[10px] text-slate-500">No need to rush</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#fbfcfb] p-4">
                <BookOpen className="size-5 text-teal-700" />
                <p className="mt-3 text-sm font-semibold text-slate-900">15 topics</p>
                <p className="mt-1 text-[10px] text-slate-500">A guided journey</p>
              </div>
            </div>

            <a
              href="#pricing"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-teal-700 px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-teal-800"
            >
              View membership plans
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-700">
                  The programme
                </p>
                <p className="mt-1.5 text-lg font-semibold tracking-tight text-slate-900">
                  Your 15-day journey
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 px-3 py-2 text-[10px] font-bold text-teal-800">
                15 LESSONS
              </div>
            </div>

            <div className="px-5 py-5 sm:px-7">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-[10px] font-medium text-slate-500">A path you can follow at your pace</p>
                <span className="text-[10px] text-slate-500">15 steps</span>
              </div>
              <div className="mb-5 h-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[7%] rounded-full bg-teal-600" />
              </div>
              <div className="divide-y divide-slate-100">
                {programmeDays.map((day, index) => (
                  <div
                    key={day}
                    className="group flex items-center gap-3 py-3 transition-colors hover:bg-slate-50"
                  >
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
                        index === 0
                          ? "bg-teal-700 text-white"
                          : "border border-slate-200 bg-white text-slate-500"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="flex-1 text-xs font-medium text-slate-700 sm:text-sm">
                      {day}
                    </p>
                    {index === 0 ? (
                      <span className="text-[9px] font-bold uppercase tracking-wider text-teal-700">
                        Start here
                      </span>
                    ) : (
                      <ArrowUpRight className="size-3.5 text-slate-300 transition-colors group-hover:text-teal-700" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section id="tools" className="scroll-mt-20 bg-[#fbfcfb] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
                Practical support
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-5xl">
                Tools for the moments in between.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Sometimes you do not need another lesson. You just need a
                moment to pause, reset and focus on yourself.
              </p>
            </div>
            <Link
              to="/app"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-teal-700 transition-colors hover:text-teal-900"
            >
              Explore Mind Reliever
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl border border-teal-100 bg-[#edf7f3] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/[0.05] sm:p-9">
              <div className="absolute -right-12 -top-16 size-64 rounded-full border border-teal-700/[0.08]" />
              <div className="absolute -right-4 -top-8 size-48 rounded-full border border-teal-700/[0.08]" />
              <div className="relative">
                <div className="flex size-14 items-center justify-center rounded-xl bg-white text-teal-800 shadow-sm">
                  <Wind className="size-7" strokeWidth={1.5} />
                </div>
                <p className="mt-8 text-[9px] font-bold uppercase tracking-[0.2em] text-teal-800/70">
                  Breathe. Pause. Reset.
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900">
                  Breathing studio
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                  Explore guided breathing patterns and short sessions
                  designed to help you pause and focus on the present moment.
                </p>
                <Link
                  to="/tools/breathing"
                  className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-lg border border-teal-800/15 bg-white px-5 text-xs font-bold text-teal-900 transition-all hover:bg-teal-50"
                >
                  Explore breathing
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-violet-100 bg-[#f5f3fa] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/[0.05] sm:p-9">
              <div className="absolute -right-12 -top-16 size-64 rounded-full border border-violet-700/[0.08]" />
              <div className="absolute -right-4 -top-8 size-48 rounded-full border border-violet-700/[0.08]" />
              <div className="relative">
                <div className="flex size-14 items-center justify-center rounded-xl bg-white text-violet-800 shadow-sm">
                  <Flower2 className="size-7" strokeWidth={1.5} />
                </div>
                <p className="mt-8 text-[9px] font-bold uppercase tracking-[0.2em] text-violet-800/70">
                  Slow down. Reconnect.
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900">
                  Relaxation studio
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                  Discover grounding, mindfulness and relaxation exercises
                  that offer a little space to slow down.
                </p>
                <Link
                  to="/tools/relaxation"
                  className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-lg border border-violet-800/15 bg-white px-5 text-xs font-bold text-violet-900 transition-all hover:bg-violet-50"
                >
                  Explore relaxation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-y border-slate-200 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
              Simple membership options
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-900 sm:text-5xl">
              Find the right space for you.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Start with the essentials or choose Premium for the complete
              programme and wellbeing library.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-6 ${
                  plan.best
                    ? "border-teal-700 bg-[#f4faf7] shadow-xl shadow-teal-900/[0.07]"
                    : "border-slate-200 bg-white"
                }`}
              >
                {plan.best && (
                  <span className="absolute -top-3 left-6 rounded-full bg-teal-700 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                    Best value
                  </span>
                )}

                <div className="min-h-[66px]">
                  <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">{plan.description}</p>
                </div>

                <div className="mt-5">
                  <span className="text-4xl font-semibold tracking-[-0.055em] text-slate-900">
                    {plan.price}
                  </span>
                  <p className="mt-1 text-xs text-slate-500">{plan.period}</p>
                </div>

                {plan.trial && (
                  <div className="mt-4 rounded-lg bg-teal-100/70 px-3 py-2 text-[10px] font-bold text-teal-900">
                    {plan.trial}
                  </div>
                )}

                <div className="my-6 h-px bg-slate-200" />

                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-xs leading-5 text-slate-600">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-teal-700" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/subscription"
                  className={`mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold transition-colors ${
                    plan.best
                      ? "bg-teal-700 text-white hover:bg-teal-800"
                      : "border border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:bg-teal-50"
                  }`}
                >
                  View plan details
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-slate-200 bg-[#fbfcfb] p-5 text-center">
            <p className="text-xs font-semibold text-slate-800">
              A note about the free trial and subscriptions
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-600">
              The intended three-day free trial is for the annual Premium
              plan. After the trial, the intended price is £49.99 per year
              unless cancelled before it ends. Membership payments and
              trial activation are not yet available while checkout is being
              prepared. No payment can currently be taken.
            </p>
          </div>
        </div>
      </section>

      {/* Personal experience */}
      <section className="border-y border-slate-200 bg-[#fbfcfb] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_0.9fr] md:items-center lg:px-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
              Your space. Your journey.
            </p>
            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.05em] text-slate-900 sm:text-4xl">
              A personal space for your wellbeing.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600">
              Mind Reliever is being developed around a personal member
              experience. Your account will provide access to your programme
              and the features that help you follow your progress.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <LockKeyhole className="size-5" />
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
              Designed around your experience
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              A consistent place to access your programme, revisit useful
              practices and build a routine that works for you.
            </p>
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              {[
                "Personal member access",
                "A structured programme",
                "Tools to revisit whenever you need",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs text-slate-700">
                  <Check className="size-4 shrink-0 text-teal-700" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-20 bg-white py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
              Good to know
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] text-slate-900 sm:text-5xl">
              Questions,
              <br />
              answered.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              A few things you might want to know about Mind Reliever and
              how the experience is designed.
            </p>
            <a
              href="mailto:support@mindreliever.com"
              className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-teal-700 hover:text-teal-900"
            >
              Contact our support team
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-semibold text-slate-900 marker:hidden">
                  {faq.question}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-teal-700 transition-all group-open:rotate-180 group-open:bg-teal-50">
                    <ChevronDown className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pr-8 pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-teal-100 bg-[#edf7f3] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
            <Waves className="size-5" />
          </div>
          <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-teal-800">
            A little space for yourself
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.055em] text-slate-900 sm:text-5xl">
            You don't have to change everything today.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Start with one small step. Explore a lesson, discover a practical
            tool or simply give yourself a moment.
          </p>
          <a
            href="#pricing"
            className="mt-9 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-lg bg-teal-700 px-7 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition-all hover:-translate-y-1 hover:bg-teal-800"
          >
            Explore membership plans
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white px-5 pb-8 pt-14 text-slate-500 sm:px-8 sm:pt-16">
        <div className="mx-auto grid max-w-7xl gap-12 border-b border-slate-200 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr] lg:px-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-slate-900">
              <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Waves className="size-5" />
              </span>
              <span className="text-xl font-semibold tracking-[-0.045em]">
                mind<span className="text-teal-700">reliever</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              A digital space to pause, reflect and explore everyday
              wellbeing, one small step at a time.
            </p>
            <a
              href="mailto:support@mindreliever.com"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-teal-700 hover:text-teal-900"
            >
              support@mindreliever.com
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-900">
              Explore
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 text-xs">
              <a href="#approach" className="transition-colors hover:text-teal-700">Our approach</a>
              <a href="#programme" className="transition-colors hover:text-teal-700">15-day programme</a>
              <a href="#tools" className="transition-colors hover:text-teal-700">Wellbeing tools</a>
              <a href="#pricing" className="transition-colors hover:text-teal-700">Plans and pricing</a>
              <Link to="/app" className="transition-colors hover:text-teal-700">Explore the app</Link>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-900">
              Information
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 text-xs">
              <Link to="/privacy" className="transition-colors hover:text-teal-700">Privacy policy</Link>
              <Link to="/terms" className="transition-colors hover:text-teal-700">Terms of use</Link>
              <Link to="/disclaimer" className="transition-colors hover:text-teal-700">Disclaimer</Link>
              <a href="mailto:support@mindreliever.com" className="transition-colors hover:text-teal-700">Contact and support</a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-3 pt-7 text-[10px] leading-6 text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-4">
          <p>© {new Date().getFullYear()} Mind Reliever. All rights reserved.</p>
          <p>Mind Reliever is a trading name of Leadsopedia Limited · Company No. 13145058</p>
        </div>
        <p className="mx-auto mt-5 max-w-7xl text-[10px] leading-5 text-slate-400 lg:px-4">
          Mind Reliever provides self-guided wellbeing information and
          exercises. It is not a substitute for professional medical advice,
          diagnosis or treatment.
        </p>
      </footer>
    </main>
  );
}

