import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  ChevronDown,
  Headphones,
  Instagram,
  Moon,
  Play,
  Sparkles,
  Waves,
  Wind,
  Youtube,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const googlePlayUrl =
  "https://play.google.com/store/search?q=Mind%20Reliever&c=apps";

const features = [
  {
    number: "01",
    title: "Breathing practices",
    description:
      "Simple guided breathing exercises to help you pause, reset and find a more comfortable rhythm.",
    icon: Wind,
    detail: "BREATHE",
  },
  {
    number: "02",
    title: "Guided relaxation",
    description:
      "Spoken exercises to help you slow down, release tension and make room for a quieter moment.",
    icon: Headphones,
    detail: "UNWIND",
  },
  {
    number: "03",
    title: "Ambient sounds",
    description:
      "A selection of calming sounds to accompany a break, a quiet evening or a moment to yourself.",
    icon: Waves,
    detail: "LISTEN",
  },
  {
    number: "04",
    title: "Everyday exercises",
    description:
      "Explore practical activities around confidence, sleep, overthinking and everyday wellbeing.",
    icon: Sparkles,
    detail: "EXPLORE",
  },
];

const stages = [
  {
    days: "30 DAYS",
    title: "Build your foundations.",
    description:
      "A practical introduction to understanding yourself and supporting your everyday wellbeing. Across 30 structured lessons, explore stress, worry, emotional awareness, personal triggers, breathing, relaxation, sleep, confidence and healthy routines. You will also look at boundaries, self-compassion, communication, supportive relationships and ways to respond when everyday life becomes difficult.",
    focus:
      "Start by understanding your thoughts, feelings and personal needs. Then explore practical ways to manage everyday pressure, develop helpful habits and respond more thoughtfully to challenges.",
    suitable:
      "A good starting point if you are new to structured wellbeing activities, want to explore a broad range of practical topics or would prefer a shorter, focused journey.",
    benefits:
      "Build greater awareness of your personal patterns, discover techniques you can return to, explore more supportive everyday habits and begin creating a personal wellbeing toolkit.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    theme: "Getting started",
    number: "01",
  },
  {
    days: "90 DAYS",
    title: "Develop skills for everyday life.",
    description:
      "A more in-depth journey organised into three stages. The first 30 days help you understand your wellbeing, personal triggers, emotional needs, values and the influences on your everyday life. The next 30 days focus on developing practical skills, including emotional regulation, managing unhelpful thoughts, communication, boundaries, problem-solving and resilience. The final 30 days help you apply what you have explored to everyday responsibilities, relationships, pressure and unexpected challenges.",
    focus:
      "Move from awareness to practical skills and then to applying those skills in real-life situations. There is time to revisit ideas, reflect on your experiences and explore how different techniques may work for you.",
    suitable:
      "A good choice if you want more time to understand your patterns, practise a wider range of skills and explore how to use them in different areas of everyday life.",
    benefits:
      "Develop a clearer understanding of what affects your wellbeing, practise more considered responses to difficult situations, strengthen communication and boundaries, and build a collection of approaches to draw on when life becomes demanding.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    theme: "Developing lasting skills",
    number: "02",
  },
  {
    days: "365 DAYS",
    title: "A year of personal growth.",
    description:
      "A year-long journey with 365 daily lessons organised around twelve monthly themes. Begin with self-awareness and understanding your thoughts and emotions. Move through daily foundations, confidence, relationships, resilience, purpose, boundaries, adaptability and compassion. Later months focus on sustaining progress, recognising early signs of overload, maintaining supportive routines and bringing your learning together into a personal plan for the future.",
    focus:
      "Take a longer-term approach to wellbeing through monthly themes, daily learning, practical exercises and regular reflection. Each month explores a different area of life, helping you consider how your needs, priorities and experiences connect.",
    suitable:
      "A good choice if you prefer a longer, structured journey with plenty of time for reflection, gradual development and revisiting what matters to you throughout the year.",
    benefits:
      "Explore a wide range of personal development topics, build a deeper understanding of your needs and values, practise skills for handling change and pressure, and create a flexible wellbeing approach that you can continue beyond the programme.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    theme: "Long-term wellbeing",
    number: "03",
  },
];

