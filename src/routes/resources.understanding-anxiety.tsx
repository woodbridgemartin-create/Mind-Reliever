
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Heart,
  Leaf,
  Wind,
} from "lucide-react";

export const Route = createFileRoute(
  "/resources/understanding-anxiety"
)({
  head: () => ({
    meta: [
      { title: "Understanding anxiety | Mind Reliever" },
      {
        name: "description",
        content:
          "Understand everyday anxiety, how it can affect you and practical ways to find moments of calm and support your wellbeing.",
      },
    ],
  }),
  component: UnderstandingAnxietyPage,
});

function WoodlandIllustration() {
  return (
    <svg
      viewBox="0 0 900 360"
      role="img"
      aria-label="A peaceful illustrated woodland landscape"
      className="w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="900" height="360" fill="#e8ece3" />
      <circle cx="700" cy="100" r="48" fill="#d2ddc8" />
      <path
        d="M0 260 Q180 180 360 255 T720 235 T900 250 V360 H0Z"
        fill="#bdcdb5"
      />
      <path
        d="M0 300 Q200 230 420 295 T900 275 V360 H0Z"
        fill="#8fa68b"
      />
      {[100, 210, 740, 830].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y={i % 2 === 0 ? 170 : 190}
            width="13"
            height="140"
            rx="6"
            fill="#657e63"
          />
          <circle
            cx={x + 6}
            cy={i % 2 === 0 ? 160 : 180}
            r={i % 2 === 0 ? 54 : 43}
            fill="#789477"
          />
        </g>
      ))}
      <path
        d="M380 360 Q440 280 510 290 Q570 300 620 360"
        fill="#e6e3d4"
      />
    </svg>
  );
}

function WindowIllustration() {
  return (
    <svg
      viewBox="0 0 700 420"
      role="img"
      aria-label="A person sitting quietly beside a window"
      className="w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="700" height="420" fill="#e8ece3" />
      <rect x="390" y="35" width="230" height="265" rx="5" fill="#c4d3bf" />
      <rect x="405" y="50" width="200" height="235" fill="#f5f3ea" />
      <path d="M505 50 V285 M405 170 H605" stroke="#a6b9a1" strokeWidth="9" />
      <circle cx="515" cy="105" r="27" fill="#d9c99e" />
      <path
        d="M405 260 Q470 205 530 250 T605 240 V285 H405Z"
        fill="#b1c6a9"
      />
      <rect x="70" y="315" width="560" height="20" rx="10" fill="#a1ae99" />
      <rect x="110" y="335" width="15" height="65" fill="#788b73" />
      <rect x="575" y="335" width="15" height="65" fill="#788b73" />
      <path
        d="M225 315 Q210 245 270 210 Q330 180 365 250 L380 315Z"
        fill="#526d56"
      />
      <circle cx="295" cy="165" r="43" fill="#d5b69a" />
      <path
        d="M252 162 Q250 105 305 115 Q350 125 337 175 Q315 140 252 162"
        fill="#4c5749"
      />
      <path
        d="M245 215 Q290 190 340 220 L375 315 H210Z"
        fill="#8da18a"
      />
    </svg>
  );
}

