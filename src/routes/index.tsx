
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Headphones,
  Leaf,
  Waves,
  Wind,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mind Reliever | A little space for yourself" },
      {
        name: "description",
        content:
          "Explore Mind Reliever, a self-guided wellbeing space with a structured 15-day programme, breathing practices and practical relaxation tools.",
      },
      {
        property: "og:title",
        content: "Mind Reliever | A little space for yourself",
      },
      {
        property: "og:description",
        content:
          "A little space to pause, understand how you feel and explore practical ways to support your everyday wellbeing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PublicHomepage,
});

const programmeDays = [
  "Understanding stress",
  "Recognising worry patterns",
  "Understanding your triggers",
  "Calming your breathing",
  "Relaxation techniques",
  "Managing overthinking",
  "Building emotional awareness",
  "Everyday sleep habits",
  "Challenging unhelpful thoughts",
  "Building confidence",
  "Managing uncertainty",
  "Developing healthy routines",
  "Handling difficult moments",
  "Reflecting on your progress",
  "Your continuing wellbeing plan",
];

const faqs = [
  {
    question: "What is Mind Reliever?",
    answer:
      "Mind Reliever is a self-guided digital wellbeing app designed to help you understand everyday stress and anxiety, explore practical techniques and develop small, manageable habits.",
  },
  {
    question: "What is the 15-day programme?",
    answer:
      "The programme provides a structured introduction to everyday wellbeing. Each day explores a different topic, giving you an opportunity to learn, reflect and try practical techniques at your own pace.",
  },
  {
    question: "Do I have to complete the programme in 15 days?",
    answer:
      "No. Fifteen days describes the programme structure, not a deadline. You can work through the content at a pace that feels comfortable and revisit topics whenever you wish.",
  },
  {
    question: "What else is included?",
    answer:
      "Alongside the guided programme, Mind Reliever brings together breathing exercises, relaxation resources, practical wellbeing tools and ways to reflect on your progress.",
  },
  {
    question: "How much does Mind Reliever cost?",
    answer:
      "The free trial and subscription options are being finalised. Full pricing and subscription terms will be clearly displayed before you are asked to subscribe.",
  },
  {
    question: "Is Mind Reliever a therapy service?",
    answer:
      "No. Mind Reliever provides self-guided educational wellbeing information and exercises. It does not provide therapy, medical advice, diagnosis or treatment.",
  },
];

