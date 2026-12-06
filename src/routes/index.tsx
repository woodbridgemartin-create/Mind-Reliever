
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  ChevronDown,
  CirclePlay,
  Compass,
  Headphones,
  Heart,
  Leaf,
  Moon,
  Sparkles,
  Waves,
  Wind,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const features = [
  {
    number: "01",
    icon: Compass,
    title: "Find your focus",
    description:
      "Understand what's on your mind and explore simple ways to approach everyday challenges.",
    className: "bg-[#eef2ff]",
    iconClass: "bg-[#dfe5ff] text-[#5264c9]",
  },
  {
    number: "02",
    icon: Wind,
    title: "Make space to breathe",
    description:
      "Use guided breathing and relaxation exercises to give yourself a moment to pause.",
    className: "bg-[#eaf5ef]",
    iconClass: "bg-[#d6ebdd] text-[#347b57]",
  },
  {
    number: "03",
    icon: Zap,
    title: "Build small habits",
    description:
      "Discover practical activities you can bring into your day, at a pace that feels right.",
    className: "bg-[#f8f0e5]",
    iconClass: "bg-[#f0e2cb] text-[#a16e32]",
  },
];

const programme = [
  ["01–03", "Start with awareness", "Understand your thoughts and feelings"],
  ["04–06", "Find your calm", "Explore breathing and relaxation"],
  ["07–09", "Build confidence", "Practise a more positive perspective"],
  ["10–12", "Change your patterns", "Work with overthinking and focus"],
  ["13–15", "Move forward", "Bring useful habits into everyday life"],
];