function JournalIllustration() {
  return (
    <svg
      viewBox="0 0 700 330"
      role="img"
      aria-label="An open journal, a cup of tea and a plant"
      className="w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="700" height="330" fill="#e8ece3" />
      <ellipse cx="345" cy="275" rx="235" ry="22" fill="#cbd6c5" />
      <path
        d="M145 115 Q245 80 345 125 V260 Q245 215 145 250Z"
        fill="#f7f6f0"
        stroke="#a7b89f"
        strokeWidth="4"
      />
      <path
        d="M345 125 Q445 80 545 115 V250 Q445 215 345 260Z"
        fill="#f7f6f0"
        stroke="#a7b89f"
        strokeWidth="4"
      />
      {[165, 190, 215].map((y) => (
        <path
          key={y}
          d={`M180 ${y} Q250 ${y - 12} 315 ${y}`}
          stroke="#b8c5b2"
          strokeWidth="3"
          fill="none"
        />
      ))}
      {[165, 190, 215].map((y) => (
        <path
          key={y}
          d={`M375 ${y} Q445 ${y - 12} 510 ${y}`}
          stroke="#b8c5b2"
          strokeWidth="3"
          fill="none"
        />
      ))}
      <circle cx="560" cy="105" r="43" fill="#f7f6f0" />
      <path d="M598 95 Q645 95 625 135 Q610 150 592 135" fill="none" stroke="#a5b49e" strokeWidth="9" />
      <path d="M550 65 Q580 35 575 65" stroke="#a5b49e" strokeWidth="3" fill="none" />
      <path d="M85 210 Q65 140 100 120 Q130 160 85 210" fill="#8ca38a" />
      <path d="M85 210 Q125 125 150 145 Q145 185 85 210" fill="#718e70" />
      <path d="M85 210 V270" stroke="#718e70" strokeWidth="6" />
    </svg>
  );
}

function SectionHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="mt-14 text-2xl font-semibold tracking-tight text-[#293b2e] sm:text-3xl">
      {children}
    </h2>
  );
}

function UnderstandingAnxietyPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f0] text-[#293b2e]">
      <header className="border-b border-black/[0.06]">
        <div className="mx-auto flex h-[85px] max-w-[1100px] items-center justify-between px-5 sm:px-8">
          <Link to="/">
            <img
              src="/images/mind-reliever-logo.png"
              alt="Mind Reliever"
              className="h-14 w-auto max-w-[220px] object-contain"
            />
          </Link>
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm text-[#68766a] hover:text-[#203e31]"
          >
            <ArrowLeft size={16} />
            All articles
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-[850px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#788277]">
          <span className="font-semibold uppercase tracking-[1.8px] text-[#718b70]">
            Understanding wellbeing
          </span>
          <span>21 December 2026</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} />
            8 minute read
          </span>
        </div>

        <h1 className="mt-7 text-4xl font-medium leading-tight tracking-[-1.8px] text-[#293b2e] sm:text-6xl">
          Understanding anxiety
        </h1>

        <p className="mt-7 text-lg leading-8 text-[#68766a] sm:text-xl">
          Explore everyday anxiety, how it can affect us and practical ways
          to understand what we are feeling.
        </p>

        <div className="mt-10 overflow-hidden rounded-sm">
          <WoodlandIllustration />
        </div>

        <div className="mt-12 flex items-center gap-3 border-b border-[#e2e3d9] pb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2e9dc] text-[#526d56]">
            <Leaf size={19} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#344638]">
              Mind Reliever
            </p>
            <p className="text-xs text-[#879184]">
              Wellbeing information and practical guidance
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-6 text-[15px] leading-8 text-[#58665a]">
          <p>
            Anxiety is something many of us experience at different points
            in life. It can appear before an important event, during a
            difficult period or sometimes without an obvious reason.
          </p>
          <p>
            Although anxiety can feel uncomfortable, it is a natural human
            response. Understanding what it is, recognising how it affects
            us and learning ways to respond can help us feel more informed
            and better equipped to look after ourselves.
          </p>
        </div>

        <SectionHeading>What is anxiety?</SectionHeading>
        <div className="mt-6 space-y-5 text-[15px] leading-8 text-[#58665a]">
          <p>
            Anxiety is our body's response to feeling worried, threatened
            or under pressure. It is closely connected to our natural
            protective response, sometimes described as the fight, flight
            or freeze response.
          </p>
          <p>
            In certain situations, this response can be useful. It can
            make us more alert and help us prepare for something
            challenging. However, when feelings of anxiety become frequent,
            overwhelming or difficult to manage, they can begin to affect
            everyday life.
          </p>
        </div>

        <div className="my-10 rounded-sm bg-[#e8ece3] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[1.8px] text-[#718b70]">
            A helpful reminder
          </p>
          <p className="mt-4 text-xl leading-8 text-[#344638]">
            Feeling anxious does not mean you are weak or that you are
            doing something wrong. It is a human experience, and you
            deserve patience and understanding.
          </p>
        </div>

        <SectionHeading>How can anxiety affect us?</SectionHeading>
        <p className="mt-6 text-[15px] leading-8 text-[#58665a]">
          Anxiety can affect people in different ways. Sometimes the
          changes are physical, sometimes emotional, and sometimes they
          influence the way we think or behave.
        </p>

        <div className="my-9 overflow-hidden rounded-sm">
          <WindowIllustration />
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Physical feelings",
              items: [
                "A faster heartbeat",
                "Muscle tension",
                "Feeling restless or shaky",
                "Changes in breathing",
                "Difficulty sleeping",
              ],
            },
            {
              title: "Thoughts and emotions",
              items: [
                "Constant worrying",
                "Difficulty concentrating",
                "Feeling overwhelmed",
                "Expecting something to go wrong",
                "Finding it difficult to switch off",
              ],
            },
          ].map((group) => (
            <div
              key={group.title}
              className="border border-[#e2e3d9] bg-white/50 p-6"
            >
              <h3 className="font-semibold text-[#344638]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-6 text-[#68766a]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-[#82977c]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-7 text-[15px] leading-8 text-[#58665a]">
          You may experience some of these feelings, many of them or
          none at all. Everyone's experience is different. These
          examples are not a diagnosis.
        </p>

        <SectionHeading>What can contribute to anxiety?</SectionHeading>
        <p className="mt-6 text-[15px] leading-8 text-[#58665a]">
          There is rarely one single explanation for anxiety. A
          combination of experiences, circumstances and personal
          factors can contribute to how we feel.
        </p>

        <ul className="mt-6 space-y-4 text-[15px] leading-7 text-[#58665a]">
          {[
            "Work pressures, responsibilities or financial worries.",
            "Changes in relationships, family life or personal circumstances.",
            "Uncertainty about the future or fear of the unknown.",
            "Poor sleep, tiredness or a lack of time to rest.",
            "Difficult or stressful experiences, both past and present.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[#82977c]" />
              {item}
            </li>
          ))}
        </ul>

        <SectionHeading>Five gentle ways to respond to anxiety</SectionHeading>
        <p className="mt-6 text-[15px] leading-8 text-[#58665a]">
          There is no single solution that works for everyone. However,
          small, manageable steps can sometimes help you create a little
          more space when things feel overwhelming.
        </p>

        <div className="mt-9 space-y-8">
          {[
            {
              number: "01",
              title: "Pause and notice how you feel",
              text: "Rather than immediately trying to push a feeling away, take a moment to recognise it. You might quietly acknowledge that you are feeling worried, tense or overwhelmed. Simply noticing what is happening can be a useful starting point.",
            },
            {
              number: "02",
              title: "Give yourself a moment to breathe",
              text: "Find a comfortable position and allow your breathing to settle naturally. If it feels comfortable, try breathing gently and slowly without forcing or holding your breath. Stop if you feel dizzy or uncomfortable.",
            },
            {
              number: "03",
              title: "Bring your attention to the present",
              text: "When thoughts are racing, gently notice what is around you. Identify a few things you can see, hear or feel. This simple grounding exercise may help bring your attention back to the present moment.",
            },
            {
              number: "04",
              title: "Make room for rest",
              text: "Rest does not need to be complicated. A short walk, a quiet moment away from screens, listening to something calming or taking a break can all provide an opportunity to slow down.",
            },
            {
              number: "05",
              title: "Talk to someone you trust",
              text: "You do not have to work everything out alone. Sharing how you feel with a friend, family member or someone you trust may help you feel less isolated. Professional support is also available when you need it.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="flex gap-5 border-b border-[#e2e3d9] pb-7"
            >
              <span className="pt-1 text-sm font-semibold tracking-widest text-[#82977c]">
                {item.number}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-[#344638]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-7 text-[#68766a]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="my-12 overflow-hidden rounded-sm">
          <JournalIllustration />
        </div>

        <SectionHeading>How Mind Reliever can support your wellbeing</SectionHeading>
        <p className="mt-6 text-[15px] leading-8 text-[#58665a]">
          At Mind Reliever, we believe that making a little space for
          yourself can be a positive part of everyday life.
        </p>
        <p className="mt-5 text-[15px] leading-8 text-[#58665a]">
          Our app brings together simple wellbeing tools designed to
          help you pause, reflect and build moments of calm into your
          routine.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              icon: Wind,
              title: "Breathing exercises",
              text: "Guided breathing activities to help you take a moment and slow down.",
            },
            {
              icon: Heart,
              title: "Relaxation",
              text: "Relaxation activities and calming audio for quieter moments.",
            },
            {
              icon: Leaf,
              title: "Ambient sounds",
              text: "Gentle background sounds to accompany rest or relaxation.",
            },
            {
              icon: BookOpen,
              title: "15-day programme",
              text: "A structured programme with daily lessons and opportunities to reflect.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="border border-[#e2e3d9] bg-white/50 p-6"
              >
                <Icon size={22} className="text-[#718b70]" />
                <h3 className="mt-4 font-semibold text-[#344638]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#788277]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-7 text-sm leading-7 text-[#788277]">
          Mind Reliever is designed to complement everyday wellbeing.
          It is not a medical treatment, diagnostic service or
          replacement for professional mental health support.
        </p>

        <SectionHeading>When might it help to seek support?</SectionHeading>
        <p className="mt-6 text-[15px] leading-8 text-[#58665a]">
          If anxiety is affecting your daily activities, relationships,
          sleep or ability to manage everyday responsibilities, consider
          speaking to your GP or another qualified healthcare
          professional.
        </p>
        <p className="mt-5 text-[15px] leading-8 text-[#58665a]">
          You do not need to wait until things feel unbearable before
          asking for help. Support is available, and talking to someone
          can be an important first step.
        </p>

        <div className="mt-10 border border-[#dce3d8] bg-[#edf0e9] p-7 sm:p-9">
          <h3 className="text-xl font-semibold text-[#344638]">
            Further information from the NHS
          </h3>
          <p className="mt-3 text-sm leading-7 text-[#68766a]">
            For trusted information about anxiety, symptoms and
            available support, visit these NHS resources:
          </p>
          <div className="mt-6 space-y-4">
            <a
              href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 border-b border-[#d5ded0] pb-4 text-sm font-semibold text-[#526d56] hover:text-[#203e31]"
            >
              Anxiety, fear and panic – NHS
              <ArrowRight size={16} />
            </a>
            <a
              href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 text-sm font-semibold text-[#526d56] hover:text-[#203e31]"
            >
              Anxiety – Every Mind Matters
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-[#e2e3d9] pt-8">
          <p className="text-xs font-semibold uppercase tracking-[1.8px] text-[#82917f]">
            A final thought
          </p>
          <p className="mt-4 text-2xl font-medium leading-9 text-[#344638]">
            You do not have to change everything today. Sometimes,
            making a little space for yourself is a good place to begin.
          </p>
        </div>

        <div className="mt-12">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 rounded-full bg-[#203e31] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#365844]"
          >
            <ArrowLeft size={16} />
            Back to all articles
          </Link>
        </div>
      </article>

      <footer className="bg-[#17251f] px-5 py-9 text-center text-xs text-white/45">
        <Link to="/" className="text-white/75 hover:text-white">
          Mind Reliever
        </Link>
        <p className="mt-3">
          © {new Date().getFullYear()} Mind Reliever. All rights reserved.
        </p>
        <p className="mt-2">
          General wellbeing information, not a substitute for professional support.
        </p>
      </footer>
    </main>
  );
}