function PublicHomepage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#26352f] selection:bg-[#dcebe1] selection:text-[#26352f]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#e9ece6] bg-[#fbfaf7]/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="Mind Reliever home"
          >
            <span className="flex size-10 items-center justify-center rounded-2xl bg-[#e3eee5] text-[#426b55]">
              <Waves className="size-5" strokeWidth={1.7} />
            </span>
            <span className="text-xl font-semibold tracking-[-0.065em] text-[#26352f]">
              mind<span className="text-[#63876b]">reliever</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Main navigation"
          >
            <a href="#benefits" className="text-sm text-[#68766e] transition hover:text-[#426b55]">
              The app
            </a>
            <a href="#how-it-works" className="text-sm text-[#68766e] transition hover:text-[#426b55]">
              How it works
            </a>
            <a href="#programme" className="text-sm text-[#68766e] transition hover:text-[#426b55]">
              The programme
            </a>
            <a href="#faqs" className="text-sm text-[#68766e] transition hover:text-[#426b55]">
              FAQs
            </a>
          </nav>

          <Link
            to="/auth"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#355b47] px-5 text-sm font-semibold text-white transition hover:bg-[#294b39]"
          >
            Get started
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -right-48 -top-32 -z-10 size-[650px] rounded-full bg-[#e7eee1]/80 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-64 left-0 -z-10 size-[550px] rounded-full bg-[#e7eee8]/80 blur-[120px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#dce7dc] bg-white/80 px-4 py-2.5 text-xs font-medium text-[#52745b] shadow-sm">
              <Sparkles className="size-3.5" />
              A little space for everyday wellbeing
            </div>

            <h1 className="text-[3.5rem] font-semibold leading-[1.02] tracking-[-0.085em] text-[#26352f] sm:text-6xl lg:text-[5.25rem]">
              Make room
              <br />
              to feel more
              <br />
              <span className="font-normal italic text-[#6c9275]">
                like yourself.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#68766e] sm:text-lg">
              Life doesn't always slow down when you need it to. Mind
              Reliever gives you a place to pause, understand what you're
              experiencing and discover small ways to look after your
              everyday wellbeing.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/auth"
                className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-[#355b47] px-8 text-sm font-semibold text-white shadow-lg shadow-[#355b47]/15 transition hover:-translate-y-0.5 hover:bg-[#294b39]"
              >
                Explore Mind Reliever
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-[#dce3da] bg-white/75 px-8 text-sm font-semibold text-[#43594a] transition hover:border-[#a9c3ad] hover:bg-white"
              >
                Discover how it works
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-[#718077]">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#63876b]" />
                Your own pace
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#63876b]" />
                Practical everyday tools
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#63876b]" />
                No pressure to be perfect
              </span>
            </div>
          </div>

          {/* App preview */}
          <div id="benefits" className="relative mx-auto w-full max-w-[470px] scroll-mt-28">
            <div className="absolute inset-8 rounded-full bg-[#dce9dd] blur-[90px]" />

            <div className="relative mx-auto w-[min(100%,350px)] rotate-[1deg] rounded-[2.8rem] border-[7px] border-[#29352f] bg-[#29352f] p-1.5 shadow-[0_45px_100px_rgba(38,53,47,0.22)]">
              <div className="overflow-hidden rounded-[2.25rem] bg-[#f7f8f3]">
                <div className="flex h-10 items-center justify-center">
                  <div className="h-5 w-20 rounded-full bg-[#29352f]" />
                </div>

                <div className="px-5 pb-7 pt-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-[#e3eee5] text-[#426b55]">
                        <Waves className="size-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#293b30]">
                        Mind Reliever
                      </span>
                    </div>
                    <span className="text-[9px] font-semibold tracking-widest text-[#89968b]">
                      YOUR SPACE
                    </span>
                  </div>

                  <div className="mt-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#688a6e]">
                      A moment for yourself
                    </p>
                    <h2 className="mt-2 text-[1.8rem] font-semibold leading-[1.1] tracking-[-0.06em] text-[#293b30]">
                      Start where
                      <br />
                      you are.
                    </h2>
                    <p className="mt-3 text-xs leading-6 text-[#7b887e]">
                      There is no perfect place to begin. Just take a moment.
                    </p>
                  </div>

                  <div className="relative mt-6 flex min-h-[185px] flex-col items-center justify-center overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-[#dceade] via-[#eaf0e5] to-[#d4e5d9]">
                    <div className="absolute size-48 rounded-full border border-[#63876b]/15" />
                    <div className="absolute size-36 rounded-full border border-[#63876b]/15" />
                    <div className="absolute size-24 rounded-full bg-white/40" />
                    <span className="relative flex size-[68px] items-center justify-center rounded-full border border-white/70 bg-white/85 text-[#52745b] shadow-sm">
                      <Wind className="size-7" strokeWidth={1.5} />
                    </span>
                    <p className="relative mt-4 text-sm font-semibold text-[#344b3b]">
                      Take a breath.
                    </p>
                    <p className="relative mt-1 text-[10px] text-[#66806b]">
                      Slow down. Find your moment.
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#344b3b]">
                      Your wellbeing journey
                    </p>
                    <span className="text-[10px] font-semibold text-[#688a6e]">
                      15 days
                    </span>
                  </div>

                  <div className="mt-3 rounded-2xl border border-[#e8ece5] bg-white p-3.5 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf4ed] text-[#52745b]">
                        <BookOpen className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#344b3b]">
                          Understanding stress
                        </p>
                        <p className="mt-1 text-[10px] text-[#89968b]">
                          Your first step
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-[#9ba79d]" />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#e8ece5] bg-white p-3">
                      <Wind className="size-4 text-[#688a6e]" />
                      <p className="mt-2 text-[11px] font-semibold text-[#344b3b]">
                        Breathing
                      </p>
                      <p className="mt-1 text-[9px] text-[#89968b]">
                        Find a pause
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#e8ece5] bg-white p-3">
                      <Headphones className="size-4 text-[#688a6e]" />
                      <p className="mt-2 text-[11px] font-semibold text-[#344b3b]">
                        Relaxation
                      </p>
                      <p className="mt-1 text-[9px] text-[#89968b]">
                        Slow things down
                      </p>
                    </div>
                  </div>
                </div>
                <div className="h-5 bg-[#f7f8f3]" />
              </div>
            </div>

            <div className="absolute -left-8 top-[27%] hidden rounded-2xl border border-[#e8ece5] bg-white px-4 py-3 shadow-[0_12px_35px_rgba(38,53,47,0.09)] sm:block">
              <p className="text-xs font-semibold text-[#344b3b]">
                One step at a time
              </p>
              <p className="mt-1 text-[10px] text-[#89968b]">
                Your journey, your pace
              </p>
            </div>

            <div className="absolute -right-8 bottom-[23%] hidden rounded-2xl border border-[#e8ece5] bg-white px-4 py-3 shadow-[0_12px_35px_rgba(38,53,47,0.09)] sm:block">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-[#edf4ed] text-[#52745b]">
                  <Leaf className="size-4" />
                </span>
                <p className="text-xs font-semibold text-[#344b3b]">
                  Make space for you
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section className="border-y border-[#e9ece6] bg-white py-12 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-9 px-5 sm:px-8 md:grid-cols-3 md:gap-12 lg:px-12">
          {[
            {
              icon: BookOpen,
              title: "Guided learning",
              description:
                "Explore a structured 15-day introduction to everyday wellbeing.",
            },
            {
              icon: Wind,
              title: "Practical tools",
              description:
                "Discover breathing and relaxation practices for everyday moments.",
            },
            {
              icon: Waves,
              title: "Your own pace",
              description:
                "Take things one step at a time, without pressure to get everything right.",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf3eb] text-[#52745b]">
                <item.icon className="size-5" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#344b3b]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#7b887e]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-[#fbfaf7] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#688a6e]">
              A simple place to begin
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.065em] text-[#293b30] sm:text-5xl">
              Small steps can make
              <br />
              room for change.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#7b887e] sm:text-base">
              There is no one-size-fits-all approach to wellbeing. Mind
              Reliever brings together a few simple ways to understand
              yourself and explore what might help.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Explore how you are feeling, recognise patterns and learn more about everyday stress and anxiety.",
                icon: BookOpen,
              },
              {
                number: "02",
                title: "Explore",
                description:
                  "Try practical breathing, relaxation and wellbeing exercises that you can return to when you need them.",
                icon: Wind,
              },
              {
                number: "03",
                title: "Build",
                description:
                  "Use small ideas and manageable steps to develop a more personal approach to everyday wellbeing.",
                icon: Leaf,
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-[1.6rem] border border-[#e7eae2] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#bfd0bd] hover:shadow-[0_20px_50px_rgba(38,53,47,0.06)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[#edf3eb] text-[#52745b]">
                    <item.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-[#bdc7bd]">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-semibold tracking-tight text-[#344b3b]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#7b887e]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-20 bg-[#edf2e9] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#688a6e]">
              The guided programme
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.075em] text-[#293b30] sm:text-5xl">
              Fifteen days
              <br />
              to explore.
              <br />
              <span className="font-normal italic text-[#6c9275]">
                Your pace to follow.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#718077] sm:text-base">
              A gentle introduction to understanding your wellbeing.
              Each day explores a different topic, helping you build
              knowledge and discover practical ideas you can use in
              everyday life.
            </p>

            <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-[#68766e]">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#63876b]" />
                15 guided topics
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#63876b]" />
                No need to rush
              </span>
            </div>

            <Link
              to="/auth"
              className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#355b47] px-7 text-sm font-semibold text-white transition hover:bg-[#294b39]"
            >
              Explore the programme
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-[1.7rem] border border-[#dce4d8] bg-white shadow-[0_25px_65px_rgba(38,53,47,0.07)]">
            <div className="flex items-center justify-between border-b border-[#edf0e9] px-6 py-5 sm:px-7">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.17em] text-[#688a6e]">
                  YOUR JOURNEY
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#344b3b]">
                  The 15-day programme
                </h3>
              </div>
              <span className="rounded-full bg-[#edf3eb] px-3 py-1.5 text-[10px] font-semibold text-[#52745b]">
                15 TOPICS
              </span>
            </div>

            <div className="divide-y divide-[#edf0e9] px-6 sm:px-7">
              {programmeDays.map((day, index) => (
                <div key={day} className="flex items-center gap-4 py-3">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-[10px] font-semibold ${
                      index === 0
                        ? "bg-[#355b47] text-white"
                        : "bg-[#f1f4ee] text-[#77847a]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="flex-1 text-xs font-medium text-[#526257] sm:text-sm">
                    {day}
                  </p>
                  {index === 0 && (
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-[#688a6e]">
                      Begin
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-[#edf0e9] bg-[#fafbf8] px-6 py-4 sm:px-7">
              <p className="text-xs leading-5 text-[#7b887e]">
                Take each topic in your own time. The aim is progress, not pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-[#fbfaf7] px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#304f3d] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-40 size-[380px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-5 -top-24 size-[250px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-48 -left-24 size-[350px] rounded-full bg-[#88a78a]/15 blur-[80px]" />

          <div className="relative">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#dceade]">
              <Waves className="size-7" />
            </span>
            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c3d9c5]">
              Your space starts here
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.065em] text-white sm:text-5xl">
              You don't have to change everything. Just begin.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#d0ded1] sm:text-base">
              Take a little time for yourself. Explore practical tools,
              guided learning and small steps towards everyday wellbeing.
            </p>
            <Link
              to="/auth"
              className="mt-9 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#f5f5ed] px-8 text-sm font-semibold text-[#304f3d] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Get started with Mind Reliever
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-20 border-t border-[#e9ece6] bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#688a6e]">
              Questions and answers
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.075em] text-[#293b30] sm:text-5xl">
              A few things
              <br />
              to know.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#7b887e]">
              Find out a little more about Mind Reliever and what to expect.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#52745b] transition hover:text-[#294b39]"
            >
              Still have a question? Contact us
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#e9ece6] border-y border-[#e9ece6]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-semibold text-[#344b3b] transition hover:text-[#688a6e] marker:hidden">
                  {faq.question}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#e2e8df] text-[#718077] transition duration-200 group-open:rotate-180 group-open:border-[#c6d7c5] group-open:bg-[#edf3eb] group-open:text-[#52745b]">
                    <ChevronDown className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pr-8 pt-4 text-sm leading-7 text-[#7b887e]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e9ece6] bg-[#f5f6f1] px-5 pb-8 pt-12 sm:px-8 sm:pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-[#dfe5dc] pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr] lg:px-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-[#293b30]">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-[#e3eee5] text-[#426b55]">
                <Waves className="size-5" />
              </span>
              <span className="text-xl font-semibold tracking-[-0.065em]">
                mind<span className="text-[#63876b]">reliever</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#7b887e]">
              A little space to pause, reflect and explore everyday wellbeing.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex text-sm font-semibold text-[#52745b] transition hover:text-[#294b39]"
            >
              Contact our team
              <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#344b3b]">Explore</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-[#7b887e]">
              <a href="#benefits" className="transition hover:text-[#52745b]">The app</a>
              <a href="#how-it-works" className="transition hover:text-[#52745b]">How it works</a>
              <a href="#programme" className="transition hover:text-[#52745b]">The programme</a>
              <Link to="/auth" className="transition hover:text-[#52745b]">Get started</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#344b3b]">Information</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-[#7b887e]">
              <Link to="/privacy" className="transition hover:text-[#52745b]">Privacy policy</Link>
              <Link to="/terms" className="transition hover:text-[#52745b]">Terms of use</Link>
              <Link to="/disclaimer" className="transition hover:text-[#52745b]">Disclaimer</Link>
              <Link to="/contact" className="transition hover:text-[#52745b]">Contact</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-3 pt-6 text-[11px] leading-6 text-[#929d93] sm:flex-row sm:items-center sm:justify-between lg:px-4">
          <p>© {new Date().getFullYear()} Mind Reliever. All rights reserved.</p>
          <p>Mind Reliever is a trading name of Leadsopedia Limited · Company No. 13145058</p>
        </div>

        <p className="mx-auto mt-4 max-w-7xl text-[10px] leading-5 text-[#929d93] lg:px-4">
          Mind Reliever provides self-guided wellbeing information and exercises. It is not a substitute for professional medical advice, diagnosis or treatment.
        </p>
      </footer>
    </main>
  );
}

