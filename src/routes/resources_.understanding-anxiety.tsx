import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Heart,
  Leaf,
  Wind,
} from "lucide-react";

export const Route = createFileRoute("/resources_/understanding-anxiety")({
  head: () => ({
    meta: [
      { title: "Understanding anxiety | Mind Reliever" },
      {
        name: "description",
        content:
          "Understand what anxiety is, why it happens, how it can affect everyday life and practical ways to support your wellbeing.",
      },
      { property: "og:title", content: "Understanding anxiety | Mind Reliever" },
      {
        property: "og:description",
        content:
          "A supportive guide to understanding anxiety and finding practical ways to feel steadier.",
      },
      { property: "og:type", content: "article" },
    ],
  }),
  component: UnderstandingAnxietyPage,
});

const images = {
  hero: "https://images.unsplash.com/photo-1734523121921-3d6ff409ac1b?auto=format&fit=crop&w=1800&q=85",
  reflection:
    "https://images.unsplash.com/photo-1601879522176-c6f7a07cc7dd?auto=format&fit=crop&w=1400&q=85",
  journaling:
    "https://storage.googleapis.com/web-api-media-uploads/media/tmpara9_ydd_2ac1fe5960/tmpara9_ydd_2ac1fe5960.png",
};

function ArticleSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-serif text-sm italic text-[#82977d]">
          {number}
        </span>
        <div className="h-px flex-1 bg-[#e4e6dc]" />
      </div>
      <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.7px] text-[#294333] sm:text-4xl">
        {title}
      </h2>
      <div className="mt-6 space-y-5 text-[15px] leading-8 text-[#647267]">
        {children}
      </div>
    </section>
  );
}

function UnderstandingAnxietyPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f0] text-[#294333]">
      {/* Article header */}
      <header className="border-b border-[#e7e8df] bg-[#f7f6f0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#627466] transition hover:text-[#294333]"
          >
            <ArrowLeft size={17} />
            Back to resources
          </Link>

          <Link to="/" aria-label="Mind Reliever home">
            <img
              src="/images/mind-reliever-logo.png"
              alt="Mind Reliever"
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce3d7] bg-[#edf1e9] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.8px] text-[#617b61]">
              <BookOpen size={13} />
              Wellbeing articles
            </div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#849681]">
              Understanding yourself
            </p>

            <h1 className="font-serif text-5xl font-medium leading-[1.06] tracking-[-1.8px] text-[#294333] sm:text-6xl lg:text-[68px]">
              Understanding
              <br />
              <span className="italic text-[#81967b]">anxiety.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#68766a] sm:text-lg">
              Anxiety is something many of us experience, but that does not
              always make it easy to understand. Learning what may be happening
              in your mind and body can be a helpful first step towards feeling
              more in control.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e3e5dc] pt-6 text-xs text-[#849084]">
              <span className="inline-flex items-center gap-2">
                <Clock size={14} />
                8–10 minute read
              </span>
              <span>21 December 2026</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-full bg-[#e5eadf]" />
            <img
              src={images.hero}
              alt="A peaceful woodland path with warm morning sunlight filtering through the trees"
              className="relative h-[330px] w-full rounded-sm object-cover shadow-sm sm:h-[430px] lg:h-[510px]"
              fetchPriority="high"
            />
            <div className="absolute bottom-5 left-5 rounded-sm bg-[#f7f6f0]/95 px-5 py-4 shadow-sm backdrop-blur-sm sm:bottom-7 sm:left-7">
              <p className="font-serif text-lg italic text-[#405b45]">
                Take a moment.
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[1.5px] text-[#819080]">
                There is no rush
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Article introduction */}
      <section className="border-y border-[#e7e8df] bg-[#eef1e9] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.35fr_1fr] md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[2px] text-[#81947c]">
              In this article
            </p>
            <div className="mt-4 h-px w-12 bg-[#9aaa92]" />
          </div>
          <div className="grid gap-x-8 gap-y-3 text-sm text-[#617263] sm:grid-cols-2">
            <a href="#what-is-anxiety" className="transition hover:text-[#294333]">
              01. What is anxiety?
            </a>
            <a href="#fight-flight" className="transition hover:text-[#294333]">
              02. Your body's response
            </a>
            <a href="#common-symptoms" className="transition hover:text-[#294333]">
              03. Common signs and symptoms
            </a>
            <a href="#everyday-life" className="transition hover:text-[#294333]">
              04. Anxiety in everyday life
            </a>
            <a href="#practical-steps" className="transition hover:text-[#294333]">
              05. Practical ways to help
            </a>
            <a href="#extra-support" className="transition hover:text-[#294333]">
              06. When to seek support
            </a>
          </div>
        </div>
      </section>

      {/* Main article */}
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,760px)_280px] lg:gap-20 lg:px-12 lg:py-24">
        <article className="space-y-16 sm:space-y-20">
          <div className="max-w-3xl">
            <p className="font-serif text-2xl leading-relaxed text-[#405b45] sm:text-[27px]">
              Anxiety can make ordinary situations feel overwhelming. But
              understanding your experience can help you recognise what is
              happening and begin to find ways to respond with greater
              kindness towards yourself.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#647267]">
              This article explores what anxiety is, why it can happen, how it
              may affect everyday life and some practical approaches that may
              help. You do not need to try everything at once. Even one small
              step can be a useful place to begin.
            </p>
          </div>

          <ArticleSection
            id="what-is-anxiety"
            number="01"
            title="What is anxiety?"
          >
            <p>
              Anxiety is a natural human response to situations that we
              perceive as stressful, uncertain or potentially threatening. It
              is part of the body's built-in system for recognising danger and
              preparing us to respond.
            </p>
            <p>
              In some situations, anxiety can be useful. It may help us prepare
              for an important event, pay attention to our surroundings or
              think carefully about a decision.
            </p>
            <p>
              However, anxiety can become difficult when feelings of worry or
              fear are persistent, feel out of proportion to the situation, or
              begin to interfere with everyday activities.
            </p>
            <p>
              It is important to remember that anxiety is not a personal
              failing. Experiencing it does not mean you are weak, and it is
              not something you should feel ashamed of.
            </p>
          </ArticleSection>

          <div className="overflow-hidden rounded-sm bg-[#e8ece3]">
            <img
              src={images.reflection}
              alt="A person sitting thoughtfully beside a window in soft natural light"
              className="h-[270px] w-full object-cover sm:h-[390px]"
              loading="lazy"
            />
            <p className="px-5 py-3 text-xs text-[#788678]">
              Taking a quiet moment can create space to notice how you are
              feeling.
            </p>
          </div>

          <ArticleSection
            id="fight-flight"
            number="02"
            title="Understanding your body's response"
          >
            <p>
              When your brain senses a possible threat, it can activate what
              is commonly known as the fight, flight or freeze response. This
              is an automatic reaction designed to help protect you.
            </p>
            <p>
              Your body may release stress hormones, your heart rate can
              increase, your breathing may become quicker and your muscles may
              tense. These changes are intended to prepare you to respond.
            </p>
            <p>
              The difficulty is that this response can sometimes be activated
              even when there is no immediate physical danger. Everyday
              situations, uncertainty, difficult memories or worrying thoughts
              can all contribute to feelings of anxiety.
            </p>

            <div className="my-7 rounded-sm border-l-2 border-[#91a58a] bg-[#f0f2eb] p-6">
              <p className="font-serif text-xl italic leading-8 text-[#405b45]">
                Your body is trying to protect you, even when the feeling it
                creates is uncomfortable.
              </p>
            </div>

            <p>
              Understanding this response may help you recognise that physical
              sensations associated with anxiety are part of the body's
              protective system. It does not mean that the sensations should
              be ignored, but it can make them feel less mysterious.
            </p>
          </ArticleSection>

          <ArticleSection
            id="common-symptoms"
            number="03"
            title="Common signs and symptoms"
          >
            <p>
              Anxiety can affect people in different ways. Some people notice
              physical sensations first, while others experience changes in
              their thoughts, emotions or behaviour.
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-sm border border-[#e4e7dd] bg-white/60 p-6">
                <h3 className="font-serif text-xl text-[#405b45]">
                  Physical signs
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-[#68766a]">
                  <li>• A racing or pounding heartbeat</li>
                  <li>• Muscle tension or restlessness</li>
                  <li>• Feeling hot, dizzy or shaky</li>
                  <li>• Changes in breathing</li>
                  <li>• Difficulty sleeping or feeling tired</li>
                </ul>
              </div>
              <div className="rounded-sm border border-[#e4e7dd] bg-white/60 p-6">
                <h3 className="font-serif text-xl text-[#405b45]">
                  Thoughts and feelings
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-[#68766a]">
                  <li>• Persistent worry or fear</li>
                  <li>• Expecting something bad to happen</li>
                  <li>• Finding it difficult to concentrate</li>
                  <li>• Feeling overwhelmed or on edge</li>
                  <li>• Wanting to avoid certain situations</li>
                </ul>
              </div>
            </div>
            <p>
              Not everyone experiences the same symptoms, and these
              experiences can also have other causes. If you are concerned
              about new, severe or persistent physical symptoms, speak to a
              healthcare professional.
            </p>
          </ArticleSection>

          <ArticleSection
            id="everyday-life"
            number="04"
            title="How anxiety can affect everyday life"
          >
            <p>
              Anxiety does not always appear in obvious ways. Sometimes it can
              sit quietly in the background, influencing decisions, routines
              and relationships without us immediately recognising it.
            </p>
            <p>
              You might find yourself repeatedly going over conversations,
              worrying about what could happen, putting off tasks or avoiding
              situations that feel uncomfortable.
            </p>
            <p>
              It can also affect sleep, concentration, confidence and the
              ability to relax. When this happens over time, even small
              everyday responsibilities can begin to feel demanding.
            </p>
            <p>
              Recognising these patterns is not about judging yourself. It is
              about noticing what is happening so that you can begin to
              understand what might help.
            </p>
          </ArticleSection>

          <ArticleSection
            id="practical-steps"
            number="05"
            title="Practical ways to support yourself"
          >
            <p>
              There is no single approach that works for everyone. The
              following ideas are simple starting points that some people find
              helpful. Try one at a time and give yourself permission to find
              what feels right.
            </p>

            <div className="space-y-7">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee5] text-[#6f896b]">
                    <Wind size={19} />
                  </div>
                  <h3 className="font-serif text-xl text-[#405b45]">
                    1. Slow your breathing
                  </h3>
                </div>
                <p className="mt-3">
                  When you feel anxious, your breathing may become quicker or
                  shallower. If it feels comfortable, try breathing gently and
                  slowly, without forcing or holding your breath. Allow your
                  exhale to be relaxed and unhurried.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee5] text-[#6f896b]">
                    <Leaf size={19} />
                  </div>
                  <h3 className="font-serif text-xl text-[#405b45]">
                    2. Bring your attention to the present
                  </h3>
                </div>
                <p className="mt-3">
                  Worry can pull your attention towards what might happen next.
                  Gently notice what is around you: the sounds you can hear,
                  the feeling of your feet on the floor or the objects in the
                  room. This can help reconnect you with the present moment.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee5] text-[#6f896b]">
                    <Heart size={19} />
                  </div>
                  <h3 className="font-serif text-xl text-[#405b45]">
                    3. Be kinder to yourself
                  </h3>
                </div>
                <p className="mt-3">
                  Try to notice how you speak to yourself when you feel
                  anxious. Instead of criticising yourself for worrying, ask
                  what you might say to a friend in the same situation. You
                  deserve that same patience and understanding.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee5] text-[#6f896b]">
                    <Clock size={19} />
                  </div>
                  <h3 className="font-serif text-xl text-[#405b45]">
                    4. Focus on one manageable step
                  </h3>
                </div>
                <p className="mt-3">
                  When everything feels overwhelming, break a task down into
                  something smaller. You do not need to solve everything
                  immediately. Focus on the next manageable action.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee5] text-[#6f896b]">
                    <BookOpen size={19} />
                  </div>
                  <h3 className="font-serif text-xl text-[#405b45]">
                    5. Make time to reflect
                  </h3>
                </div>
                <p className="mt-3">
                  Writing down how you feel can help you notice patterns and
                  identify situations that may be contributing to your worry.
                  You do not need to write a lot. A few honest words can be
                  enough.
                </p>
              </div>
            </div>
          </ArticleSection>

          <div className="overflow-hidden rounded-sm bg-[#e8ece3]">
            <img
              src={images.journaling}
              alt="An open journal and a cup of tea in warm natural light"
              className="h-[260px] w-full object-cover sm:h-[370px]"
              loading="lazy"
            />
            <p className="px-5 py-3 text-xs text-[#788678]">
              A few minutes of reflection can be a gentle way to check in with
              yourself.
            </p>
          </div>

          <ArticleSection
            id="extra-support"
            number="06"
            title="When to seek extra support"
          >
            <p>
              Self-help techniques can be useful, but you do not have to manage
              anxiety alone. If anxiety is affecting your daily life, lasting
              for a long time or becoming difficult to manage, consider
              speaking with your GP or another qualified healthcare
              professional.
            </p>
            <p>
              They can help you understand what you are experiencing and
              discuss appropriate support or treatment options. Talking
              therapies, including cognitive behavioural therapy (CBT), may be
              recommended depending on your circumstances.
            </p>
            <p>
              If you feel unable to keep yourself safe or need urgent mental
              health support, seek immediate help. In the UK, call 999 in an
              emergency or attend A&E. You can also contact NHS 111 for urgent
              advice.
            </p>

            <div className="rounded-sm border border-[#dfe5da] bg-[#eef1e9] p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-[#405b45]">
                Further information and support
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#68766a]">
                The NHS provides trusted information about anxiety, its
                symptoms and ways to access support.
              </p>
              <div className="mt-5 space-y-3">
                <a
                  href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 border-b border-[#d9e0d4] pb-3 text-sm font-medium text-[#49664c] transition hover:text-[#294333]"
                >
                  NHS: Anxiety, fear and panic
                  <ArrowRight size={16} />
                </a>
                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 text-sm font-medium text-[#49664c] transition hover:text-[#294333]"
                >
                  Every Mind Matters: Anxiety
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </ArticleSection>

          {/* Mind Reliever connection */}
          <section className="rounded-sm bg-[#294333] px-7 py-9 text-[#f7f6f0] sm:px-10 sm:py-12">
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#b7c7ae]">
              A little support along the way
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
              Making space for your everyday wellbeing.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-[#d4ded1]">
              Mind Reliever brings together gentle wellbeing tools designed to
              help you make time for yourself. Explore breathing exercises,
              relaxation, guided audio and practical activities at your own
              pace.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#d4ded1]">
              You can also explore our 15-day programme, designed to provide
              structured guidance and encourage small, positive steps towards
              looking after your wellbeing.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-[#f1f2e9] px-6 py-4 text-xs font-semibold uppercase tracking-[1.4px] text-[#294333] transition hover:bg-white"
            >
              Discover Mind Reliever
              <ArrowRight size={16} />
            </Link>
          </section>

          {/* Disclaimer */}
          <div className="border-t border-[#e3e5dc] pt-7">
            <p className="text-xs font-semibold uppercase tracking-[1.6px] text-[#819080]">
              A gentle reminder
            </p>
            <p className="mt-3 text-sm leading-7 text-[#7a857a]">
              This article is for general information and educational purposes
              only. It is not intended to diagnose, treat or replace
              professional medical advice. Everyone's experience is different.
              If you have concerns about your mental or physical health, please
              speak to a qualified healthcare professional.
            </p>
          </div>

          <div className="border-t border-[#e3e5dc] pt-7">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#607660] transition hover:text-[#294333]"
            >
              <ArrowLeft size={16} />
              Back to all resources
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-8 lg:sticky lg:top-10 lg:self-start">
          <div className="border-t-2 border-[#91a58a] bg-[#eef1e9] p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#82947d]">
              Mind Reliever
            </p>
            <h2 className="mt-3 font-serif text-2xl leading-tight text-[#405b45]">
              Space to feel steadier.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#718071]">
              Small moments of care can make space for a more balanced
              everyday life.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[1.2px] text-[#49664c] hover:text-[#294333]"
            >
              Explore Mind Reliever
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="border-t border-[#e3e5dc] pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#82947d]">
              Remember
            </p>
            <p className="mt-3 font-serif text-xl italic leading-8 text-[#536d55]">
              You do not have to figure everything out today.
            </p>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#e4e6dc] bg-[#eef1e9] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-[#829083] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mind Reliever. All rights reserved.</p>
          <Link
            to="/resources"
            className="font-medium text-[#607660] hover:text-[#294333]"
          >
            More wellbeing articles
          </Link>
        </div>
      </footer>
    </main>
  );
}