const faqs = [
  {
    question: "What is Mind Reliever?",
    answer:
      "Mind Reliever is an online wellbeing space with guided exercises, breathing practices, relaxation tools and a structured programme to help you make time for yourself.",
  },
  {
    question: "Who is it for?",
    answer:
      "It's for adults looking for practical ways to support everyday wellbeing, develop helpful habits and make a little more space for themselves.",
  },
  {
    question: "How does the 15-day programme work?",
    answer:
      "The programme introduces a series of themes and activities over 15 days. You can work through it at your own pace and revisit exercises whenever you want.",
  },
  {
    question: "Can I use the exercises whenever I need them?",
    answer:
      "Yes. The tools and exercises are designed to be revisited. You can choose an activity based on what you feel would be useful at that moment.",
  },
  {
    question: "How much does Mind Reliever cost?",
    answer:
      "Trial arrangements and subscription plans are being finalised. The available options and prices will be clearly displayed before you choose to subscribe.",
  },
  {
    question: "Is Mind Reliever a replacement for professional support?",
    answer:
      "No. Mind Reliever is designed for general wellbeing and self-reflection. It is not a medical service, a diagnostic tool or a substitute for professional mental health support.",
  },
];

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fafbf9] text-[#18231f]">
      {/* Header */}
      <header className="relative z-20 border-b border-black/[0.05] bg-[#fafbf9]/95">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#193b31] text-[#c6f29b]">
              <Leaf size={19} strokeWidth={2.2} />
            </span>
            <span className="text-[20px] font-bold tracking-[-0.8px]">
              mind<span className="text-[#4e886b]">reliever</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#65716b] md:flex">
            <a href="#features" className="transition hover:text-[#193b31]">
              What you can do
            </a>
            <a href="#programme" className="transition hover:text-[#193b31]">
              The programme
            </a>
            <a href="#how-it-works" className="transition hover:text-[#193b31]">
              How it works
            </a>
            <a href="#faqs" className="transition hover:text-[#193b31]">
              FAQs
            </a>
          </nav>

          <Link
            to="/auth"
            className="group inline-flex items-center gap-2 rounded-full bg-[#193b31] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#285442]"
          >
            Get started
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-[#101d23] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-64 h-[650px] w-[650px] rounded-full bg-[#4a9c72]/20 blur-[120px]" />
          <div className="absolute -bottom-64 left-[20%] h-[500px] w-[500px] rounded-full bg-[#416d83]/20 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.09]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",
              backgroundSize: "54px 54px",
              maskImage:
                "linear-gradient(to bottom, black, transparent 90%)",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-10 lg:py-28">
          <div className="relative z-10 max-w-[570px]">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#c8e9ce]">
              <Sparkles size={13} />
              A little space for yourself
            </div>

            <h1 className="text-[48px] font-semibold leading-[1.06] tracking-[-2.8px] sm:text-[62px] lg:text-[68px]">
              Make space
              <br />
              for a <span className="text-[#b9e994]">clearer</span>
              <br />
              mind.
            </h1>

            <p className="mt-7 max-w-[470px] text-[16px] leading-8 text-[#b7c4c2] sm:text-[17px]">
              Everyday life can feel like a lot. Mind Reliever gives you
              practical tools, guided exercises and a little time to focus on
              your wellbeing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/auth"
                className="group inline-flex items-center gap-3 rounded-full bg-[#c3ef9e] px-7 py-4 text-[14px] font-bold text-[#183327] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#d2f5b4]"
              >
                Explore Mind Reliever
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-3 py-3 text-[13px] font-medium text-white/75 transition hover:text-white"
              >
                Discover what’s inside
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-7 text-[12px] text-[#a9b9b4]">
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#b9e994]" />
                Go at your own pace
              </span>
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#b9e994]" />
                Practical everyday tools
              </span>
            </div>
          </div>

          {/* Desktop-style product preview */}
          <div className="relative mx-auto w-full max-w-[610px] lg:ml-auto">
            <div className="absolute -inset-8 rounded-[40px] bg-[#78bd8d]/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-[#f7f9f6] shadow-[0_35px_100px_rgba(0,0,0,0.35)]">
              <div className="flex h-11 items-center justify-between border-b border-[#e8ece8] bg-white px-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ed8e82]" />
                  <span className="h-2 w-2 rounded-full bg-[#e9c36d]" />
                  <span className="h-2 w-2 rounded-full bg-[#83bd91]" />
                </div>
                <span className="text-[10px] font-medium tracking-wide text-[#9aa49e]">
                  MIND RELIEVER
                </span>
                <div className="h-5 w-12 rounded-full bg-[#f0f3ef]" />
              </div>

              <div className="grid min-h-[365px] grid-cols-[116px_1fr] sm:grid-cols-[145px_1fr]">
                <aside className="border-r border-[#e9eee9] bg-[#f0f4ef] px-3 py-5 sm:px-4">
                  <div className="mb-8 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#244c3a] text-[#c8efaa]">
                      <Leaf size={14} />
                    </span>
                    <span className="hidden text-[11px] font-bold text-[#294237] sm:block">
                      Your space
                    </span>
                  </div>
                  <div className="space-y-2 text-[10px] font-medium text-[#718077]">
                    <div className="flex items-center gap-2 rounded-lg bg-white px-2 py-2.5 text-[#315d45] shadow-sm">
                      <Compass size={13} />
                      <span className="hidden sm:inline">Overview</span>
                    </div>
                    <div className="flex items-center gap-2 px-2 py-2">
                      <Waves size={13} />
                      <span className="hidden sm:inline">Exercises</span>
                    </div>
                    <div className="flex items-center gap-2 px-2 py-2">
                      <Headphones size={13} />
                      <span className="hidden sm:inline">Relaxation</span>
                    </div>
                    <div className="flex items-center gap-2 px-2 py-2">
                      <Heart size={13} />
                      <span className="hidden sm:inline">Wellbeing</span>
                    </div>
                  </div>
                  <div className="mt-10 hidden rounded-xl bg-[#e4eee4] p-3 sm:block">
                    <Sparkles size={15} className="mb-2 text-[#568263]" />
                    <p className="text-[10px] font-semibold text-[#365d43]">
                      Small steps count.
                    </p>
                    <p className="mt-1 text-[9px] leading-4 text-[#71877a]">
                      Take things one day at a time.
                    </p>
                  </div>
                </aside>

                <div className="min-w-0 px-4 py-5 sm:px-6 sm:py-6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8b9a8f]">
                        YOUR WELLBEING SPACE
                      </p>
                      <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.8px] text-[#20382c] sm:text-[24px]">
                        A moment for you.
                      </h2>
                      <p className="mt-1 text-[10px] text-[#859188] sm:text-[11px]">
                        Choose where you would like to begin.
                      </p>
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e4eee5] text-[#52765d]">
                      <Leaf size={15} />
                    </div>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-xl bg-[#1d4434] p-4 text-white sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#c0dfc5]">
                        YOUR 15-DAY JOURNEY
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-1 text-[8px] text-[#d6ebd9]">
                        Your pace
                      </span>
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[17px] font-semibold tracking-tight sm:text-[20px]">
                          One step at a time
                        </p>
                        <p className="mt-1 text-[10px] text-[#c2d8c8]">
                          Explore practical ways to support your wellbeing.
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
                        <ArrowUpRight size={17} />
                      </div>
                    </div>
                    <div className="mt-5 flex gap-1">
                      {Array.from({ length: 15 }).map((_, index) => (
                        <div
                          key={index}
                          className={`h-1.5 flex-1 rounded-full ${
                            index < 5 ? "bg-[#c5ec9e]" : "bg-white/20"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-right text-[9px] text-[#c2d8c8]">
                      A guided programme
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-[12px] font-semibold text-[#304438]">
                      Explore your tools
                    </p>
                    <span className="text-[9px] text-[#8b988f]">
                      Choose what feels right
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-[#e9eee8] bg-white p-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e8f1e7] text-[#568267]">
                        <Wind size={15} />
                      </div>
                      <p className="mt-3 text-[11px] font-semibold text-[#34483b]">
                        Breathing
                      </p>
                      <p className="mt-1 text-[9px] text-[#89958c]">
                        Take a pause
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#e9eee8] bg-white p-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f2eaf5] text-[#8c679b]">
                        <Moon size={15} />
                      </div>
                      <p className="mt-3 text-[11px] font-semibold text-[#34483b]">
                        Relaxation
                      </p>
                      <p className="mt-1 text-[9px] text-[#89958c]">
                        Unwind and reset
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#e9eee8] bg-white p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f7eee0] text-[#a17b42]">
                      <AudioLines size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold text-[#34483b]">
                        Ambient sounds
                      </p>
                      <p className="mt-0.5 text-[9px] text-[#89958c]">
                        Find a quieter moment
                      </p>
                    </div>
                    <CirclePlay size={19} className="text-[#61836c]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f3e7] text-[#4f805c]">
                <Heart size={17} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#284233]">
                  Your wellbeing, your pace
                </p>
                <p className="mt-0.5 text-[9px] text-[#87938b]">
                  A space to come back to
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="border-b border-[#e9eee8] bg-white">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-9 sm:grid-cols-3 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4eb] text-[#548164]">
              <Wind size={17} />
            </span>
            <span className="text-[13px] font-medium text-[#526159]">
              Practical exercises
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0edf8] text-[#8170a8]">
              <Headphones size={17} />
            </span>
            <span className="text-[13px] font-medium text-[#526159]">
              Guided audio and relaxation
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f8f0e5] text-[#a47d48]">
              <Heart size={17} />
            </span>
            <span className="text-[13px] font-medium text-[#526159]">
              A programme at your pace
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 bg-[#fafbf9] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-[600px]">
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#63876d]">
              A more thoughtful approach
            </p>
            <h2 className="mt-5 text-[36px] font-semibold leading-[1.12] tracking-[-1.8px] text-[#1d3026] sm:text-[48px]">
              Useful tools for the
              <br className="hidden sm:block" /> moments that matter.
            </h2>
            <p className="mt-5 max-w-[490px] text-[15px] leading-7 text-[#748078]">
              Not another thing to keep up with. Just a collection of practical
              ways to pause, reflect and take a positive step.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`${feature.className} group relative min-h-[270px] overflow-hidden rounded-[22px] p-7 transition duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[1px] text-[#819087]">
                      {feature.number}
                    </span>
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${feature.iconClass}`}
                    >
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3 className="mt-12 text-[21px] font-semibold tracking-[-0.6px] text-[#25382e]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-[290px] text-[13px] leading-6 text-[#718078]">
                    {feature.description}
                  </p>
                  <ArrowUpRight
                    size={19}
                    className="absolute bottom-7 right-7 text-[#819087] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-[#edf3ed] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#63876d]">
              Simple by design
            </p>
            <h2 className="mt-5 text-[38px] font-semibold leading-[1.12] tracking-[-1.8px] text-[#1d3026] sm:text-[48px]">
              Start wherever
              <br />
              you are.
            </h2>
            <p className="mt-6 max-w-[420px] text-[14px] leading-7 text-[#748078]">
              There is no perfect starting point. Explore the tools, try an
              exercise or follow the programme. You decide what works for you.
            </p>
            <Link
              to="/auth"
              className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold text-[#315c43] transition hover:gap-3"
            >
              Find your starting point
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-3">
            {[
              {
                n: "01",
                title: "Take a moment",
                text: "Check in with yourself and think about what you need today.",
                icon: Compass,
              },
              {
                n: "02",
                title: "Choose a tool",
                text: "Explore breathing, relaxation and practical guided exercises.",
                icon: Waves,
              },
              {
                n: "03",
                title: "Build your own rhythm",
                text: "Return to the activities you find useful and move at your own pace.",
                icon: Heart,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.n}
                  className="flex items-start gap-5 rounded-2xl border border-[#dfe8df] bg-white/80 p-5 sm:items-center sm:p-6"
                >
                  <span className="pt-1 text-[12px] font-bold tracking-wider text-[#8ba18e] sm:pt-0">
                    {item.n}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8f0e7] text-[#588064]">
                    <Icon size={19} />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-[15px] font-semibold text-[#2b4033]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-5 text-[#7b887f]">
                      {item.text}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="mt-1 hidden text-[#8ba18e] sm:block"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-20 bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#63876d]">
                A guided journey
              </p>
              <h2 className="mt-5 text-[38px] font-semibold leading-[1.12] tracking-[-1.8px] text-[#1d3026] sm:text-[48px]">
                Fifteen days.
                <br />
                Small steps.
                <br />
                Your pace.
              </h2>
              <p className="mt-6 max-w-[410px] text-[14px] leading-7 text-[#748078]">
                A structured programme exploring different aspects of
                everyday wellbeing, with practical activities along the way.
              </p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#edf4eb] px-4 py-2.5 text-[11px] font-semibold text-[#52765d]">
                <Sparkles size={14} />
                15-day guided programme
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-[#e9eee8] bg-[#fafbf9]">
              {programme.map((item, index) => (
                <div
                  key={item[0]}
                  className={`flex items-center gap-4 px-5 py-5 sm:gap-6 sm:px-7 ${
                    index !== programme.length - 1
                      ? "border-b border-[#e9eee8]"
                      : ""
                  }`}
                >
                  <span className="flex h-11 w-[58px] shrink-0 items-center justify-center rounded-xl bg-[#eaf2e9] text-[11px] font-bold tracking-wide text-[#52765d]">
                    {item[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold text-[#2d4034]">
                      {item[1]}
                    </h3>
                    <p className="mt-1 text-[11px] leading-5 text-[#859087]">
                      {item[2]}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#9aa99d]"
                  />
                </div>
              ))}
              <div className="border-t border-[#e9eee8] bg-[#f0f5ef] px-5 py-4 text-center text-[11px] font-medium text-[#6c8171] sm:px-7">
                Move through the programme in a way that suits you.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[26px] bg-[#183b2d] px-7 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#a9dc8a]/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-[#5c9a83]/20 blur-[90px]" />
          <div className="relative mx-auto max-w-[620px]">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#c7eda6]">
              <Leaf size={22} />
            </span>
            <h2 className="mt-7 text-[36px] font-semibold leading-[1.12] tracking-[-1.6px] sm:text-[48px]">
              A little time for
              <br />
              <span className="text-[#c4ec9f]">a better headspace.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[440px] text-[14px] leading-7 text-[#c1d2c7]">
              Explore the tools and activities designed to help you make
              wellbeing part of everyday life.
            </p>
            <Link
              to="/auth"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c3ef9e] px-7 py-4 text-[13px] font-bold text-[#183327] transition hover:-translate-y-0.5 hover:bg-[#d2f5b4]"
            >
              Get started
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-20 bg-[#fafbf9] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#63876d]">
              Good to know
            </p>
            <h2 className="mt-5 text-[38px] font-semibold leading-[1.12] tracking-[-1.8px] text-[#1d3026] sm:text-[46px]">
              A few things
              <br />
              you might
              <br />
              be wondering.
            </h2>
            <p className="mt-5 text-[13px] leading-6 text-[#7b887f]">
              Can't find what you need? Get in touch and we'll be happy to help.
            </p>
            <a
              href="mailto:hello@mind-reliever.com"
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold text-[#426d51]"
            >
              Contact us
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="divide-y divide-[#e6ebe5] border-t border-[#e6ebe5]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-[14px] font-semibold text-[#304438] marker:hidden">
                  {faq.question}
                  <ChevronDown
                    size={17}
                    className="shrink-0 text-[#829188] transition group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-[600px] pt-4 text-[13px] leading-7 text-[#7a877e]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e7ece6] bg-white px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
            <div>
              <Link to="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#193b31] text-[#c6f29b]">
                  <Leaf size={16} />
                </span>
                <span className="text-[18px] font-bold tracking-[-0.7px]">
                  mind<span className="text-[#4e886b]">reliever</span>
                </span>
              </Link>
              <p className="mt-3 max-w-[300px] text-[11px] leading-5 text-[#8a958d]">
                A little space to pause, reflect and support your everyday
                wellbeing.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-[11px] font-medium text-[#758178]">
              <Link to="/auth" className="hover:text-[#315c43]">
                Get started
              </Link>
              <a href="#features" className="hover:text-[#315c43]">
                What you can do
              </a>
              <Link to="/contact" className="hover:text-[#315c43]">
                Contact
              </Link>
              <Link to="/privacy" className="hover:text-[#315c43]">
                Privacy
              </Link>
              <Link to="/terms" className="hover:text-[#315c43]">
                Terms
              </Link>
              <Link to="/disclaimer" className="hover:text-[#315c43]">
                Disclaimer
              </Link>
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-2 border-t border-[#edf0ec] pt-6 text-[10px] leading-5 text-[#9aa39c] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Mind Reliever. All rights reserved.
            </p>
            <p>
              Mind Reliever is a trading name of Leadsopedia Limited · Company
              No. 13145058
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

