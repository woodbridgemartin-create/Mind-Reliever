
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Heart,
  Leaf,
  Wind,
} from "lucide-react";

export const Route = createFileRoute(
  "/resources_/understanding-anxiety"
)({
  head: () => ({
    meta: [
      {
        title: "Understanding Anxiety: What It Feels Like and How to Manage It | Mind Reliever",
      },
      {
        name: "description",
        content:
          "Understand what anxiety can feel like, why it happens and practical ways to manage anxious moments. A supportive guide from Mind Reliever.",
      },
      {
        property: "og:title",
        content: "Understanding Anxiety | Mind Reliever",
      },
      {
        property: "og:description",
        content:
          "A gentle guide to understanding anxiety and finding practical ways to feel steadier.",
      },
    ],
  }),
  component: UnderstandingAnxietyPage,
});

const green = "#294B32";

function WoodlandIllustration() {
  return (
    <svg
      viewBox="0 0 900 380"
      role="img"
      aria-label="A peaceful woodland landscape"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="woodlandSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dce9d9" />
          <stop offset="100%" stopColor="#f5f3ea" />
        </linearGradient>
      </defs>
      <rect width="900" height="380" fill="url(#woodlandSky)" />
      <circle cx="700" cy="95" r="48" fill="#f1dcae" />
      <path d="M0 260 Q180 130 360 250 T720 220 T900 230 V380 H0Z" fill="#b6cbb0" />
      <path d="M0 300 Q180 210 390 285 T760 265 T900 280 V380 H0Z" fill="#8fa98c" />
      <path d="M0 335 Q230 260 430 330 T900 300 V380 H0Z" fill="#6f8d70" />
      {[
        [100, 210, 1],
        [210, 180, 0.8],
        [340, 215, 1.1],
        [530, 195, 0.9],
        [790, 190, 1],
      ].map(([x, y, scale], index) => (
        <g key={index} transform={`translate(${x} ${y}) scale(${scale})`}>
          <rect x="-7" y="25" width="14" height="110" rx="5" fill="#806b50" />
          <circle cx="0" cy="0" r="48" fill="#668466" />
          <circle cx="-25" cy="18" r="31" fill="#789575" />
          <circle cx="25" cy="18" r="34" fill="#789575" />
        </g>
      ))}
      <path
        d="M400 380 Q450 320 480 290 Q520 255 570 260 Q520 300 500 380Z"
        fill="#e7dfc9"
        opacity=".9"
      />
    </svg>
  );
}

