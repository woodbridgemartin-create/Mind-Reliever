
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Flower2,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Wind,
  BookOpen,
  Clock3,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mind Reliever | A little space to feel steadier" },
      {
        name: "description",
        content:
          "Explore a gentle 15-day wellbeing programme, guided breathing, relaxation practices and simple ways to look after your everyday wellbeing.",
      },
      { property: "og:title", content: "Mind Reliever | A little space to feel steadier" },
      {
        property: "og:description",
        content:
          "A calmer approach to everyday wellbeing, with guided practices and a 15-day programme.",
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

const faqs = [
  {
    question: "What is Mind Reliever?",
    answer:
      "Mind Reliever is a self-guided wellbeing space designed to help you understand everyday stress and anxiety, explore practical techniques and build small, manageable habits.",
  },
  {
    question: "What is the 15-day programme?",
    answer:
      "It is a structured introduction to everyday wellbeing, with a different topic to explore each day. Lessons are designed to be completed at your own pace, with no pressure to finish everything at once.",
  },
  {
    question: "Do I need to complete all 15 days?",
    answer:
      "No. You can work through the programme at a pace that suits you and revisit lessons whenever you want. The aim is to make the experience manageable, not another thing to worry about.",
  },
  {
    question: "Is Mind Reliever a therapy service?",
    answer:
      "No. Mind Reliever provides self-guided educational wellbeing content and practical exercises. It does not provide therapy, medical advice, diagnosis or treatment.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "You can begin using the wellbeing space without creating an account. Your reflections and progress are stored locally in your browser on your device.",
  },
  {
    question: "Can I use the tools whenever I need them?",
    answer:
      "Yes. The breathing and relaxation tools can be explored independently of the 15-day programme, whenever you would like to take a short pause.",
  },
];

function PublicHomepage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9f6] text-[#242b26]">
      <header className="relative z-20 border-b border-[#e9e8e1] bg-[#faf9f6]/95">
        <div className="mx-auto flex min-h-[78px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="Mind Reliever home"
          >
            <span className="flex size-10 items-center justify-center rounded-[14px] bg-[#315b47] text-white">
              <Leaf className="size-5" strokeWidth={1.8} />
            </span>
            <span className="font-display text-[1.45rem] font-semibold tracking-[-0.045em] text-[#26372d]">
              Mind Reliever
            </span>
          </Link>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
            <a href="#approach" className="text-sm font-medium text-[#626b63] transition-colors hover:text-[#315b47]">
              Our approach
            </a>
            <a href="#programme" className="text-sm font-medium text-[#626b63] transition-colors hover:text-[#315b47]">
              The programme
            </a>
            <a href="#tools" className="text-sm font-medium text-[#626b63] transition-colors hover:text-[#315b47]">
              Wellbeing tools
            </a>
            <a href="#faqs" className="text-sm font-medium text-[#626b63] transition-colors hover:text-[#315b47]">
              FAQs
            </a>
          </nav>

          <Link
            to="/app"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#315b47] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#264b39] sm:px-6"
          >
            Get started
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </header>

      <section className="relative">
        <div className="pointer-events-none absolute -right-40 top-8 size-[34rem] rounded-full bg-[#e9eee6]/65 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 size-[25rem] rounded-full bg-[#f1eadc]/65 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce4d9] bg-white/70 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#456b54]">
              <Sparkles className="size-3.5" />
              A gentler approach to everyday wellbeing
            </div>

            <h1 className="font-display text-[3.25rem] font-medium leading-[1.04] tracking-[-0.055em] text-[#25352b] sm:text-6xl lg:text-[4.6rem]">
              A little space
              <br />
              to feel <span className="italic text-[#52745c]">steadier.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#69736b] sm:text-lg">
              Life can feel like a lot sometimes. Mind Reliever gives you a
              calm place to pause, understand what you are experiencing and
              explore small steps towards feeling more balanced.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/app"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#315b47] px-7 text-sm font-bold text-white shadow-[0_8px_24px_rgba(49,91,71,0.16)] transition-all hover:-translate-y-1 hover:bg-[#264b39]"
              >
                Explore your wellbeing space
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#approach"
                className="inline-flex min-h-[54px] items-center justify-center rounded-full px-6 text-sm font-semibold text-[#526057] transition-colors hover:bg-[#eeefe9]"
              >
                Discover how it works
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#69736b]">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#52745c]" />
                Go at your own pace
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#52745c]" />
                No account required
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-[#e8ede5]/75 blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-[#f0f1e9] p-5 shadow-[0_24px_80px_rgba(40,60,46,0.10)] sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#6d7b6e]">
                    A moment for yourself
                  </p>
                  <p className="mt-2 font-display text-2xl tracking-tight text-[#2c4032]">
                    Start where you are.
                  </p>
                </div>
                <div className="flex size-11 items-center justify-center rounded-full bg-white text-[#52745c]">
                  <Heart className="size-5" strokeWidth={1.6} />
                </div>
              </div>

              <div className="relative mt-7 flex min-h-[225px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#dce6d9]">
                <div className="absolute -left-12 -top-16 size-52 rounded-full border border-white/50" />
                <div className="absolute -right-10 -bottom-20 size-64 rounded-full border border-white/50" />
                <div className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eff3eb]/80 shadow-[0_0_70px_rgba(255,255,255,0.55)]" />
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex size-20 items-center justify-center rounded-full border border-white/70 bg-white/75 text-[#52745c] shadow-sm">
                    <Wind className="size-9" strokeWidth={1.35} />
                  </div>
                  <p className="mt-5 font-display text-2xl text-[#314c38]">
                    Take a breath.
                  </p>
                  <p className="mt-1 text-xs text-[#617363]">
                    There is no rush.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/80 bg-white/75 p-4">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-[#e9efe6] text-[#52745c]">
                    <BookOpen className="size-4" />
                  </div>
                  <p className="mt-3 font-display text-lg text-[#304536]">15 days</p>
                  <p className="mt-0.5 text-[11px] text-[#788078]">Guided programme</p>
                </div>
                <div className="rounded-2xl border border-white/80 bg-white/75 p-4">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-[#f1ece1] text-[#87734d]">
                    <Flower2 className="size-4" />
                  </div>
                  <p className="mt-3 font-display text-lg text-[#304536]">Small steps</p>
                  <p className="mt-0.5 text-[11px] text-[#788078]">Practical tools</p>
                </div>
              </div>

              <p className="mt-5 text-center text-[10px] font-medium tracking-wide text-[#788078]">
                YOUR SPACE · YOUR PACE · YOUR NEXT STEP
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 border-y border-[#e9e8e1] bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#64816a]">
              A space without pressure
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.04em] text-[#29392f] sm:text-5xl">
              Wellbeing is not about getting everything right.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#737b73] sm:text-base">
              It can begin with understanding how you feel, making time for a
              short pause and finding practical ways to navigate everyday
              challenges.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e9eae3] bg-[#faf9f6] p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#e7eee4] text-[#52745c]">
                <Heart className="size-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 font-display text-2xl text-[#304536]">Understand yourself</h3>
              <p className="mt-3 text-sm leading-7 text-[#737b73]">
                Take a moment to reflect on your experiences, recognise
                patterns and discover what might help you move forward.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9eae3] bg-[#faf9f6] p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f0ecdf] text-[#8a754c]">
                <Wind className="size-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 font-display text-2xl text-[#304536]">Find a little calm</h3>
              <p className="mt-3 text-sm leading-7 text-[#737b73]">
                Explore breathing, relaxation and grounding practices that
                can fit into ordinary moments throughout your day.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9eae3] bg-[#faf9f6] p-7">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#e9e9e5] text-[#66716a]">
                <Sparkles className="size-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 font-display text-2xl text-[#304536]">Build small habits</h3>
              <p className="mt-3 text-sm leading-7 text-[#737b73]">
                Work through gentle guidance at your own pace and find
                practices you may want to return to.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="programme" className="scroll-mt-20 bg-[#f0f1e9] py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20 lg:px-12">
          <div className="lg:sticky lg:top-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#64816a]">
              Your guided starting point
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] tracking-[-0.045em] text-[#29392f] sm:text-5xl">
              Fifteen days.
              <br />
              One step at
              <br />
              <span className="italic text-[#64816a]">a time.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#69746b] sm:text-base">
              A guided programme introducing different aspects of everyday
              wellbeing. Each day gives you something to explore, with the
              freedom to take things at a pace that feels manageable.
            </p>

            <div className="mt-8 flex flex-wrap gap-5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white text-[#52745c]">
                  <Clock3 className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#304536]">Short lessons</p>
                  <p className="text-xs text-[#7a8179]">At your own pace</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white text-[#52745c]">
                  <BookOpen className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#304536]">15 topics</p>
                  <p className="text-xs text-[#7a8179]">A structured journey</p>
                </div>
              </div>
            </div>

            <Link
              to="/app"
              className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#315b47] px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#264b39]"
            >
              Begin your journey
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-[#e1e5da] bg-white shadow-[0_14px_45px_rgba(40,60,46,0.06)]">
            <div className="flex items-center justify-between border-b border-[#eceee8] px-6 py-5 sm:px-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7b887c]">
                  The 15-day programme
                </p>
                <p className="mt-1 font-display text-xl text-[#304536]">A little progress, each day</p>
              </div>
              <span className="rounded-full bg-[#edf2e9] px-3 py-1.5 text-[10px] font-bold text-[#52745c]">
                15 lessons
              </span>
            </div>

            <div className="divide-y divide-[#eff0eb]">
              {programmeDays.map((day, index) => (
                <div key={day} className="flex items-center gap-4 px-6 py-3.5 sm:px-8">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#edf2e9] text-xs font-bold text-[#52745c]">
                    {index + 1}
                  </span>
                  <p className="flex-1 text-sm font-medium text-[#465349]">{day}</p>
                  {index === 0 && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#64816a]">
                      Start here
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#64816a]">
                Practical support
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.04em] text-[#29392f] sm:text-5xl">
                Tools for the moments in between.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#737b73] sm:text-base">
                Sometimes you do not need another lesson. You just need a
                moment to pause and reset.
              </p>
            </div>
            <Link
              to="/app"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#52745c] hover:text-[#315b47]"
            >
              Explore the wellbeing space
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="group overflow-hidden rounded-[1.75rem] border border-[#e6e9e1] bg-[#f0f3ed] p-7 sm:p-9">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-white text-[#52745c] shadow-sm">
                <Wind className="size-7" strokeWidth={1.5} />
              </div>
              <h3 className="mt-7 font-display text-3xl text-[#304536]">Breathing studio</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#6d786e]">
                Explore guided breathing patterns, with short sessions
                designed to help you pause and focus on the present moment.
              </p>
              <Link
                to="/tools/breathing"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#315b47] px-5 text-xs font-bold text-white transition-all group-hover:bg-[#264b39]"
              >
                Explore breathing
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="group overflow-hidden rounded-[1.75rem] border border-[#ece7dc] bg-[#f5f1e8] p-7 sm:p-9">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-white text-[#8a754c] shadow-sm">
                <Flower2 className="size-7" strokeWidth={1.5} />
              </div>
              <h3 className="mt-7 font-display text-3xl text-[#443c2d]">Relaxation studio</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#797365]">
                Discover grounding, mindfulness and relaxation exercises
                that offer a little space to slow down.
              </p>
              <Link
                to="/tools/relaxation"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#806c48] px-5 text-xs font-bold text-white transition-all hover:bg-[#6d5b3d]"
              >
                Explore relaxation
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e6e8df] bg-[#faf9f6] py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 md:items-center lg:px-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#64816a]">
              Your space, your privacy
            </p>
            <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight tracking-[-0.04em] text-[#29392f] sm:text-4xl">
              Your wellbeing journey belongs to you.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#737b73]">
              You can start exploring without registering for an account.
              Your reflections and progress are stored locally in your
              browser on your device.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e5e8df] bg-white p-7 sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-[#eaf0e7] text-[#52745c]">
              <ShieldCheck className="size-6" strokeWidth={1.6} />
            </div>
            <h3 className="mt-5 font-display text-2xl text-[#304536]">
              No account needed to begin
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#737b73]">
              Start with the programme, explore the tools or take a moment
              to reflect. You can choose where to begin.
            </p>
            <p className="mt-5 border-t border-[#edf0e9] pt-4 text-xs leading-6 text-[#858b83]">
              Your local browser data may not be available if you change
              devices, browsers or clear your browser storage.
            </p>
          </div>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#64816a]">
              Good to know
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.045em] text-[#29392f] sm:text-5xl">
              A few things you might be wondering.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#737b73]">
              Some answers to help you understand what Mind Reliever offers
              and how to get started.
            </p>
          </div>

          <div className="divide-y divide-[#e9ebe5] border-y border-[#e9ebe5]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-semibold text-[#35463a] marker:hidden">
                  {faq.question}
                  <ChevronDown className="size-4 shrink-0 text-[#64816a] transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pr-8 pt-4 text-sm leading-7 text-[#737b73]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#315b47] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <div className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
            <Leaf className="size-5" />
          </div>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
            Whenever you are ready
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-[-0.04em] sm:text-5xl">
            You do not have to change everything today.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Begin with one small step. Take a breath, explore a lesson or
            simply give yourself a moment.
          </p>
          <Link
            to="/app"
            className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-white px-7 text-sm font-bold text-[#315b47] transition-all hover:-translate-y-0.5 hover:bg-[#f0f1e9]"
          >
            Enter Mind Reliever
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <footer className="bg-[#242f28] px-5 pb-8 pt-12 text-white/75 sm:px-8 sm:pt-14">
        <div className="mx-auto grid w-full max-w-7xl gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr] lg:px-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex size-10 items-center justify-center rounded-[14px] bg-[#52745c]">
                <Leaf className="size-5" />
              </span>
              <span className="font-display text-2xl font-semibold tracking-[-0.04em]">
                Mind Reliever
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              A little space to pause, reflect and explore everyday
              wellbeing, one small step at a time.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Explore
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <a href="#approach" className="transition-colors hover:text-white">Our approach</a>
              <a href="#programme" className="transition-colors hover:text-white">15-day programme</a>
              <a href="#tools" className="transition-colors hover:text-white">Wellbeing tools</a>
              <Link to="/app" className="transition-colors hover:text-white">Get started</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Information
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <Link to="/privacy" className="transition-colors hover:text-white">Privacy policy</Link>
              <Link to="/terms" className="transition-colors hover:text-white">Terms of use</Link>
              <Link to="/disclaimer" className="transition-colors hover:text-white">Disclaimer</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 pt-7 text-[11px] leading-6 text-white/40 sm:flex-row sm:items-center sm:justify-between lg:px-4">
          <p>© {new Date().getFullYear()} Mind Reliever. All rights reserved.</p>
          <p>Mind Reliever is a trading name of Leadsopedia Limited · Company No. 13145058</p>
        </div>
        <p className="mx-auto mt-5 w-full max-w-7xl text-[10px] leading-5 text-white/35 lg:px-4">
          Mind Reliever provides self-guided wellbeing information and
          exercises. It is not a substitute for professional medical advice,
          diagnosis or treatment.
        </p>
      </footer>
    </main>
  );
}