const faqs = [
  {
    question: "What is Mind Reliever?",
    answer:
      "Mind Reliever is an online wellbeing space with guided exercises, breathing practices, relaxation tools, ambient sounds and three structured wellbeing programmes lasting 30, 90 and 365 days. It is designed to help you make time for yourself, explore practical techniques and focus on your everyday wellbeing at your own pace.",
  },
  {
    question: "What is the difference between the three programmes?",
    answer:
      "The 30-day programme provides a shorter introduction to everyday wellbeing, covering topics such as stress, emotional awareness, breathing, relaxation, sleep, confidence and healthy routines. The 90-day programme takes a deeper approach, moving through awareness and understanding, developing practical skills, and applying those skills to everyday life. The 365-day programme is a year-long journey organised around twelve monthly themes, covering areas such as self-awareness, emotional skills, daily foundations, confidence, resilience, purpose, relationships, boundaries, adaptability and sustaining progress. Each is a separate programme with its own progress.",
  },
  {
    question: "Which programme should I choose?",
    answer:
      "There is no single right choice. If you would prefer a shorter introduction and a practical starting point, the 30-day programme may suit you. If you want more time to understand your patterns, practise skills and apply them to everyday situations, consider the 90-day programme. If you like the idea of a longer journey with a different wellbeing theme each month, the 365-day programme may be right for you. Choose the option that feels manageable and appropriate for your circumstances.",
  },
  {
    question: "What will I explore in the 30-day programme?",
    answer:
      "The 30-day programme starts with understanding stress, worry, personal triggers and emotional awareness. You will explore breathing and relaxation techniques, overthinking, sleep habits, confidence, uncertainty and healthy routines. Later lessons cover personal needs, boundaries, self-compassion, frustration, communication, supportive relationships and resilience. The final lessons bring these ideas together into a personal collection of practical approaches and a plan for continuing.",
  },
  {
    question: "What will I explore in the 90-day programme?",
    answer:
      "The 90-day programme is divided into three stages. Days 1–30 focus on awareness and understanding, helping you explore your personal stress patterns, emotional needs, thinking habits, values, relationships and wider circumstances. Days 31–60 focus on developing lasting skills, including emotional regulation, communication, boundaries, problem-solving, flexibility, resilience and self-trust. Days 61–90 focus on applying your learning to everyday life, including busy days, responsibilities, relationships, family pressures and unexpected setbacks.",
  },
  {
    question: "What will I explore in the 365-day programme?",
    answer:
      "The 365-day programme is organised around twelve monthly themes. It begins with knowing yourself and understanding thoughts and emotions, followed by building steadier daily foundations and developing confidence and self-trust. Later themes explore relationships, resilience, problem-solving, purpose, values, boundaries, self-care, adaptability, compassion and belonging. The final months focus on sustaining progress, preventing overload, reviewing what you have learned and creating a personal plan for your next chapter.",
  },
  {
    question: "What could I gain from the programmes?",
    answer:
      "The programmes give you opportunities to develop greater self-awareness, understand personal patterns, explore practical ways of responding to pressure, strengthen everyday routines and reflect on your needs and priorities. Depending on the topics you explore, you may also practise communication, boundaries, problem-solving, self-compassion and ways of responding to change. Everyone's experience is different, and the programmes do not promise specific outcomes.",
  },
  {
    question: "Do I have to complete a programme every day?",
    answer:
      "The programmes are designed as structured journeys, but there is no need to put yourself under unnecessary pressure. You can work through the available material at a pace that feels manageable. Everyday life can be busy, and taking a little time when you can is more important than feeling you have to rush.",
  },
  {
    question: "Can I use the exercises outside my programme?",
    answer:
      "Yes. Mind Reliever also includes wellbeing tools such as breathing practices, guided relaxation, ambient sounds and everyday exercises. You can explore these tools and return to activities whenever you want, rather than treating the programme as the only part of the app.",
  },
  {
    question: "Is my progress saved?",
    answer:
      "Your programme progress is saved separately for each programme. This means your progress in one journey is kept separate from the others, rather than being combined into a single set of completed days. Your reflections and other wellbeing activity can also form part of your saved account information.",
  },
  {
    question: "Can I change to a different programme?",
    answer:
      "You can select a different programme journey in the app. Each programme has its own progress, so changing your active programme does not mean that the progress recorded in another programme becomes part of the new one. You can return to your other programme and continue from its saved progress.",
  },
  {
    question: "How much time do I need?",
    answer:
      "The time you need will depend on the activity you choose. Some tools and exercises are designed to fit into a short break, while programme lessons and reflections may take longer. You can choose activities to suit the time you have available and work through your programme at a comfortable pace.",
  },
  {
    question: "How much does Mind Reliever cost?",
    answer:
      "Mind Reliever offers a three-day free trial, followed by a choice of subscription plans. Full pricing and plan details will be displayed clearly before you decide to subscribe.",
  },
  {
    question: "Do I need a subscription to use Mind Reliever?",
    answer:
      "Some tools and features are available to explore, while access to the full programme experience and certain recorded audio is part of the subscription offering. The available plans and their terms are shown before you subscribe.",
  },
  {
    question: "Is Mind Reliever available on iPhone?",
    answer:
      "The Android app is available through Google Play. The iOS version is currently shown as coming soon. You can check back for updates as availability develops.",
  },
  {
    question: "Can I use Mind Reliever on my own schedule?",
    answer:
      "Yes. Mind Reliever is intended to fit around everyday life. You can choose when to explore the tools and work through your programme without needing to follow someone else's timetable.",
  },
  {
    question: "Is Mind Reliever a replacement for professional support?",
    answer:
      "No. Mind Reliever is intended for general wellbeing and self-reflection. It is not a medical service, a diagnostic tool or a substitute for professional mental health support. If you are concerned about your mental health, please consider speaking to a suitably qualified health professional.",
  },
];

