
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  ChevronDown,
  Headphones,
  Leaf,
  Moon,
  Play,
  Sparkles,
  Wind,
  Waves,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const googlePlayUrl =
  "https://play.google.com/store/search?q=Mind%20Reliever&c=apps";

const appFeatures = [
  {
    number: "01",
    title: "Breathing practices",
    description:
      "Simple guided breathing exercises to help you pause and settle.",
    icon: Wind,
    colour: "bg-[#e5eee3]",
    iconColour: "text-[#527653]",
  },
  {
    number: "02",
    title: "Guided relaxation",
    description:
      "Make a little space to unwind with calming spoken exercises.",
    icon: Headphones,
    colour: "bg-[#eee8df]",
    iconColour: "text-[#98764f]",
  },
  {
    number: "03",
    title: "Ambient sounds",
    description:
      "Choose a sound and give yourself a quieter moment.",
    icon: Waves,
    colour: "bg-[#e5ebef]",
    iconColour: "text-[#597c91]",
  },
  {
    number: "04",
    title: "Everyday exercises",
    description:
      "Explore practical activities for confidence, sleep and overthinking.",
    icon: Sparkles,
    colour: "bg-[#eee8ef]",
    iconColour: "text-[#866a91]",
  },
];

const stages = [
  {
    days: "DAYS 01–05",
    title: "Understand where you are",
    description:
      "Start by noticing your thoughts, feelings and everyday patterns.",
    label: "Awareness",
    art: "stage-one",
  },
  {
    days: "DAYS 06–10",
    title: "Make room for calm",
    description:
      "Explore breathing, relaxation and ways to create moments of space.",
    label: "Relaxation",
    art: "stage-two",
  },
  {
    days: "DAYS 11–15",
    title: "Build helpful habits",
    description:
      "Discover practical ways to support confidence and everyday wellbeing.",
    label: "Moving forward",
    art: "stage-three",
  },
];

const faqs = [
  {
    question: "What is Mind Reliever?",
    answer:
      "Mind Reliever is an online wellbeing space with guided exercises, breathing practices, relaxation tools and a structured 15-day programme.",
  },
  {
    question: "How much time do I need?",
    answer:
      "You can choose activities to suit the time you have available. The aim is to make it easier to build small moments of wellbeing into everyday life.",
  },
  {
    question: "How does the 15-day programme work?",
    answer:
      "The programme is organised into three five-day stages. Each stage explores a different aspect of everyday wellbeing. You can work through it at your own pace.",
  },
  {
    question: "Can I use the exercises whenever I need them?",
    answer:
      "Yes. You can revisit the exercises and tools whenever you want. Choose an activity based on what feels useful at that moment.",
  },
  {
    question: "How much does Mind Reliever cost?",
    answer:
      "The three-day trial and subscription plans are being finalised. Available options and prices will be clearly displayed before you choose to subscribe.",
  },
  {
    question: "Is Mind Reliever a replacement for professional support?",
    answer:
      "No. Mind Reliever is intended for general wellbeing and self-reflection. It is not a medical service, a diagnostic tool or a substitute for professional mental health support.",
  },
];

function StoreButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={googlePlayUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-w-[178px] items-center gap-3 rounded-xl bg-[#1c3027] px-5 py-3.5 text-white transition hover:bg-[#315642]"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor">
          <path d="M3.7 2.7c-.4.4-.7 1-.7 1.8v15c0 .8.3 1.4.7 1.8l.1.1 8.4-9.3v-.2L3.8 2.6l-.1.1Z" />
          <path d="m15 15.2-2.8-3.1v-.2l2.8-3.1.1.1 3.4 1.9c1 .6 1 1.6 0 2.2L15.1 15l-.1.2Z" />
          <path d="m14.4 15.6-2.9-3.2-8 8.9c.4.4 1 .4 1.7 0l9.2-5.7Z" />
          <path d="m14.4 8.4-9.2-5.7c-.7-.4-1.3-.4-1.7 0l8 8.9 2.9-3.2Z" />
        </svg>
        <span className="text-left">
          <span className="block text-[9px] leading-3 text-white/70">
            ANDROID APP
          </span>
          <span className="block text-[14px] font-semibold leading-5">
            Google Play
          </span>
        </span>
        <ArrowUpRight size={14} className="ml-auto opacity-70" />
      </a>

      <div className="inline-flex min-w-[178px] items-center gap-3 rounded-xl border border-[#d9dfd6] bg-white px-5 py-3.5 text-[#526057]">
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor">
          <path d="M16.7 12.8c0-2 1.6-3 1.7-3.1a3.8 3.8 0 0 0-3-1.6c-1.3-.1-2.5.8-3.2.8s-1.7-.8-2.8-.8a4.1 4.1 0 0 0-3.5 2.1c-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.1 2.6 2 1 0 1.4-.7 2.7-.7s1.7.7 2.8.7 1.8-1 2.5-2a9 9 0 0 0 1.2-2.4 3.6 3.6 0 0 1-2.1-3.5ZM14.6 6.7a3.7 3.7 0 0 0 .9-2.7 3.8 3.8 0 0 0-2.5 1.3 3.5 3.5 0 0 0-.9 2.6 3.2 3.2 0 0 0 2.5-1.2Z" />
        </svg>
        <span className="text-left">
          <span className="block text-[9px] leading-3 text-[#929a92]">
            FOR IPHONE
          </span>
          <span className="block text-[14px] font-semibold leading-5">
            iOS coming soon
          </span>
        </span>
      </div>
    </div>
  );
}

function PhonePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div className="absolute -right-8 top-12 h-72 w-72 rounded-full bg-[#b7cba9]/40 blur-[80px]" />

      <div className="relative flex items-center justify-center gap-4 sm:gap-6">
        <div className="hidden w-[155px] rotate-[-8deg] overflow-hidden rounded-[24px] border-[5px] border-[#27352c] bg-[#f8f7f0] shadow-2xl sm:block">
          <div className="px-3 pb-4 pt-5">
            <div className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#83917d]">
              YOUR DAILY PRACTICE
            </div>
            <div className="mt-3 text-[15px] font-semibold leading-tight text-[#263c2e]">
              Take a moment to breathe.
            </div>
            <div className="mt-4 flex h-[135px] items-center justify-center overflow-hidden rounded-xl bg-[#dce7d5]">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#8ca98a]/60">
                <div className="absolute h-14 w-14 rounded-full bg-[#a6bd9c]/60" />
                <div className="relative h-8 w-8 rounded-full bg-[#779878]" />
              </div>
            </div>
            <div className="mt-4 text-[10px] font-semibold text-[#354b3b]">
              A breathing pause
            </div>
            <div className="mt-1 text-[8px] leading-4 text-[#859083]">
              A few quiet moments for yourself.
            </div>
            <div className="mt-4 rounded-full bg-[#294b38] py-2 text-center text-[8px] font-semibold text-white">
              Begin practice
            </div>
          </div>
        </div>

        <div className="relative w-[238px] rotate-[3deg] overflow-hidden rounded-[32px] border-[7px] border-[#26362c] bg-[#f8f7f0] shadow-[0_35px_80px_rgba(37,54,42,0.28)] sm:w-[260px]">
          <div className="absolute left-1/2 top-0 z-10 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-[#26362c]" />
          <div className="px-4 pb-5 pt-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#294b38] text-[#d5e4c9]">
                  <Leaf size={12} />
                </span>
                <span className="text-[10px] font-bold text-[#344a39]">
                  mindreliever
                </span>
              </div>
              <span className="text-[8px] text-[#8b9588]">Your space</span>
            </div>

            <div className="mt-6">
              <p className="text-[8px] font-semibold uppercase tracking-[1.4px] text-[#8a9887]">
                YOUR 15-DAY JOURNEY
              </p>
              <h3 className="mt-2 text-[21px] font-semibold leading-[1.12] tracking-[-0.8px] text-[#263b2d]">
                A little progress,
                <br />
                every day.
              </h3>
            </div>

            <div className="relative mt-4 h-[174px] overflow-hidden rounded-[16px] bg-[#d9e3d1]">
              <div className="absolute inset-0 bg-gradient-to-b from-[#e8e8d8] via-[#c5d5bf] to-[#8fa88b]" />
              <div className="absolute -left-8 bottom-0 h-24 w-64 rotate-[-12deg] rounded-[50%] bg-[#9fb398]" />
              <div className="absolute -right-12 bottom-[-22px] h-28 w-64 rotate-[10deg] rounded-[50%] bg-[#708e75]" />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#536f5b]/40 to-transparent" />
              <div className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/35 px-3 py-1.5 text-[8px] font-semibold text-[#405944] backdrop-blur-sm">
                DAY 04 OF 15
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-[16px] font-semibold tracking-tight">
                  Find your calm
                </p>
                <p className="mt-0.5 text-[8px] text-white/85">
                  A few minutes for you
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-[#354a38]">
                Explore your tools
              </span>
              <span className="text-[8px] text-[#8a9588]">View all</span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#e8eee4] p-3">
                <Wind size={17} className="text-[#547653]" />
                <p className="mt-3 text-[9px] font-semibold text-[#344a39]">
                  Breathing
                </p>
                <p className="mt-1 text-[7px] text-[#879283]">
                  Find your rhythm
                </p>
              </div>
              <div className="rounded-xl bg-[#eee9e1] p-3">
                <Moon size={17} className="text-[#947a59]" />
                <p className="mt-3 text-[9px] font-semibold text-[#344a39]">
                  Relaxation
                </p>
                <p className="mt-1 text-[7px] text-[#879283]">
                  Slow things down
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#e6e9df] bg-white p-3">
              <AudioLines size={16} className="text-[#66866a]" />
              <span className="text-[8px] font-semibold text-[#526452]">
                Listen to ambient sounds
              </span>
              <Play size={12} className="ml-auto text-[#66866a]" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 left-0 hidden rounded-xl border border-[#e9e7dc] bg-white px-4 py-3 shadow-xl sm:block">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8efe4] text-[#5c805d]">
            <Check size={15} />
          </span>
          <div>
            <p className="text-[10px] font-semibold text-[#334638]">
              Made for everyday life
            </p>
            <p className="mt-0.5 text-[9px] text-[#8a958a]">
              Small steps, at your pace
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StageArtwork({ type }: { type: string }) {
  return (
    <div
      className={`relative h-[190px] overflow-hidden ${
        type === "stage-one"
          ? "bg-[#e7e5d5]"
          : type === "stage-two"
            ? "bg-[#dce4df]"
            : "bg-[#e8e0d3]"
      }`}
    >
      {type === "stage-one" && (
        <>
          <div className="absolute -bottom-20 -left-10 h-48 w-[130%] rotate-[-8deg] rounded-[50%] bg-[#c2c6a8]" />
          <div className="absolute -bottom-24 -right-12 h-48 w-[110%] rotate-[9deg] rounded-[50%] bg-[#9eaf91]" />
          <div className="absolute -bottom-32 left-10 h-48 w-[110%] rotate-[-5deg] rounded-[50%] bg-[#788d76]" />
          <div className="absolute right-10 top-8 h-14 w-14 rounded-full bg-[#f4e8c9]/80 blur-[1px]" />
        </>
      )}
      {type === "stage-two" && (
        <>
          <div className="absolute -bottom-20 left-[-10%] h-56 w-[120%] rotate-[5deg] rounded-[50%] bg-[#aebeb1]" />
          <div className="absolute -bottom-28 right-[-15%] h-56 w-[110%] rotate-[-10deg] rounded-[50%] bg-[#7f9a8b]" />
          <div className="absolute bottom-[-140px] left-[15%] h-56 w-[110%] rounded-[50%] bg-[#617d70]" />
          <div className="absolute left-12 top-8 h-12 w-12 rounded-full bg-[#f2ead5]/80" />
          <div className="absolute right-10 top-10 h-20 w-20 rounded-full bg-white/20 blur-xl" />
        </>
      )}
      {type === "stage-three" && (
        <>
          <div className="absolute -bottom-24 left-[-15%] h-56 w-[130%] rotate-[-8deg] rounded-[50%] bg-[#c5b69d]" />
          <div className="absolute -bottom-28 right-[-15%] h-56 w-[120%] rotate-[8deg] rounded-[50%] bg-[#9b9d7e]" />
          <div className="absolute bottom-[-140px] left-[15%] h-56 w-[120%] rounded-[50%] bg-[#657966]" />
          <div className="absolute bottom-[58px] left-[52%] h-16 w-[3px] bg-[#495d49]" />
          <div className="absolute bottom-[102px] left-[calc(52%-16px)] h-0 w-0 border-b-[34px] border-l-[17px] border-r-[17px] border-b-[#526c53] border-l-transparent border-r-transparent" />
          <div className="absolute right-12 top-8 h-10 w-10 rounded-full bg-[#f1e3c6]/80" />
        </>
      )}
    </div>
  );
}

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f0] text-[#26362b]">
      {/* Navigation */}
      <header className="relative z-20 border-b border-[#e9e8df] bg-[#f8f7f0]/95">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#294b38] text-[#d5e4c9]">
              <Leaf size={19} />
            </span>
            <span className="text-[20px] font-semibold tracking-[-0.9px]">
              mindreliever
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#68766a] md:flex">
            <a href="#app" className="transition hover:text-[#294b38]">
              The app
            </a>
            <a
              href="#how-it-works"
              className="transition hover:text-[#294b38]"
            >
              How it works
            </a>
            <a href="#faqs" className="transition hover:text-[#294b38]">
              Questions
            </a>
          </nav>

          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-[#294b38] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#3b6148]"
          >
            Download
            <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f0efe5]">
        <div className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-[#dce4d2]/80 blur-[90px]" />
        <div className="pointer-events-none absolute -left-40 bottom-[-200px] h-[450px] w-[450px] rounded-full bg-[#e7dfce]/70 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-10 lg:py-24">
          <div className="relative z-10 max-w-[580px]">
            <div className="mb-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[2px] text-[#71846d]">
              <span className="h-px w-7 bg-[#8da087]" />
              A little space for yourself
            </div>

            <h1 className="text-[48px] font-medium leading-[1.04] tracking-[-2.8px] text-[#293b2e] sm:text-[62px] lg:text-[70px]">
              Feel better,
              <br />
              one <span className="font-serif italic text-[#668267]">small</span>
              <br />
              step at a time.
            </h1>

            <p className="mt-7 max-w-[440px] text-[15px] leading-7 text-[#69766b] sm:text-[16px] sm:leading-8">
              A guided space for everyday wellbeing. Explore practical
              exercises, calming audio and a 15-day journey to help you make
              time for yourself.
            </p>

            <div className="mt-9">
              <a
                href="#download"
                className="inline-flex items-center gap-3 rounded-full bg-[#294b38] px-7 py-4 text-[13px] font-semibold text-white shadow-lg shadow-[#294b38]/10 transition hover:-translate-y-0.5 hover:bg-[#3b6148]"
              >
                Download Mind Reliever
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] text-[#7c897d]">
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#6c8a6c]" />
                Practical daily tools
              </span>
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#6c8a6c]" />
                Your own pace
              </span>
            </div>
          </div>

          <div className="relative py-4 sm:py-8">
            <PhonePreview />
          </div>
        </div>
      </section>

      {/* App download strip */}
      <section id="download" className="scroll-mt-20 border-y border-[#e8e6dc] bg-[#fbfaf5] px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.7px] text-[#82907e]">
              Take Mind Reliever with you
            </p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.7px] text-[#2e4032]">
              Your space for everyday wellbeing.
            </h2>
          </div>
          <StoreButtons />
        </div>
      </section>

      {/* App features */}
      <section id="app" className="scroll-mt-20 bg-[#fbfaf5] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-[620px] text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#71866f]">
              Inside Mind Reliever
            </p>
            <h2 className="mt-5 text-[38px] font-medium leading-[1.12] tracking-[-1.8px] text-[#293b2e] sm:text-[50px]">
              A collection of tools
              <br />
              <span className="font-serif italic text-[#718b70]">
                for everyday life.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[480px] text-[14px] leading-7 text-[#788277]">
              Find something that feels right for you, whether you have a few
              minutes to pause or want to explore something more deeply.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {appFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.number} className="group">
                  <div
                    className={`relative flex h-[220px] items-center justify-center overflow-hidden rounded-[18px] ${feature.colour}`}
                  >
                    <div className="absolute h-36 w-36 rounded-full border border-current/10" />
                    <div className="absolute h-24 w-24 rounded-full border border-current/15" />
                    <div
                      className={`relative flex h-[68px] w-[68px] items-center justify-center rounded-[22px] bg-white/75 shadow-sm transition duration-300 group-hover:-translate-y-2 ${feature.iconColour}`}
                    >
                      <Icon size={29} strokeWidth={1.5} />
                    </div>
                    <span className="absolute bottom-4 left-5 text-[10px] font-semibold tracking-[1.5px] text-[#829083]">
                      {feature.number}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="absolute bottom-4 right-5 text-[#829083] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.4px] text-[#304234]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-6 text-[#7b877b]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial feature section */}
      <section className="overflow-hidden bg-[#e9eee5] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="relative overflow-hidden rounded-[24px] bg-[#d3dfcf] p-7 sm:p-10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8eadb] via-[#d0ddca] to-[#91a98e]" />
              <div className="absolute -bottom-20 -left-16 h-64 w-[130%] rotate-[-10deg] rounded-[50%] bg-[#a9bd9f]" />
              <div className="absolute -bottom-28 -right-16 h-64 w-[130%] rotate-[10deg] rounded-[50%] bg-[#789477]" />
              <div className="absolute bottom-[-170px] left-[10%] h-64 w-[120%] rounded-[50%] bg-[#526f59]" />
              <div className="absolute right-10 top-10 h-20 w-20 rounded-full bg-[#f3ead1]/80" />
              <div className="relative z-10 flex min-h-[310px] flex-col justify-between">
                <span className="w-fit rounded-full border border-white/40 bg-white/30 px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#405b43] backdrop-blur-sm">
                  Your 15-day journey
                </span>
                <div className="max-w-[270px]">
                  <p className="text-[11px] font-medium uppercase tracking-[1.7px] text-white/80">
                    One day at a time
                  </p>
                  <h3 className="mt-3 font-serif text-[38px] italic leading-[1.05] text-white sm:text-[44px]">
                    A little more
                    <br />
                    room to grow.
                  </h3>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-xl border border-[#e3e8df] bg-white px-5 py-4 shadow-lg sm:-right-6">
              <p className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#839080]">
                A guided programme
              </p>
              <p className="mt-1 text-[19px] font-semibold text-[#334936]">
                15 days
              </p>
            </div>
          </div>

          <div className="max-w-[500px]">
            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#71866f]">
              A journey at your pace
            </p>
            <h2 className="mt-5 text-[39px] font-medium leading-[1.12] tracking-[-1.7px] text-[#293b2e] sm:text-[50px]">
              Not about doing
              <br />
              everything.
              <br />
              <span className="font-serif italic text-[#718b70]">
                Just starting.
              </span>
            </h2>
            <p className="mt-6 text-[14px] leading-7 text-[#69786b]">
              The 15-day programme gives you a gentle structure to explore
              different areas of everyday wellbeing. Each stage builds on the
              last, with practical ideas and activities along the way.
            </p>
            <a
              href="#how-it-works"
              className="mt-8 inline-flex items-center gap-2 text-[13px] font-semibold text-[#385d40] transition hover:gap-3"
            >
              Explore the 15-day journey
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 15-day stages */}
      <section id="how-it-works" className="scroll-mt-20 bg-[#fbfaf5] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#71866f]">
                How the 15 days work
              </p>
              <h2 className="mt-5 text-[38px] font-medium leading-[1.12] tracking-[-1.8px] text-[#293b2e] sm:text-[50px]">
                Three stages.
                <br />
                <span className="font-serif italic text-[#718b70]">
                  One step at a time.
                </span>
              </h2>
            </div>
            <p className="max-w-[350px] text-[13px] leading-7 text-[#788277]">
              A simple structure to help you explore, practise and develop
              useful habits without rushing the process.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {stages.map((stage, index) => (
              <article key={stage.days} className="group">
                <div className="overflow-hidden rounded-[18px]">
                  <StageArtwork type={stage.art} />
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[1.5px] text-[#81907f]">
                    {stage.days}
                  </span>
                  <span className="rounded-full bg-[#edf1e8] px-3 py-1.5 text-[9px] font-semibold text-[#6d806a]">
                    {stage.label}
                  </span>
                </div>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.6px] text-[#2d4031]">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[330px] text-[12px] leading-6 text-[#7b877b]">
                  {stage.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* A note about the product */}
      <section className="bg-[#e9e5d9] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto flex h-[250px] w-full max-w-[350px] items-center justify-center overflow-hidden rounded-[20px] bg-[#d2d8c7]">
            <div className="absolute h-48 w-48 rounded-full border border-white/40" />
            <div className="absolute h-36 w-36 rounded-full border border-white/50" />
            <div className="absolute h-24 w-24 rounded-full bg-[#a6b99e]/60" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#6f8c70] text-white shadow-lg">
              <Leaf size={27} strokeWidth={1.5} />
            </div>
          </div>
          <div className="max-w-[590px]">
            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#71866f]">
              A more considered approach
            </p>
            <h2 className="mt-5 text-[36px] font-medium leading-[1.15] tracking-[-1.5px] text-[#293b2e] sm:text-[46px]">
              Wellbeing doesn't
              <br />
              have to be complicated.
            </h2>
            <p className="mt-6 text-[14px] leading-7 text-[#6e796d]">
              Mind Reliever brings together guided practices and practical
              activities in one place. The idea is simple: make it easier to
              take a little time for yourself, find something useful and return
              to it whenever you need.
            </p>
            <p className="mt-4 text-[14px] leading-7 text-[#6e796d]">
              No pressure to do everything. No need to get it perfect. Just
              useful tools you can explore at your own pace.
            </p>
          </div>
        </div>
      </section>

      {/* Final download */}
      <section className="bg-[#fbfaf5] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl rounded-[24px] bg-[#294b38] px-7 py-16 text-center text-white sm:px-12 sm:py-20">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#d5e4c9]">
            <Leaf size={22} />
          </span>
          <p className="mt-7 text-[10px] font-semibold uppercase tracking-[2px] text-[#c4d5bd]">
            Your next step starts here
          </p>
          <h2 className="mt-4 text-[37px] font-medium leading-[1.12] tracking-[-1.7px] sm:text-[50px]">
            Make a little room
            <br />
            <span className="font-serif italic text-[#d2e3c4]">
              for yourself.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-[13px] leading-7 text-[#d0ddd0]">
            Explore Mind Reliever and find practical ways to make time for your
            everyday wellbeing.
          </p>
          <div className="mt-9 flex justify-center">
            <StoreButtons />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-20 bg-[#f0efe7] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#71866f]">
              Questions
            </p>
            <h2 className="mt-5 text-[39px] font-medium leading-[1.12] tracking-[-1.7px] text-[#293b2e] sm:text-[48px]">
              A few things
              <br />
              you might
              <br />
              be wondering.
            </h2>
            <p className="mt-5 max-w-[300px] text-[13px] leading-6 text-[#788277]">
              If you have another question, we'd be happy to hear from you.
            </p>
            <a
              href="mailto:hello@mind-reliever.com"
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold text-[#456b4c]"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="divide-y divide-[#dfe2d8] border-t border-[#dfe2d8]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-[14px] font-semibold text-[#354839] marker:hidden">
                  {faq.question}
                  <ChevronDown
                    size={17}
                    className="shrink-0 text-[#81907f] transition group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-[620px] pt-4 text-[13px] leading-7 text-[#748074]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e6e5dc] bg-[#fbfaf5] px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
            <div>
              <Link to="/" className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#294b38] text-[#d5e4c9]">
                  <Leaf size={16} />
                </span>
                <span className="text-[18px] font-semibold tracking-[-0.7px] text-[#293b2e]">
                  mindreliever
                </span>
              </Link>
              <p className="mt-3 max-w-[300px] text-[11px] leading-5 text-[#899286]">
                A little space to pause, reflect and support your everyday
                wellbeing.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-[11px] font-medium text-[#758174]">
              <a href="#app" className="hover:text-[#315c43]">
                The app
              </a>
              <a href="#how-it-works" className="hover:text-[#315c43]">
                How it works
              </a>
              <a href="#download" className="hover:text-[#315c43]">
                Download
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

          <div className="mt-9 flex flex-col gap-2 border-t border-[#e9e8df] pt-6 text-[10px] leading-5 text-[#969d91] sm:flex-row sm:items-center sm:justify-between">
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

