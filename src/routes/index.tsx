
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Headphones,
  Waves,
  Wind,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mind Reliever | A little space for yourself" },
      {
        name: "description",
        content:
          "Discover Mind Reliever, a guided everyday wellbeing app with a 15-day programme, breathing practices and practical ways to find a little more calm.",
      },
      {
        property: "og:title",
        content: "Mind Reliever | A little space for yourself",
      },
      {
        property: "og:description",
        content:
          "Understand how you feel, explore practical techniques and take small steps towards everyday wellbeing.",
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
    question: "What else is included in the app?",
    answer:
      "Alongside the guided programme, Mind Reliever brings together practical wellbeing tools, breathing exercises, relaxation resources and ways to reflect on your progress.",
  },
  {
    question: "How much does Mind Reliever cost?",
    answer:
      "Mind Reliever offers a 3-day free trial so you can explore the app before subscribing. After your trial, you can choose a subscription plan. Available plans and prices are shown inside the app. You can cancel anytime through your phone's subscription settings.",
  },
  {
    question: "Is Mind Reliever a therapy service?",
    answer:
      "No. Mind Reliever provides self-guided educational wellbeing information and exercises. It does not provide therapy, medical advice, diagnosis or treatment.",
  },
];

function PublicHomepage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900 selection:bg-teal-100 selection:text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100/80 bg-white/90 backdrop-blur-2xl">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Mind Reliever home"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#eaf5ef] text-teal-800 transition group-hover:bg-teal-100">
              <Waves className="size-5" strokeWidth={1.8} />
            </span>
            <span className="text-xl font-semibold tracking-[-0.065em] text-slate-950">
              mind<span className="text-teal-700">reliever</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Main navigation"
          >
            <a href="#app" className="text-[13px] font-medium text-slate-500 transition hover:text-teal-800">
              The app
            </a>
            <a href="#how-it-works" className="text-[13px] font-medium text-slate-500 transition hover:text-teal-800">
              How it works
            </a>
            <a href="#programme" className="text-[13px] font-medium text-slate-500 transition hover:text-teal-800">
              The programme
            </a>
            <a href="#faqs" className="text-[13px] font-medium text-slate-500 transition hover:text-teal-800">
              Questions
            </a>
          </nav>

          <a
            href="#download"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-semibold text-white transition duration-200 hover:bg-teal-800"
          >
            Get the app
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#f7faf8]">
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[600px] rounded-full bg-[#dcefe5]/70 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[500px] rounded-full bg-teal-100/40 blur-[110px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-xl">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-teal-100/80 bg-white/80 px-3.5 py-2 text-[11px] font-medium tracking-wide text-teal-800 shadow-sm shadow-teal-900/[0.03]">
              <span className="size-1.5 rounded-full bg-teal-600" />
              A little space for everyday wellbeing
            </div>

            <h1 className="text-[3.5rem] font-semibold leading-[1.02] tracking-[-0.085em] text-slate-950 sm:text-6xl lg:text-[5rem]">
              Feel a little
              <br />
              more <span className="text-teal-700">like you.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 sm:text-[17px]">
              Life can feel like a lot sometimes. Mind Reliever gives you
              a space to pause, understand what you are experiencing and
              explore small steps towards feeling steadier.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#download"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-teal-700 px-7 text-sm font-semibold text-white shadow-lg shadow-teal-900/10 transition duration-200 hover:-translate-y-0.5 hover:bg-teal-800"
              >
                Discover the app
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-slate-200 bg-white/80 px-7 text-sm font-semibold text-slate-700 transition duration-200 hover:border-teal-200 hover:bg-white"
              >
                How it works
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal-700" />
                Go at your own pace
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal-700" />
                Small, practical steps
              </span>
            </div>
          </div>

          {/* App preview */}
          <div id="app" className="relative mx-auto w-full max-w-[430px] scroll-mt-28">
            <div className="absolute inset-8 rounded-full bg-teal-200/50 blur-[85px]" />

            <div className="relative mx-auto w-[min(100%,330px)] rounded-[2.8rem] border-[7px] border-slate-900 bg-slate-900 p-1.5 shadow-[0_40px_100px_rgba(15,23,42,0.19)]">
              <div className="overflow-hidden rounded-[2.25rem] bg-[#f8faf8]">
                <div className="flex h-10 items-center justify-center bg-[#f8faf8]">
                  <div className="h-5 w-20 rounded-full bg-slate-900" />
                </div>

                <div className="px-5 pb-6 pt-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                        <Waves className="size-4" />
                      </span>
                      <span className="text-sm font-semibold tracking-tight text-slate-900">
                        Mind Reliever
                      </span>
                    </div>
                    <span className="text-[10px] font-medium tracking-wider text-slate-400">
                      YOUR SPACE
                    </span>
                  </div>

                  <div className="mt-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">
                      A moment for yourself
                    </p>
                    <h2 className="mt-2 text-[1.65rem] font-semibold leading-tight tracking-[-0.06em] text-slate-950">
                      Start where
                      <br />
                      you are.
                    </h2>
                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      There is no perfect place to begin. Just take a moment.
                    </p>
                  </div>

                  <div className="relative mt-6 flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#dcefe7] via-[#e8f4ee] to-[#d6ebe4]">
                    <div className="absolute size-48 rounded-full border border-teal-800/10" />
                    <div className="absolute size-36 rounded-full border border-teal-800/10" />
                    <div className="absolute size-24 rounded-full bg-white/40" />
                    <span className="relative flex size-[68px] items-center justify-center rounded-full border border-white/70 bg-white/80 text-teal-800 shadow-sm">
                      <Wind className="size-7" strokeWidth={1.5} />
                    </span>
                    <p className="relative mt-4 text-sm font-semibold text-slate-800">
                      Take a breath.
                    </p>
                    <p className="relative mt-1 text-[10px] text-teal-900/65">
                      Slow down. Find your moment.
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-slate-900">
                        Your wellbeing journey
                      </p>
                      <span className="text-[10px] font-medium text-teal-700">
                        15 days
                      </span>
                    </div>
                    <div className="mt-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-sm shadow-slate-900/[0.02]">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                          <BookOpen className="size-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-slate-800">
                            Understanding stress
                          </p>
                          <p className="mt-1 text-[10px] text-slate-500">
                            Your first step
                          </p>
                        </div>
                        <ArrowRight className="size-4 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-100/70 bg-white p-3">
                      <Wind className="size-4 text-teal-700" />
                      <p className="mt-2 text-[11px] font-semibold text-slate-800">
                        Breathing
                      </p>
                      <p className="mt-1 text-[9px] text-slate-500">
                        Find a pause
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-100/70 bg-white p-3">
                      <Headphones className="size-4 text-teal-700" />
                      <p className="mt-2 text-[11px] font-semibold text-slate-800">
                        Relaxation
                      </p>
                      <p className="mt-1 text-[9px] text-slate-500">
                        Slow things down
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-5 bg-[#f8faf8]" />
              </div>
            </div>

            <div className="absolute -left-8 top-1/3 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_12px_35px_rgba(15,23,42,0.08)] sm:block">
              <p className="text-xs font-semibold text-slate-800">
                One step at a time
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Your journey, your pace
              </p>
            </div>

            <div className="absolute -right-8 bottom-1/4 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_12px_35px_rgba(15,23,42,0.08)] sm:block">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Waves className="size-4" />
                </span>
                <p className="text-xs font-semibold text-slate-800">
                  Make space for you
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple introduction */}
      <section className="border-b border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-9 px-5 sm:px-8 md:grid-cols-3 md:gap-10 lg:px-12">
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
            <div key={item.title} className="group flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf6f1] text-teal-800 transition duration-200 group-hover:bg-teal-100">
                <item.icon className="size-5" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              A simple place to begin
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.065em] text-slate-950 sm:text-5xl">
              A little progress,
              <br />
              one step at a time.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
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
                icon: Waves,
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group rounded-[1.35rem] border border-slate-200/80 bg-[#fbfcfb] p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.055)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-[#edf6f1] text-teal-800 transition group-hover:bg-teal-100">
                    <item.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-slate-300">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-semibold tracking-[-0.035em] text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-20 bg-[#f7faf8] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              The guided programme
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.075em] text-slate-950 sm:text-5xl">
              Fifteen days
              <br />
              to explore.
              <br />
              <span className="text-teal-700">Your pace to follow.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              A gentle introduction to understanding your wellbeing.
              Each day explores a different topic, helping you build
              knowledge and discover practical ideas you can use in
              everyday life.
            </p>

            <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal-700" />
                15 guided topics
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal-700" />
                No need to rush
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.4rem] border border-slate-200/80 bg-white shadow-[0_24px_65px_rgba(15,23,42,0.055)]">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 sm:px-7">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.17em] text-teal-700">
                  YOUR JOURNEY
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-[-0.035em] text-slate-900">
                  The 15-day programme
                </h3>
              </div>
              <span className="rounded-full bg-[#edf6f1] px-3 py-1.5 text-[10px] font-semibold text-teal-800">
                15 TOPICS
              </span>
            </div>

            <div className="divide-y divide-slate-100 px-6 sm:px-7">
              {programmeDays.map((day, index) => (
                <div key={day} className="flex items-center gap-4 py-3">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold ${
                      index === 0
                        ? "bg-teal-700 text-white"
                        : "bg-[#f3f6f4] text-slate-500"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="flex-1 text-xs font-medium text-slate-700 sm:text-sm">
                    {day}
                  </p>
                  {index === 0 && (
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-teal-700">
                      Begin
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 bg-[#fbfcfb] px-6 py-4 sm:px-7">
              <p className="text-xs leading-5 text-slate-500">
                Take each topic in your own time. The aim is progress, not pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#eaf4ef] px-6 py-14 text-center sm:px-12 sm:py-16">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white text-teal-800 shadow-sm">
            <Waves className="size-6" />
          </span>
          <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-800">
            Your space is taking shape
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.065em] text-slate-950 sm:text-5xl">
            Make a little space for yourself.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            Mind Reliever is being prepared for release on Google Play,
            with an iPhone version planned for a later release.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <span className="inline-flex min-h-[52px] min-w-[190px] items-center justify-center gap-3 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white">
              <span className="text-lg">▶</span>
              Google Play
              <span className="ml-1 rounded-full bg-white/15 px-2 py-1 text-[9px] font-medium">
                Coming soon
              </span>
            </span>
            <span className="inline-flex min-h-[52px] min-w-[190px] items-center justify-center gap-3 rounded-xl border border-slate-300/80 bg-white/70 px-6 text-sm font-semibold text-slate-700">
              <span className="text-lg">●</span>
              App Store
              <span className="ml-1 rounded-full bg-slate-100 px-2 py-1 text-[9px] font-medium text-slate-500">
                Coming soon
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-20 border-t border-slate-100 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              Questions and answers
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.075em] text-slate-950 sm:text-5xl">
              A few things
              <br />
              to know.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Find out a little more about Mind Reliever and what to expect.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-900"
            >
              Still have a question? Contact us
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-semibold text-slate-900 marker:hidden transition hover:text-teal-800">
                  {faq.question}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition duration-200 group-open:rotate-180 group-open:border-teal-200 group-open:bg-teal-50 group-open:text-teal-700">
                    <ChevronDown className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pr-8 pt-4 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-[#f9fbfa] px-5 pb-8 pt-12 sm:px-8 sm:pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-slate-200/80 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr] lg:px-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-slate-950">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#eaf5ef] text-teal-800">
                <Waves className="size-5" />
              </span>
              <span className="text-xl font-semibold tracking-[-0.065em]">
                mind<span className="text-teal-700">reliever</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
              A little space to pause, reflect and explore everyday wellbeing.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex text-sm font-medium text-teal-700 transition hover:text-teal-900"
            >
              Contact our team
              <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-900">Explore</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-slate-500">
              <a href="#app" className="transition hover:text-teal-700">The app</a>
              <a href="#how-it-works" className="transition hover:text-teal-700">How it works</a>
              <a href="#programme" className="transition hover:text-teal-700">The programme</a>
              <a href="#download" className="transition hover:text-teal-700">Get the app</a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-900">Information</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-slate-500">
              <Link to="/privacy" className="transition hover:text-teal-700">Privacy policy</Link>
              <Link to="/terms" className="transition hover:text-teal-700">Terms of use</Link>
              <Link to="/disclaimer" className="transition hover:text-teal-700">Disclaimer</Link>
              <Link to="/contact" className="transition hover:text-teal-700">Contact</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-3 pt-6 text-[11px] leading-6 text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-4">
          <p>© {new Date().getFullYear()} Mind Reliever. All rights reserved.</p>
          <p>Mind Reliever is a trading name of Leadsopedia Limited · Company No. 13145058</p>
        </div>

        <p className="mx-auto mt-4 max-w-7xl text-[10px] leading-5 text-slate-400 lg:px-4">
          Mind Reliever provides self-guided wellbeing information and exercises. It is not a substitute for professional medical advice, diagnosis or treatment.
        </p>
      </footer>
    </main>
  );
}