function WindowIllustration() {
  return (
    <svg
      viewBox="0 0 700 430"
      role="img"
      aria-label="A calm room with a person sitting beside a window"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="700" height="430" fill="#eeeade" />
      <rect x="390" y="45" width="230" height="245" rx="8" fill="#d3e2d3" />
      <rect x="405" y="60" width="200" height="215" fill="#c3d8c2" />
      <path d="M405 190 Q500 130 605 175 V275 H405Z" fill="#91ad91" />
      <path d="M405 220 Q500 180 605 210 V275 H405Z" fill="#789777" />
      <path d="M505 60 V275 M405 165 H605" stroke="#f5f3ea" strokeWidth="12" />
      <rect x="350" y="285" width="315" height="18" rx="9" fill="#a98e70" />
      <path d="M370 303 V430 M645 303 V430" stroke="#8b755e" strokeWidth="12" />
      <rect x="65" y="325" width="270" height="24" rx="12" fill="#9a8168" />
      <path d="M90 349 V430 M310 349 V430" stroke="#806b50" strokeWidth="14" />
      <circle cx="210" cy="180" r="43" fill="#c99170" />
      <path d="M170 176 Q165 105 230 120 Q265 140 250 188 Q225 155 170 176Z" fill="#514c40" />
      <path d="M170 225 Q210 205 250 230 L285 330 H135Z" fill="#668466" />
      <path d="M178 235 Q155 265 135 320 M245 240 Q280 260 295 320" stroke="#c99170" strokeWidth="22" strokeLinecap="round" />
      <path d="M185 330 L170 365 M245 330 L260 365" stroke="#514c40" strokeWidth="20" strokeLinecap="round" />
      <circle cx="545" cy="115" r="23" fill="#f0d9a9" />
      <path d="M70 70 Q110 30 145 75" fill="none" stroke="#b7c8ae" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function JournalIllustration() {
  return (
    <svg
      viewBox="0 0 700 360"
      role="img"
      aria-label="A journal and warm cup of tea on a table"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="700" height="360" fill="#e8e3d5" />
      <rect y="235" width="700" height="125" fill="#c4ad8f" />
      <g transform="rotate(-8 280 190)">
        <rect x="145" y="80" width="250" height="190" rx="10" fill="#789477" />
        <rect x="160" y="94" width="220" height="162" rx="5" fill="#f7f4e9" />
        <path d="M180 135 H350 M180 165 H345 M180 195 H320" stroke="#c5cbbd" strokeWidth="5" strokeLinecap="round" />
        <path d="M275 94 V255" stroke="#d5d4c7" strokeWidth="3" />
      </g>
      <g transform="translate(445 110)">
        <ellipse cx="65" cy="130" rx="75" ry="18" fill="#a98e70" opacity=".35" />
        <rect x="12" y="38" width="105" height="90" rx="20" fill="#f7f4e9" />
        <path d="M115 58 Q175 50 155 100 Q145 125 116 115" fill="none" stroke="#f7f4e9" strokeWidth="16" />
        <ellipse cx="65" cy="39" rx="52" ry="13" fill="#d2a16d" />
        <path d="M40 15 Q25 -5 42 -22 M75 15 Q60 -8 77 -28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      </g>
      <path d="M80 55 Q120 35 150 60" fill="none" stroke="#8fa98c" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function ArticleSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl md:text-3xl font-semibold text-[#294B32] mb-4">
        {title}
      </h2>
      <div className="space-y-4 text-[#50594e] leading-8">
        {children}
      </div>
    </section>
  );
}

function UnderstandingAnxietyPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f0] text-[#344537]">
      <header className="border-b border-[#e5e5d9] bg-[#f7f6f0]">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/mind-reliever-logo.png"
              alt="Mind Reliever"
              className="w-11 h-11 object-contain"
            />
            <span className="font-semibold text-lg text-[#294B32]">
              Mind Reliever
            </span>
          </Link>
          <Link
            to="/resources"
            className="text-sm text-[#294B32] hover:underline flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to resources
          </Link>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-5 py-10 md:py-16">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-[#71816d] mb-5">
            <BookOpen size={16} />
            <span>Articles & Resources</span>
            <span>·</span>
            <span>8–10 minute read</span>
          </div>

          <p className="text-sm font-semibold tracking-wide uppercase text-[#71816d] mb-3">
            Understanding anxiety
          </p>

          <h1 className="font-serif text-4xl md:text-6xl leading-tight text-[#294B32] mb-6">
            Understanding Anxiety: What It Feels Like and How to Manage It
          </h1>

          <p className="text-lg md:text-xl leading-8 text-[#667264] max-w-3xl">
            Anxiety is something many of us experience. Understanding what is
            happening, recognising how it affects us and finding small ways to
            respond can help us feel a little more in control.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#7b8377]">
            <span>By Mind Reliever</span>
            <span>·</span>
            <time dateTime="2026-12-21">21 December 2026</time>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden mb-12 shadow-sm">
          <WoodlandIllustration />
        </div>

        <div className="max-w-3xl mx-auto">
          <p className="text-lg leading-9 text-[#465447] mb-8">
            Have you ever felt worried without being able to explain exactly
            why? Perhaps your thoughts keep circling around the same concern,
            your body feels tense, or something that would normally feel
            manageable suddenly seems overwhelming.
          </p>

          <p className="leading-8 text-[#50594e] mb-8">
            These can be experiences associated with anxiety. It can affect
            people in different ways, and it does not always look the way we
            expect. Sometimes it is obvious; at other times it can sit quietly
            in the background of everyday life.
          </p>

          <ArticleSection title="What is anxiety?">
            <p>
              Anxiety is a natural human response to situations we perceive
              as uncertain, challenging or potentially threatening. It is
              part of the body's built-in alarm system, designed to help us
              prepare for situations that might require attention or action.
            </p>
            <p>
              A little anxiety can sometimes be useful. It might encourage us
              to prepare for an important meeting, take care when crossing a
              busy road or think carefully about a decision.
            </p>
            <p>
              However, anxiety can become difficult when the feelings are
              persistent, feel out of proportion to the situation or begin
              interfering with everyday activities.
            </p>
            <p>
              You do not have to be facing a major problem to experience
              anxiety. Everyday pressures, uncertainty, change and sometimes
              no obvious trigger at all can contribute.
            </p>
          </ArticleSection>

          <ArticleSection title="What happens in the body when we feel anxious?">
            <p>
              When the brain senses a possible threat, it can activate the
              body's stress response. This is sometimes described as the
              fight, flight or freeze response.
            </p>
            <p>
              Your body may prepare to respond by increasing alertness,
              changing your breathing and making your muscles more tense.
              These reactions are intended to protect you, even when there is
              no immediate physical danger.
            </p>
            <p>
              This can help explain why anxiety sometimes feels physical as
              well as emotional. You might notice:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>A faster heartbeat or feeling your heart pounding.</li>
              <li>Breathing that feels quicker or shallower than usual.</li>
              <li>Tightness in your shoulders, chest or stomach.</li>
              <li>Feeling restless, shaky or on edge.</li>
              <li>Difficulty concentrating or settling your thoughts.</li>
              <li>Feeling tired after a period of worry or tension.</li>
            </ul>
            <p>
              Not everyone experiences the same symptoms. These feelings can
              also have other causes, so it is important not to assume that
              every physical symptom is anxiety.
            </p>
          </ArticleSection>

          <div className="rounded-3xl overflow-hidden my-12 shadow-sm">
            <WindowIllustration />
          </div>

          <ArticleSection title="How anxiety can affect everyday life">
            <p>
              Anxiety can influence how we think, feel and behave. Sometimes
              the changes are subtle, and we may not immediately connect them
              with how we are feeling.
            </p>
            <p>For example, you might find yourself:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Replaying conversations or worrying about what might happen.</li>
              <li>Putting off tasks because they feel difficult to face.</li>
              <li>Finding it harder to relax, even when you have time to rest.</li>
              <li>Feeling irritable or more sensitive than usual.</li>
              <li>Avoiding situations that make you feel uncomfortable.</li>
              <li>Struggling to switch off at bedtime.</li>
            </ul>
            <p>
              Recognising these patterns is not about criticising yourself.
              It is about noticing what might be happening so you can begin
              responding with patience rather than frustration.
            </p>
          </ArticleSection>

          <ArticleSection title="What can contribute to anxiety?">
            <p>
              There is rarely one explanation that applies to everyone.
              Anxiety can be influenced by a combination of life experiences,
              circumstances, physical factors and patterns of thinking.
            </p>
            <p>Some possible contributors include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Work pressures, financial worries or family responsibilities.</li>
              <li>Major life changes or uncertainty about the future.</li>
              <li>Feeling overwhelmed by too many demands.</li>
              <li>Poor sleep or a lack of time to rest.</li>
              <li>Health concerns or difficult personal experiences.</li>
              <li>Periods of prolonged stress.</li>
            </ul>
            <p>
              Sometimes you may be able to identify a trigger. At other times,
              the feeling may appear without a clear reason. Both experiences
              are valid.
            </p>
          </ArticleSection>

          <ArticleSection title="Five gentle ways to manage anxious moments">
            <p>
              There is no single technique that works for everyone. The aim
              is not to force anxiety away, but to find small, manageable ways
              to support yourself when things feel difficult.
            </p>

            <h3 className="text-lg font-semibold text-[#294B32]">
              1. Slow down your breathing
            </h3>
            <p>
              When you feel anxious, you may notice that your breathing
              becomes quicker or shallower. Gently bringing your attention
              back to your breath can help you pause.
            </p>
            <p>
              Try breathing in comfortably and breathing out slowly. There is
              no need to take unusually deep breaths or hold your breath.
              Keep the rhythm comfortable and stop if you feel dizzy or
              uncomfortable.
            </p>

            <h3 className="text-lg font-semibold text-[#294B32]">
              2. Bring your attention to the present
            </h3>
            <p>
              Worry often pulls our attention towards what might happen next.
              A grounding exercise can help you reconnect with what is around
              you right now.
            </p>
            <p>
              Look around and gently notice five things you can see, four
              things you can feel and three things you can hear. Take your
              time. You do not need to get it perfect.
            </p>

            <h3 className="text-lg font-semibold text-[#294B32]">
              3. Make space for your thoughts
            </h3>
            <p>
              Writing down what is worrying you can sometimes make things
              feel less tangled. You might ask yourself: What am I worried
              about? What do I know for certain? Is there one small thing I
              can do next?
            </p>
            <p>
              You do not need to solve everything at once. Sometimes simply
              putting a thought into words is a useful first step.
            </p>

            <h3 className="text-lg font-semibold text-[#294B32]">
              4. Take one manageable step
            </h3>
            <p>
              When everything feels overwhelming, try breaking a task into
              smaller parts. Rather than thinking about the whole day, focus
              on the next ten minutes or one simple action.
            </p>
            <p>
              A short walk, making a drink, opening a window or contacting
              someone you trust can be a gentle place to begin.
            </p>

            <h3 className="text-lg font-semibold text-[#294B32]">
              5. Give yourself permission to rest
            </h3>
            <p>
              Rest is not something you have to earn. Allowing yourself a
              little quiet time, taking a break from screens or listening to
              something calming may help you create space away from daily
              demands.
            </p>
            <p>
              Try to approach yourself with the same patience you would offer
              a friend who was having a difficult day.
            </p>
          </ArticleSection>

          <div className="rounded-3xl overflow-hidden my-12 shadow-sm">
            <JournalIllustration />
          </div>

          <ArticleSection title="Understanding your own patterns">
            <p>
              Taking a moment to notice when anxiety appears can help you
              understand your own experiences.
            </p>
            <p>You could reflect on a few gentle questions:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>When do I tend to feel most anxious?</li>
              <li>What is happening around me at those times?</li>
              <li>What do I notice in my body?</li>
              <li>What thoughts tend to come up?</li>
              <li>What has helped me feel a little steadier before?</li>
            </ul>
            <p>
              You do not need to answer every question. Even noticing one
              pattern can help you decide what support might be useful.
            </p>
          </ArticleSection>

          <section className="my-12 rounded-3xl bg-[#e9eee5] p-7 md:p-9">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full bg-white p-3">
                <Leaf className="text-[#294B32]" size={23} />
              </div>
              <h2 className="text-2xl font-semibold text-[#294B32]">
                How Mind Reliever can support your wellbeing
              </h2>
            </div>
            <p className="leading-8 text-[#50594e] mb-5">
              Understanding how you feel is a useful starting point. Mind
              Reliever is designed to offer simple, accessible wellbeing
              activities that can help you make a little space for yourself
              during the day.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Wind className="shrink-0 mt-1 text-[#56775a]" size={21} />
                <div>
                  <h3 className="font-semibold text-[#294B32]">
                    Breathing exercises
                  </h3>
                  <p className="text-sm leading-7 text-[#596557]">
                    Guided breathing activities to help you pause and focus
                    on a comfortable breathing rhythm.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Heart className="shrink-0 mt-1 text-[#56775a]" size={21} />
                <div>
                  <h3 className="font-semibold text-[#294B32]">
                    Relaxation and calming audio
                  </h3>
                  <p className="text-sm leading-7 text-[#596557]">
                    Gentle audio experiences and relaxation activities to
                    create moments of calm.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="shrink-0 mt-1 text-[#56775a]" size={21} />
                <div>
                  <h3 className="font-semibold text-[#294B32]">
                    Everyday wellbeing activities
                  </h3>
                  <p className="text-sm leading-7 text-[#596557]">
                    Simple exercises and check-ins to help you reflect on how
                    you are feeling and build supportive routines.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-sm leading-7 text-[#596557] mt-5">
              Mind Reliever is a wellbeing companion, not a medical service or
              a replacement for professional support.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 mt-6 rounded-full bg-[#294B32] text-white px-6 py-3 font-medium hover:bg-[#203e31] transition-colors"
            >
              Explore Mind Reliever
              <ArrowRight size={17} />
            </Link>
          </section>

          <ArticleSection title="When to seek extra support">
            <p>
              If anxiety is persistent, difficult to manage or affecting your
              relationships, work, sleep or everyday activities, it may help
              to speak with someone.
            </p>
            <p>
              You could start by talking to your GP. They can listen to your
              concerns, discuss what you are experiencing and help you explore
              appropriate support.
            </p>
            <p>
              You do not have to wait until things feel unbearable before
              asking for help. Reaching out is a positive step, and support
              is available.
            </p>
            <div className="rounded-2xl border border-[#e2e5da] bg-white p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-[#294B32] mb-1">
                  NHS: Anxiety, fear and panic
                </h3>
                <p className="text-sm leading-6 text-[#687466]">
                  Information about anxiety, symptoms and where to find help.
                </p>
                <a
                  href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-[#426b48] hover:underline"
                >
                  Read NHS guidance <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="border-t border-[#e8e9e1] pt-4">
                <h3 className="font-semibold text-[#294B32] mb-1">
                  Every Mind Matters
                </h3>
                <p className="text-sm leading-6 text-[#687466]">
                  Practical NHS advice and support for looking after your
                  mental wellbeing.
                </p>
                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-[#426b48] hover:underline"
                >
                  Explore Every Mind Matters <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </ArticleSection>

          <section className="border-t border-[#e2e5da] pt-8 mt-12">
            <h2 className="text-2xl font-semibold text-[#294B32] mb-4">
              A final thought
            </h2>
            <p className="leading-8 text-[#50594e]">
              Anxiety can make ordinary moments feel difficult, but you do
              not have to work everything out at once. Start by noticing how
              you feel, give yourself a little patience and choose one small
              step that feels manageable today.
            </p>
            <p className="leading-8 text-[#50594e] mt-4">
              Progress does not have to be dramatic to matter. Sometimes
              making a little space to pause is enough for a beginning.
            </p>
          </section>

          <div className="mt-12 rounded-2xl bg-[#eeeee5] p-5 text-sm leading-7 text-[#697364]">
            <strong className="text-[#465447]">Wellbeing disclaimer:</strong>{" "}
            This article is for general information and wellbeing purposes
            only. It is not intended to diagnose, treat or replace advice from
            a qualified healthcare professional. If you are concerned about
            your health or wellbeing, please seek appropriate professional
            advice.
          </div>

          <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4">
            <Link
              to="/resources"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cbd4c7] px-6 py-3 text-[#294B32] font-medium hover:bg-[#eeeee5]"
            >
              <ArrowLeft size={17} />
              Back to Articles & Resources
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#294B32] text-white px-6 py-3 font-medium hover:bg-[#203e31]"
            >
              Mind Reliever home
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </article>

      <footer className="border-t border-[#e5e5d9] py-8 px-5 text-center text-sm text-[#778073]">
        <p>© 2026 Mind Reliever. All rights reserved.</p>
        <p className="mt-2">
          Mind Reliever is a wellbeing companion and is not a substitute for
          professional healthcare.
        </p>
      </footer>
    </main>
  );
}