function StoreButtons({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={googlePlayUrl}
        target="_blank"
        rel="noreferrer"
        className={`group inline-flex items-center gap-3 rounded-full px-6 py-4 transition duration-300 hover:-translate-y-1 ${
          light
            ? "bg-white text-[#17251f] hover:bg-[#e9eee8]"
            : "bg-[#17251f] text-white hover:bg-[#30463b]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3.7 2.7c-.4.4-.7 1-.7 1.8v15c0 .8.3 1.4.7 1.8l.1.1 8.4-9.3v-.2L3.8 2.6l-.1.1Z" />
          <path d="m15 15.2-2.8-3.1v-.2l2.8-3.1.1.1 3.4 1.9c1 .6 1 1.6 0 2.2L15.1 15l-.1.2Z" />
          <path d="m14.4 15.6-2.9-3.2-8 8.9c.4.4 1 .4 1.7 0l9.2-5.7Z" />
          <path d="m14.4 8.4-9.2-5.7c-.7-.4-1.3-.4-1.7 0l8 8.9 2.9-3.2Z" />
        </svg>
        <span className="text-left">
          <span className="block text-[9px] font-medium uppercase tracking-[1.5px] opacity-65">
            Get the Android app
          </span>
          <span className="block text-[15px] font-semibold">Google Play</span>
        </span>
        <ArrowUpRight
          size={15}
          className="ml-2 opacity-60 transition group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </a>

      <div
        className={`inline-flex items-center gap-3 rounded-full border px-6 py-4 ${
          light
            ? "border-white/25 text-white"
            : "border-[#d9dfd8] text-[#526057]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.7 12.8c0-2 1.6-3 1.7-3.1a3.8 3.8 0 0 0-3-1.6c-1.3-.1-2.5.8-3.2.8s-1.7-.8-2.8-.8a4.1 4.1 0 0 0-3.5 2.1c-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.1 2.6 2 1 0 1.4-.7 2.7-.7s1.7.7 2.8.7 1.8-1 2.5-2a9 9 0 0 0 1.2-2.4 3.6 3.6 0 0 1-2.1-3.5ZM14.6 6.7a3.7 3.7 0 0 0 .9-2.7 3.8 3.8 0 0 0-2.5 1.3 3.5 3.5 0 0 0-.9 2.6 3.2 3.2 0 0 0 2.5-1.2Z" />
        </svg>
        <span className="text-left">
          <span className="block text-[9px] font-medium uppercase tracking-[1.5px] opacity-65">
            For iPhone
          </span>
          <span className="block text-[15px] font-semibold">
            iOS coming soon
          </span>
        </span>
      </div>
    </div>
  );
}

function PhoneScreen() {
  return (
    <div className="relative mx-auto w-full max-w-[330px]">
      <div className="absolute -inset-10 rounded-full bg-[#b6c7a9]/20 blur-[70px]" />

      <div className="relative rotate-[2deg] rounded-[42px] border-[8px] border-[#18251f] bg-[#18251f] p-[5px] shadow-[0_45px_100px_rgba(0,0,0,0.4)]">
        <div className="relative overflow-hidden rounded-[31px] bg-[#f5f3eb]">
          <div className="absolute left-1/2 top-0 z-20 h-[23px] w-[105px] -translate-x-1/2 rounded-b-2xl bg-[#18251f]" />

          <div className="px-5 pb-7 pt-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <img
                  src="/images/mind-reliever-logo.png"
                  alt="Mind Reliever"
                  className="h-8 w-auto max-w-[145px] object-contain object-left"
                />
              </div>
              <span className="text-[9px] text-[#849084]">Your space</span>
            </div>

            <div className="mt-8">
              <p className="text-[9px] font-semibold uppercase tracking-[1.7px] text-[#82917f]">
                YOUR WELLBEING JOURNEY
              </p>
              <h3 className="mt-2 text-[28px] font-medium leading-[1.08] tracking-[-1.3px] text-[#24382d]">
                A little progress.
                <br />
                <span className="font-serif italic text-[#6d896c]">
                  Every day.
                </span>
              </h3>
            </div>

            <div className="relative mt-6 h-[205px] overflow-hidden rounded-[22px]">
              <img
                src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85"
                alt="Soft morning light over a peaceful landscape"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14291f]/75 via-transparent to-black/10" />
              <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 text-[8px] font-semibold tracking-[1px] text-white backdrop-blur-md">
                YOUR NEXT STEP
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-[20px] font-semibold tracking-[-0.5px]">
                  Find your calm
                </p>
                <p className="mt-1 text-[10px] text-white/80">
                  A few minutes for yourself
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#2b4033]">
                Explore your tools
              </span>
              <span className="text-[9px] text-[#879387]">VIEW ALL</span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-[17px] bg-[#e6ede2] p-3.5">
                <Wind size={19} className="text-[#547653]" />
                <p className="mt-4 text-[11px] font-semibold text-[#344a39]">
                  Breathing
                </p>
                <p className="mt-1 text-[9px] text-[#879283]">
                  Find your rhythm
                </p>
              </div>
              <div className="rounded-[17px] bg-[#eee8df] p-3.5">
                <Moon size={19} className="text-[#947a59]" />
                <p className="mt-4 text-[11px] font-semibold text-[#344a39]">
                  Relaxation
                </p>
                <p className="mt-1 text-[9px] text-[#879283]">
                  Slow things down
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-[16px] border border-[#e7e8df] bg-white p-3.5">
              <AudioLines size={18} className="text-[#66866a]" />
              <span className="text-[10px] font-semibold text-[#526452]">
                Ambient sounds
              </span>
              <Play size={13} className="ml-auto text-[#66866a]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecondaryPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[270px]">
      <div className="rotate-[-3deg] overflow-hidden rounded-[35px] border-[7px] border-[#1d2a23] bg-[#1d2a23] p-1.5 shadow-[0_35px_70px_rgba(25,42,32,0.2)]">
        <div className="overflow-hidden rounded-[25px] bg-[#f6f4ed] px-5 pb-7 pt-8">
          <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-[#1d2a23]" />

          <div className="mb-6 flex items-center justify-center">
            <img
              src="/images/mind-reliever-logo.png"
              alt="Mind Reliever"
              className="h-9 w-auto max-w-[150px] object-contain"
            />
          </div>

          <p className="text-[9px] font-semibold uppercase tracking-[1.6px] text-[#82917f]">
            TAKE A MOMENT
          </p>
          <h3 className="mt-3 text-[27px] font-medium leading-tight tracking-[-1.1px] text-[#263b2d]">
            Evening
            <br />
            <span className="font-serif italic text-[#718b70]">
              relaxation.
            </span>
          </h3>
          <div className="relative mt-6 flex aspect-square items-center justify-center overflow-hidden rounded-[24px] bg-[#dce5d7]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e9e8d8] via-[#bdcdb8] to-[#6f8a74]" />
            <div className="absolute -bottom-12 -left-8 h-36 w-[130%] rotate-[-12deg] rounded-[50%] bg-[#8fa88b]" />
            <div className="absolute -bottom-20 -right-8 h-36 w-[130%] rotate-[10deg] rounded-[50%] bg-[#536f59]" />
            <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-white/25 text-white backdrop-blur-sm">
              <Play size={22} fill="currentColor" />
            </div>
          </div>
          <p className="mt-5 text-[12px] font-semibold text-[#344a39]">
            A quieter end to the day
          </p>
          <p className="mt-2 text-[10px] leading-5 text-[#879283]">
            Give yourself a little space to slow down and unwind.
          </p>
          <div className="mt-5 rounded-full bg-[#294b38] py-3 text-center text-[10px] font-semibold text-white">
            Begin relaxation
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f6f0] text-[#24352b]">
      {/* Navigation */}
      <header className="relative z-30 border-b border-black/[0.06] bg-[#f7f6f0]">
        <div className="mx-auto flex h-[90px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <Link to="/" className="flex items-center">
            <img
              src="/images/mind-reliever-logo.png"
              alt="Mind Reliever"
              className="h-16 w-auto max-w-[270px] object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-9 text-[13px] font-medium text-[#68766a] md:flex">
            <a href="#app" className="transition hover:text-[#203e31]">
              The app
            </a>
            <a
              href="#how-it-works"
              className="transition hover:text-[#203e31]"
            >
              How it works
            </a>
            <a href="#our-story" className="transition hover:text-[#203e31]">
              Our story
            </a>
            <a href="#faqs" className="transition hover:text-[#203e31]">
              Questions
            </a>
            <Link
              to="/resources"
              className="transition hover:text-[#203e31]"
            >
              Articles & Resources
            </Link>
            <Link
              to="/partners"
              className="font-semibold text-[#526d56] transition hover:text-[#203e31]"
            >
              Become a Partner
            </Link>
          </nav>

          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-[#203e31] px-6 py-3.5 text-[12px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#365844]"
          >
            Download
            <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[690px] overflow-hidden bg-[#17251f] text-white lg:min-h-[740px]">
        <img
          src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=90"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14251e]/95 via-[#14251e]/75 to-[#14251e]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14251e]/70 via-transparent to-[#14251e]/10" />

        <div className="relative mx-auto grid min-h-[690px] max-w-[1440px] items-center gap-16 px-5 py-20 sm:px-8 lg:min-h-[740px] lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-24">
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-9 flex w-full max-w-[390px] items-center gap-4 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#d4dfcb]">
              <span className="h-px flex-1 bg-[#b8c9a9]" />
              <span className="shrink-0">A little space for yourself</span>
              <span className="h-px flex-1 bg-[#b8c9a9]" />
            </div>

            <h1 className="max-w-[680px] text-[54px] font-medium leading-[0.99] tracking-[-3.5px] sm:text-[72px] lg:text-[88px]">
              Make space
              <br />
              for a more
              <br />
              <span className="font-serif font-normal italic text-[#c2d1b4]">
                balanced you.
              </span>
            </h1>

            <p className="mt-8 max-w-[460px] text-[15px] leading-8 text-white/75 sm:text-[17px]">
              A guided space for everyday wellbeing. Explore practical
              exercises, calming audio and three structured programmes
              lasting 30, 90 and 365 days. Take things at your own pace.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#download"
                className="group inline-flex items-center gap-3 rounded-full bg-[#dce6d2] px-7 py-4 text-[13px] font-semibold text-[#20372a] transition hover:-translate-y-1 hover:bg-white"
              >
                Discover Mind Reliever
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </a>
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 px-7 py-4 text-[13px] font-medium text-white transition hover:bg-white/10"
              >
                Explore the app
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[11px] text-white/65">
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#c2d1b4]" />
                Practical everyday tools
              </span>
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#c2d1b4]" />
                Three programme choices
              </span>
            </div>
          </div>

          <div className="relative z-10 py-8 lg:py-0">
            <PhoneScreen />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/15" />
      </section>

      {/* Introductory strip */}
      <section className="border-b border-[#e6e5dc] bg-[#f7f6f0] px-5 py-9 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#83917f]">
              Everyday wellbeing, made more approachable
            </p>
            <p className="mt-2 text-[21px] font-medium tracking-[-0.8px] text-[#293d30] sm:text-[25px]">
              Small moments. Helpful practices. Your own pace.
            </p>
          </div>
          <a
            href="#download"
            className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#526d56] transition hover:gap-3"
          >
            Explore Mind Reliever
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* Inside the app */}
      <section
        id="app"
        className="scroll-mt-20 bg-[#f7f6f0] px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.7fr]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2.3px] text-[#788b73]">
                Inside Mind Reliever
              </p>
              <h2 className="mt-5 max-w-[720px] text-[43px] font-medium leading-[1.04] tracking-[-2.2px] text-[#293b2e] sm:text-[59px]">
                A collection of tools
                <br />
                <span className="font-serif font-normal italic text-[#718b70]">
                  for everyday life.
                </span>
              </h2>
            </div>
            <p className="max-w-[430px] pb-2 text-[14px] leading-7 text-[#788277] lg:justify-self-end">
              Whether you have a few minutes to pause or want to explore
              something more deeply, find a practice that feels right for you.
            </p>
          </div>

          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article key={feature.number} className="group">
                  <div className="relative flex h-[270px] items-center justify-center overflow-hidden rounded-[3px] bg-[#e8e9df] transition duration-500 group-hover:-translate-y-1">
                    {index === 0 && (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#dfe9d8] via-[#c0d0b8] to-[#829b82]" />
                    )}
                    {index === 1 && (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#eee7dc] via-[#d8cbb7] to-[#a68e73]" />
                    )}
                    {index === 2 && (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#e1e9e9] via-[#b6c9c8] to-[#718f91]" />
                    )}
                    {index === 3 && (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#e9e2ed] via-[#c9bdd3] to-[#92809d]" />
                    )}

                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute -bottom-20 -left-12 h-48 w-[130%] rotate-[-12deg] rounded-[50%] border border-white/60" />
                      <div className="absolute -bottom-24 -right-12 h-48 w-[130%] rotate-[10deg] rounded-[50%] border border-white/60" />
                      <div className="absolute -bottom-28 left-8 h-48 w-[130%] rotate-[-5deg] rounded-[50%] border border-white/60" />
                    </div>

                    <div className="relative flex h-[86px] w-[86px] items-center justify-center rounded-full border border-white/60 bg-white/25 text-white shadow-xl backdrop-blur-sm transition duration-500 group-hover:scale-110">
                      <Icon size={34} strokeWidth={1.25} />
                    </div>

                    <span className="absolute bottom-5 left-6 text-[9px] font-semibold tracking-[2px] text-white/90">
                      {feature.detail}
                    </span>
                    <span className="absolute bottom-5 right-6 text-[10px] font-medium text-white/75">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.6px] text-[#2e4032]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-[300px] text-[12px] leading-6 text-[#7b877b]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial feature */}
      <section className="overflow-hidden bg-[#e8ece3] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="relative order-2 lg:order-1">
            <SecondaryPhone />
          </div>

          <div className="order-1 max-w-[550px] lg:order-2">
            <p className="text-[10px] font-semibold uppercase tracking-[2.3px] text-[#73876f]">
              A moment that belongs to you
            </p>
            <h2 className="mt-6 text-[43px] font-medium leading-[1.04] tracking-[-2px] text-[#293b2e] sm:text-[58px]">
              Not another thing
              <br />
              <span className="font-serif font-normal italic text-[#718b70]">
                on your to-do list.
              </span>
            </h2>
            <p className="mt-7 text-[14px] leading-8 text-[#6e7c70]">
              Mind Reliever is designed to make everyday wellbeing feel
              accessible. No complicated routines. Just guided practices and
              useful activities you can return to when you want a little time
              for yourself.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Choose an exercise to suit the moment.",
                "Listen to guided relaxation and ambient sounds.",
                "Choose a 30, 90 or 365-day programme to suit your journey.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d4dfce] text-[#527653]">
                    <Check size={13} />
                  </span>
                  <p className="text-[13px] leading-6 text-[#526454]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#download"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#203e31] px-7 py-4 text-[12px] font-semibold text-white transition hover:-translate-y-1 hover:bg-[#365844]"
            >
              Explore Mind Reliever
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Three wellbeing programmes */}
      <section
        id="how-it-works"
        className="scroll-mt-20 bg-[#f7f6f0] px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[2.3px] text-[#788b73]">
              Three wellbeing programmes
            </p>
            <h2 className="mt-5 text-[43px] font-medium leading-[1.05] tracking-[-2px] text-[#293b2e] sm:text-[59px]">
              Choose your
              <br />
              <span className="font-serif font-normal italic text-[#718b70]">
                own journey.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-[560px] text-[14px] leading-7 text-[#788277]">
              Everyone's journey is different. Choose a 30-day introduction
              to build your foundations, a 90-day programme to develop and
              apply practical skills, or a 365-day journey with twelve
              monthly themes and a full year of learning and reflection.
              Each programme is a separate journey, with its own progress.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {stages.map((stage) => (
              <article key={stage.number} className="group">
                <div className="relative h-[310px] overflow-hidden bg-[#dfe5dc]">
                  <img
                    src={stage.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14251e]/65 via-transparent to-black/5" />
                  <span className="absolute left-6 top-6 rounded-full border border-white/45 bg-white/15 px-4 py-2 text-[9px] font-semibold tracking-[1.8px] text-white backdrop-blur-sm">
                    {stage.days}
                  </span>
                  <span className="absolute bottom-5 right-6 font-serif text-[70px] leading-none text-white/70">
                    {stage.number}
                  </span>
                  <span className="absolute bottom-7 left-6 text-[11px] font-medium tracking-[1px] text-white">
                    {stage.theme}
                  </span>
                </div>

                <div className="border-b border-[#dedfd5] pb-7 pt-7">
                  <h3 className="max-w-[330px] text-[24px] font-medium leading-tight tracking-[-0.8px] text-[#2b3e30]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 max-w-[390px] text-[12px] leading-7 text-[#7b877b]">
                    {stage.description}
                  </p>

                  <div className="mt-5 border-l-2 border-[#b7c6ad] pl-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#73876f]">
                      Programme focus
                    </p>
                    <p className="mt-2 text-[12px] leading-6 text-[#647365]">
                      {stage.focus}
                    </p>
                  </div>

                  <div className="mt-5 border-l-2 border-[#d9dfd3] pl-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#73876f]">
                      What you may develop
                    </p>
                    <p className="mt-2 text-[12px] leading-6 text-[#647365]">
                      {stage.benefits}
                    </p>
                  </div>

                  <div className="mt-5 border-l-2 border-[#d9dfd3] pl-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#73876f]">
                      Who it may suit
                    </p>
                    <p className="mt-2 text-[12px] leading-6 text-[#647365]">
                      {stage.suitable}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section
        id="our-story"
        className="scroll-mt-20 bg-[#e8ece3] px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[2.3px] text-[#73876f]">
              The reason behind Mind Reliever
            </p>
            <h2 className="mt-5 text-[43px] font-medium leading-[1.04] tracking-[-2px] text-[#293b2e] sm:text-[59px]">
              Our
              <br />
              <span className="font-serif font-normal italic text-[#718b70]">
                story.
              </span>
            </h2>
            <p className="mt-6 max-w-[360px] text-[14px] leading-7 text-[#6e7c70]">
              Created from personal experience, with a bigger purpose: to help
              people make space for their everyday wellbeing.
            </p>
          </div>

          <div className="max-w-[720px]">
            <p className="text-[15px] leading-8 text-[#526454]">
              Mental health and anxiety can affect every part of life. Sometimes
              the hardest struggles are the ones other people cannot see.
            </p>
            <p className="mt-5 text-[15px] leading-8 text-[#526454]">
              Mind Reliever was born from a personal understanding of those
              struggles. For over 30 years, since my teenage years, I have lived
              with anxiety. I know that everyday life is not always easy. Some
              days are harder than others, and even when things appear fine on
              the outside, the challenges going on inside can be difficult to
              explain.
            </p>
            <p className="mt-5 text-[15px] leading-8 text-[#526454]">
              I have also witnessed the devastating impact that mental health
              difficulties can have on others. Friends and family members have
              suffered deeply, and I have experienced the heartbreak of losing
              people I cared about to suicide. Those experiences have never
              left me. They have strengthened my belief that more needs to be
              done to help people feel understood, supported and less alone.
            </p>

            <h3 className="mt-9 text-[24px] font-medium tracking-[-0.8px] text-[#2b3e30]">
              Why Mind Reliever exists
            </h3>
            <p className="mt-4 text-[14px] leading-8 text-[#6e7c70]">
              I wanted to create something positive from experiences that have
              been difficult, both personally and for people close to me. Mind
              Reliever aims to give people a welcoming place to focus on their
              everyday wellbeing, understand how they are feeling and explore
              simple, practical ways to support themselves.
            </p>
            <p className="mt-5 text-[14px] leading-8 text-[#6e7c70]">
              It is about taking small steps, building positive habits and
              making time for yourself, without pressure, judgement or
              unrealistic expectations. An app cannot solve every problem or
              replace professional help, but small steps, encouragement and
              the right support can make a difference to how people approach
              each day.
            </p>

            <h3 className="mt-9 text-[24px] font-medium tracking-[-0.8px] text-[#2b3e30]">
              A purpose beyond the app
            </h3>
            <p className="mt-4 text-[14px] leading-8 text-[#6e7c70]">
              The ambition for Mind Reliever is to reach as many people as
              possible and make a meaningful, positive contribution to
              everyday mental wellbeing. As Mind Reliever grows, we also hope
              to support mental health charities through donations,
              contributing to the important work they do for people and
              families affected by mental health difficulties.
            </p>
            <p className="mt-7 border-l-2 border-[#91a58a] pl-5 font-serif text-[22px] italic leading-9 text-[#405b45]">
              Mind Reliever exists because mental wellbeing matters. Because
              people matter. And because everyone deserves the opportunity to
              feel a little better, one day at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Partner programme */}
      <section className="relative overflow-hidden bg-[#f0f1e9] px-5 py-24 sm:px-8 lg:px-14 lg:py-28">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#a9b9a2]/30" />
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-[#a9b9a2]/30" />

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-[700px]">
            <p className="text-[10px] font-semibold uppercase tracking-[2.3px] text-[#788b73]">
              Grow with Mind Reliever
            </p>
            <h2 className="mt-5 text-[42px] font-medium leading-[1.05] tracking-[-2px] text-[#293b2e] sm:text-[55px]">
              Share something
              <br />
              <span className="font-serif font-normal italic text-[#718b70]">
                that matters.
              </span>
            </h2>
            <p className="mt-6 max-w-[600px] text-[14px] leading-8 text-[#6e7c70]">
              Are you a content creator, wellbeing professional or community
              builder? Partner with Mind Reliever and help more people discover
              practical tools for everyday wellbeing.
            </p>
            <p className="mt-4 max-w-[600px] text-[14px] leading-8 text-[#6e7c70]">
              We're building relationships with people who share our belief
              that small steps and everyday support can make a positive
              difference. Explore our partner programme and find out how to
              get involved.
            </p>
          </div>

          <div className="relative">
            <Link
              to="/partners"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#203e31] px-8 py-5 text-[13px] font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#365844]"
            >
              Become a Partner
              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
            <p className="mt-4 text-center text-[11px] text-[#849084]">
              Discover the partner programme
            </p>
          </div>
        </div>
      </section>

      {/* Download */}
      <section
        id="download"
        className="scroll-mt-20 relative overflow-hidden bg-[#203e31] px-5 py-24 text-white sm:px-8 lg:px-14 lg:py-32"
      >
        <div className="absolute -right-40 -top-52 h-[600px] w-[600px] rounded-full border border-white/[0.08]" />
        <div className="absolute -right-20 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.08]" />
        <div className="absolute -bottom-64 -left-40 h-[550px] w-[550px] rounded-full border border-white/[0.08]" />

        <div className="relative mx-auto max-w-[900px] text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#c2d1b4]">
            A little time for yourself
          </p>
          <h2 className="mt-6 text-[46px] font-medium leading-[1.03] tracking-[-2.5px] sm:text-[66px] lg:text-[76px]">
            Your next step
            <br />
            <span className="font-serif font-normal italic text-[#c2d1b4]">
              starts here.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-[480px] text-[14px] leading-7 text-white/65">
            Explore practical tools, guided audio and three wellbeing
            programmes lasting 30, 90 and 365 days. Find the journey that
            feels right for you.
          </p>
          <div className="mt-10 flex justify-center">
            <StoreButtons light />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faqs"
        className="scroll-mt-20 bg-[#f7f6f0] px-5 py-24 sm:px-8 lg:px-14 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[0.7fr_1fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[2.3px] text-[#788b73]">
              Questions
            </p>
            <h2 className="mt-5 text-[43px] font-medium leading-[1.05] tracking-[-2px] text-[#293b2e] sm:text-[57px]">
              A few things
              <br />
              <span className="font-serif font-normal italic text-[#718b70]">
                worth knowing.
              </span>
            </h2>
            <p className="mt-6 max-w-[330px] text-[13px] leading-7 text-[#788277]">
              Find out more about the programmes, the tools and how Mind
              Reliever fits into everyday life.
            </p>
          </div>

          <div className="divide-y divide-[#dedfd5] border-t border-[#dedfd5]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-[14px] font-semibold text-[#344638] marker:hidden">
                  {faq.question}
                  <ChevronDown
                    size={17}
                    className="shrink-0 text-[#81917e] transition duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-[590px] pt-4 text-[12px] leading-7 text-[#788277]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#17251f] px-5 py-14 text-center text-white sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col items-center border-b border-white/10 pb-12">
            <Link to="/" className="flex items-center justify-center">
              <img
                src="/images/mind-reliever-logo.png"
                alt="Mind Reliever"
                className="h-16 w-auto max-w-[270px] object-contain brightness-0 invert"
              />
            </Link>

            <div className="mt-4 grid w-full max-w-[520px] grid-cols-2 gap-6">
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#c2d1b4]">
                  Explore
                </h3>
                <div className="mt-5 flex flex-col items-center gap-4 text-[12px] text-white/60">
                  <a href="#app" className="transition hover:text-white">
                    The app
                  </a>
                  <a
                    href="#how-it-works"
                    className="transition hover:text-white"
                  >
                    How it works
                  </a>
                  <a href="#download" className="transition hover:text-white">
                    Download
                  </a>
                  <a href="#our-story" className="transition hover:text-white">
                    Our Story
                  </a>
                  <a href="#faqs" className="transition hover:text-white">
                    Questions
                  </a>
                  <Link
                    to="/partners"
                    className="text-white/60 transition hover:text-white"
                  >
                    Partner Programme
                  </Link>
                  <Link
                    to="/resources"
                    className="text-white/60 transition hover:text-white"
                  >
                    Articles & Resources
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#c2d1b4]">
                  Information
                </h3>
                <div className="mt-5 flex flex-col items-center gap-4 text-[12px] text-white/60">
                  <Link to="/privacy" className="transition hover:text-white">
                    Privacy Policy
                  </Link>
                  <Link to="/terms" className="transition hover:text-white">
                    Terms of Use
                  </Link>
                  <Link
                    to="/disclaimer"
                    className="transition hover:text-white"
                  >
                    Disclaimer
                  </Link>
                  <Link to="/contact" className="transition hover:text-white">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-9">
              <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[1.8px] text-[#c2d1b4]">
                Follow Mind Reliever
              </h3>

              <div className="flex items-center justify-center gap-7">
                <a
                  href="https://www.youtube.com/@mindrelieverchannel"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mind Reliever on YouTube"
                  className="inline-flex items-center gap-2 text-[12px] text-white/60 transition hover:text-white"
                >
                  <Youtube size={19} />
                  YouTube
                </a>
                <a
                  href="https://www.instagram.com/mindrelieverchannel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mind Reliever on Instagram"
                  className="inline-flex items-center gap-2 text-[12px] text-white/60 transition hover:text-white"
                >
                  <Instagram size={18} />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Copyright and disclaimer */}
          <div className="w-full border-t border-white/10 pt-7">
            <p className="text-center text-[10px] leading-6 text-white/40 lg:whitespace-nowrap">
              © {new Date().getFullYear()} Mind Reliever. All rights reserved.{" "}
              | Mind Reliever is a trading name of Leadsopedia Limited.{" "}
              | Company No. 13145058.{" "}
              | Mind Reliever is intended for general wellbeing and
              self-reflection. It is not a medical service or a substitute for
              professional support.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
