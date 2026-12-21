
import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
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
      { title: "Understanding anxiety: A practical guide | Mind Reliever" },
      {
        name: "description",
        content:
          "A practical guide to understanding anxiety, recognising how it affects your mind and body, and exploring gentle ways to manage everyday worries.",
      },
    ],
  }),
  component: UnderstandingAnxietyPage,
});

function WoodlandIllustration() {
  return (
    <svg viewBox="0 0 900 380" role="img" aria-label="A peaceful woodland landscape" className="block w-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="900" height="380" fill="#e8ece3" />
      <circle cx="700" cy="100" r="48" fill="#d2ddc8" />
      <path d="M0 260 Q180 180 360 255 T720 235 T900 250 V380 H0Z" fill="#bdcdb5" />
      <path d="M0 310 Q200 230 420 295 T900 275 V380 H0Z" fill="#8fa68b" />
      {[100, 210, 740, 830].map((x, i) => (
        <g key={x}>
          <rect x={x} y={i % 2 === 0 ? 170 : 190} width="13" height="150" rx="6" fill="#657e63" />
          <circle cx={x + 6} cy={i % 2 === 0 ? 160 : 180} r={i % 2 === 0 ? 54 : 43} fill="#789477" />
        </g>
      ))}
      <path d="M380 380 Q440 280 510 290 Q570 300 620 380" fill="#e6e3d4" />
    </svg>
  );
}

function WindowIllustration() {
  return (
    <svg viewBox="0 0 700 420" role="img" aria-label="A person sitting quietly beside a window" className="block w-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="420" fill="#e8ece3" />
      <rect x="390" y="35" width="230" height="265" rx="5" fill="#c4d3bf" />
      <rect x="405" y="50" width="200" height="235" fill="#f5f3ea" />
      <path d="M505 50 V285 M405 170 H605" stroke="#a6b9a1" strokeWidth="9" />
      <circle cx="515" cy="105" r="27" fill="#d9c99e" />
      <path d="M405 260 Q470 205 530 250 T605 240 V285 H405Z" fill="#b1c6a9" />
      <rect x="70" y="315" width="560" height="20" rx="10" fill="#a1ae99" />
      <rect x="110" y="335" width="15" height="65" fill="#788b73" />
      <rect x="575" y="335" width="15" height="65" fill="#788b73" />
      <path d="M225 315 Q210 245 270 210 Q330 180 365 250 L380 315Z" fill="#526d56" />
      <circle cx="295" cy="165" r="43" fill="#d5b69a" />
      <path d="M252 162 Q250 105 305 115 Q350 125 337 175 Q315 140 252 162" fill="#4c5749" />
      <path d="M245 215 Q290 190 340 220 L375 315 H210Z" fill="#8da18a" />
    </svg>
  );
}

function JournalIllustration() {
  return (
    <svg viewBox="0 0 700 330" role="img" aria-label="An open journal and a cup of tea" className="block w-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="330" fill="#e8ece3" />
      <ellipse cx="345" cy="275" rx="235" ry="22" fill="#cbd6c5" />
      <path d="M145 115 Q245 80 345 125 V260 Q245 215 145 250Z" fill="#f7f6f0" stroke="#a7b89f" strokeWidth="4" />
      <path d="M345 125 Q445 80 545 115 V250 Q445 215 345 260Z" fill="#f7f6f0" stroke="#a7b89f" strokeWidth="4" />
      {[165, 190, 215].map((y) => (
        <path key={y} d={`M180 ${y} Q250 ${y - 12} 315 ${y}`} stroke="#b8c5b2" strokeWidth="3" fill="none" />
      ))}
      {[165, 190, 215].map((y) => (
        <path key={y} d={`M375 ${y} Q445 ${y - 12} 510 ${y}`} stroke="#b8c5b2" strokeWidth="3" fill="none" />
      ))}
      <circle cx="560" cy="105" r="43" fill="#f7f6f0" />
      <path d="M598 95 Q645 95 625 135 Q610 150 592 135" fill="none" stroke="#a5b49e" strokeWidth="9" />
      <path d="M85 210 Q65 140 100 120 Q130 160 85 210" fill="#8ca38a" />
      <path d="M85 210 Q125 125 150 145 Q145 185 85 210" fill="#718e70" />
      <path d="M85 210 V270" stroke="#718e70" strokeWidth="6" />
    </svg>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-14 text-2xl font-semibold tracking-tight text-[#293b2e] sm:text-3xl">
      {children}
    </h2>
  );
}

function ArticleParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 text-[15px] leading-8 text-[#58665a]">
      {children}
    </p>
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
          <Link to="/resources" className="inline-flex items-center gap-2 text-sm text-[#68766a] hover:text-[#203e31]">
            <ArrowLeft size={16} />
            All articles
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-[850px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#788277]">
          <span className="font-semibold uppercase tracking-[1.8px] text-[#718b70]">Understanding wellbeing</span>
          <span>21 December 2026</span>
          <span className="inline-flex items-center gap-1"><Clock size={13} /> 8–10 minute read</span>
        </div>

        <h1 className="mt-7 text-4xl font-medium leading-tight tracking-[-1.8px] text-[#293b2e] sm:text-6xl">
          Understanding anxiety
        </h1>

        <p className="mt-7 text-lg leading-8 text-[#68766a] sm:text-xl">
          Why we experience it, how it affects us and what we can do to find a little more calm in everyday life.
        </p>

        <div className="mt-10 overflow-hidden rounded-sm">
          <WoodlandIllustration />
        </div>

        <div className="mt-10 flex items-center gap-3 border-b border-[#e2e3d9] pb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2e9dc] text-[#526d56]">
            <Leaf size={19} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#344638]">Mind Reliever</p>
            <p className="text-xs text-[#879184]">Wellbeing information and practical guidance</p>
          </div>
        </div>

        <SectionHeading>First, what does anxiety actually mean?</SectionHeading>

        <ArticleParagraph>
          Most of us know what it feels like to worry. Perhaps you have an important appointment coming up, you are waiting for news, or you are facing a situation that feels uncertain. You might notice your thoughts becoming busier, your body feeling tense or a sense of unease that is difficult to explain.
        </ArticleParagraph>

        <ArticleParagraph>
          These experiences can be part of anxiety. Anxiety is a natural human response to situations we perceive as stressful, uncertain or threatening. It is not automatically a sign that something is wrong with us. In fact, the response has an important purpose: it helps prepare us to deal with challenges and potential danger.
        </ArticleParagraph>

        <ArticleParagraph>
          The difficulty can arise when that response becomes too frequent, feels overwhelming or continues even when there is no immediate danger. Instead of helping us prepare for a particular situation, worry can begin to take up space in our everyday lives.
        </ArticleParagraph>

        <ArticleParagraph>
          It is also worth remembering that anxiety is not the same for everyone. One person might experience racing thoughts, another might notice physical tension, while someone else may simply feel that they cannot properly relax. There is no single way that anxiety has to look or feel.
        </ArticleParagraph>

        <div className="my-10 border-l-4 border-[#82977c] bg-[#e8ece3] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[1.8px] text-[#718b70]">Something to remember</p>
          <p className="mt-4 text-xl leading-8 text-[#344638]">
            Experiencing anxiety does not make you weak. It is a human response, and understanding it can be a helpful first step towards looking after yourself.
          </p>
        </div>

        <SectionHeading>Why does anxiety happen?</SectionHeading>

        <ArticleParagraph>
          Our brains are constantly taking in information and trying to make sense of what is happening around us. When something seems uncertain or potentially threatening, the body can activate its natural stress response.
        </ArticleParagraph>

        <ArticleParagraph>
          You may have heard this described as the fight, flight or freeze response. It is an automatic system that prepares the body to respond. Your heart may beat faster, your breathing may change and your muscles may become tense. You might become more alert to what is happening around you.
        </ArticleParagraph>

        <ArticleParagraph>
          This response can be useful when we need to react to a genuine danger or meet a demanding challenge. However, the same system can also respond to everyday pressures: a difficult conversation, financial worries, a busy workload or uncertainty about the future.
        </ArticleParagraph>

        <ArticleParagraph>
          Sometimes we can identify exactly what has triggered our anxiety. At other times, it can feel as though it has appeared from nowhere. Several smaller pressures may have built up over time, or tiredness and a lack of rest may make worries feel harder to manage.
        </ArticleParagraph>

        <SectionHeading>How anxiety can affect your mind and body</SectionHeading>

        <ArticleParagraph>
          Anxiety is not just a feeling in your thoughts. It can affect the body as well. Understanding some of the common experiences may help you recognise what is happening, rather than feeling confused or frustrated by it.
        </ArticleParagraph>

        <div className="mt-9 overflow-hidden rounded-sm">
          <WindowIllustration />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="border border-[#e2e3d9] bg-white/50 p-6">
            <h3 className="font-semibold text-[#344638]">Physical experiences</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Some people notice a faster heartbeat, muscle tension, sweating, trembling, stomach discomfort, changes in breathing, tiredness or difficulty sleeping.
            </p>
          </div>
          <div className="border border-[#e2e3d9] bg-white/50 p-6">
            <h3 className="font-semibold text-[#344638]">Thoughts and feelings</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Anxiety can involve repeated worrying, expecting the worst, difficulty concentrating, feeling overwhelmed, irritability or finding it hard to switch off.
            </p>
          </div>
        </div>

        <ArticleParagraph>
          Some people also change their behaviour when they feel anxious. They might avoid particular situations, put off tasks, repeatedly seek reassurance or withdraw from activities they usually enjoy.
        </ArticleParagraph>

        <ArticleParagraph>
          These experiences can overlap, and they do not necessarily mean that someone has an anxiety disorder. They are examples of things people can experience when feeling anxious. If symptoms are persistent, severe or affecting daily life, it is worth discussing them with a healthcare professional.
        </ArticleParagraph>

        <SectionHeading>Everyday situations that can contribute to anxiety</SectionHeading>

        <ArticleParagraph>
          There is rarely one explanation that applies to everyone. Anxiety can be influenced by our circumstances, experiences, health, relationships and the pressures we are managing.
        </ArticleParagraph>

        <ArticleParagraph>
          Work and financial responsibilities can create a sense of constant pressure. Family changes, relationship difficulties or caring responsibilities may leave us feeling that there is little time to think about our own needs. Major life changes can also bring uncertainty, even when those changes are positive.
        </ArticleParagraph>

        <ArticleParagraph>
          Sometimes it is not one major event but a collection of smaller things. A poor night's sleep, a busy day, an unresolved worry and not having enough time to rest can gradually make everything feel more difficult.
        </ArticleParagraph>

        <ArticleParagraph>
          It can be useful to notice patterns without judging yourself. You might begin to recognise that your worries feel stronger when you are tired, when you have too much to do or when you have not had a proper break. That awareness can help you think about what might make your days feel more manageable.
        </ArticleParagraph>

        <SectionHeading>Five practical ways to respond when anxiety appears</SectionHeading>

        <ArticleParagraph>
          There is no instant fix for anxiety, and different approaches work for different people. The aim is not to force yourself to feel calm or to become frustrated when a technique does not work immediately. Instead, think of these ideas as gentle ways to support yourself.
        </ArticleParagraph>

        <div className="mt-9 space-y-9">
          <div className="border-b border-[#e2e3d9] pb-8">
            <p className="text-xs font-semibold tracking-[2px] text-[#82917f]">01 — NOTICE WHAT IS HAPPENING</p>
            <h3 className="mt-3 text-xl font-semibold text-[#344638]">Give the feeling a name</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              When anxiety appears, our first instinct can be to push it away or become frustrated with ourselves. Try pausing for a moment instead. Ask yourself: What am I noticing right now? Am I worried about something specific? Is my body tense? Have I been under pressure today?
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              You do not need to find an answer straight away. Simply recognising that you are feeling anxious can create a little distance between you and the worry. It can also help you respond with more understanding rather than criticism.
            </p>
          </div>

          <div className="border-b border-[#e2e3d9] pb-8">
            <p className="text-xs font-semibold tracking-[2px] text-[#82917f]">02 — MAKE SPACE TO BREATHE</p>
            <h3 className="mt-3 text-xl font-semibold text-[#344638]">Try gentle, comfortable breathing</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              When we feel under pressure, our breathing can become quicker or shallower. Taking a moment to pay attention to your breath may help you slow down and settle.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Find a comfortable position. Let your shoulders relax if you can. Breathe in gently, then breathe out slowly without forcing it. Continue at a comfortable pace for a short while. There is no need to take unusually deep breaths or hold your breath.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              If focusing on your breathing makes you uncomfortable or dizzy, stop and return to your normal breathing. You can try another approach instead.
            </p>
          </div>

          <div className="border-b border-[#e2e3d9] pb-8">
            <p className="text-xs font-semibold tracking-[2px] text-[#82917f]">03 — RETURN TO THE PRESENT</p>
            <h3 className="mt-3 text-xl font-semibold text-[#344638]">Use a simple grounding exercise</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Worries can pull our attention towards what might happen next. A grounding exercise is a way of gently bringing your attention back to where you are right now.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Look around and notice five things you can see. Then notice four things you can physically feel, such as your feet on the floor or your hands resting on your lap. Listen for three sounds around you. Take your time. You do not have to complete the exercise perfectly.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              The purpose is simply to give your attention something immediate and familiar to focus on, rather than trying to solve every worry at once.
            </p>
          </div>

          <div className="border-b border-[#e2e3d9] pb-8">
            <p className="text-xs font-semibold tracking-[2px] text-[#82917f]">04 — ALLOW TIME FOR REST</p>
            <h3 className="mt-3 text-xl font-semibold text-[#344638]">Make small breaks part of your day</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Rest does not have to mean taking a whole day off or making a big change to your routine. It might be a short walk, sitting somewhere quiet, listening to calming sounds or stepping away from your screen for a few minutes.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              Try to notice whether you are giving yourself any time that is not taken up by work, responsibilities or looking after other people. Small moments of rest can be worth making room for, even on busy days.
            </p>
          </div>

          <div className="pb-2">
            <p className="text-xs font-semibold tracking-[2px] text-[#82917f]">05 — STAY CONNECTED</p>
            <h3 className="mt-3 text-xl font-semibold text-[#344638]">Talk to someone you trust</h3>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              When we are anxious, it can be tempting to keep everything to ourselves. Talking to a friend, family member or someone you trust may help you feel heard and less alone.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#68766a]">
              You do not need to have all the answers before starting a conversation. You could simply explain that things have felt difficult lately and that you would appreciate someone listening.
            </p>
          </div>
        </div>

        <div className="my-12 overflow-hidden rounded-sm">
          <JournalIllustration />
        </div>

        <SectionHeading>Understanding your own patterns</SectionHeading>

        <ArticleParagraph>
          One useful step can be learning a little more about when anxiety tends to appear for you. This is not about analysing every thought or trying to control every feeling. It is about becoming more aware of the things that influence your wellbeing.
        </ArticleParagraph>

        <ArticleParagraph>
          You might find it helpful to keep a simple note of how you have been feeling. What was happening that day? Had you slept well? Were you dealing with a particular pressure? Did anything help you feel a little more settled?
        </ArticleParagraph>

        <ArticleParagraph>
          Over time, these observations may help you notice patterns. Perhaps you feel more overwhelmed when your schedule is too full, or you find that a short walk helps you take a step back from a difficult day. Small observations can help you make choices that better support your needs.
        </ArticleParagraph>

        <div className="my-9 border border-[#e2e3d9] bg-white/50 p-7 sm:p-9">
          <h3 className="text-lg font-semibold text-[#344638]">A few questions to reflect on</h3>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-[#68766a]">
            <li>When do I tend to feel most worried or overwhelmed?</li>
            <li>What has been taking up most of my attention recently?</li>
            <li>When did I last give myself a proper break?</li>
            <li>What small thing helps me feel more settled?</li>
            <li>Is there someone I could talk to about how I have been feeling?</li>
          </ul>
          <p className="mt-5 text-xs leading-6 text-[#879184]">
            You can think about these questions privately. There is no right or wrong answer.
          </p>
        </div>

        <SectionHeading>How Mind Reliever can support everyday wellbeing</SectionHeading>

        <ArticleParagraph>
          At Mind Reliever, we believe that looking after your wellbeing does not always have to begin with a major change. Sometimes it starts with making a little space in your day to pause, reflect and pay attention to how you are feeling.
        </ArticleParagraph>

        <ArticleParagraph>
          The Mind Reliever app brings together a collection of tools and activities designed to support everyday wellbeing. These are intended to complement your routine, giving you different ways to make time for yourself.
        </ArticleParagraph>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            { icon: Wind, title: "Breathing studio", text: "Guided breathing activities to help you take a comfortable pause." },
            { icon: Heart, title: "Relaxation tools", text: "Relaxation activities and audio for quieter moments." },
            { icon: Leaf, title: "Ambient sounds", text: "Background sounds to accompany rest, reflection or relaxation." },
            { icon: BookOpen, title: "15-day programme", text: "A structured programme with daily lessons and opportunities to reflect." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-[#e2e3d9] bg-white/50 p-6">
                <Icon size={23} className="text-[#718b70]" />
                <h3 className="mt-4 font-semibold text-[#344638]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#788277]">{item.text}</p>
              </div>
            );
          })}
        </div>

        <ArticleParagraph>
          You might choose to use a breathing exercise during a busy day, listen to ambient sounds when you want a quieter moment or work through a lesson when you have time to reflect. There is no requirement to do everything at once. The important thing is finding what feels useful and manageable for you.
        </ArticleParagraph>

        <ArticleParagraph>
          Mind Reliever is a wellbeing resource, not a treatment for anxiety or a replacement for advice from a qualified healthcare professional. Its tools are designed to complement, rather than replace, appropriate support.
        </ArticleParagraph>

        <SectionHeading>When is it a good idea to seek professional support?</SectionHeading>

        <ArticleParagraph>
          Occasional anxiety is something many people experience. However, if worry or anxious feelings are becoming difficult to manage, happening frequently or affecting your everyday life, it may be helpful to speak to your GP.
        </ArticleParagraph>

        <ArticleParagraph>
          You do not need to wait until things become unbearable before asking for help. A healthcare professional can listen to what you are experiencing, discuss possible next steps and help you understand what support may be appropriate.
        </ArticleParagraph>

        <ArticleParagraph>
          If you feel unable to keep yourself safe or need urgent mental health support, seek urgent help. In England, NHS 111 can direct you to urgent mental health support. If you or someone else is in immediate danger, call 999 or go to A&E.
        </ArticleParagraph>

        <div className="mt-10 border border-[#dce3d8] bg-[#edf0e9] p-7 sm:p-9">
          <h3 className="text-xl font-semibold text-[#344638]">Trusted information from the NHS</h3>
          <p className="mt-3 text-sm leading-7 text-[#68766a]">
            These NHS resources provide further information about anxiety, its symptoms and ways to find support.
          </p>
          <div className="mt-6 space-y-4">
            <a
              href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 border-b border-[#d5ded0] pb-4 text-sm font-semibold text-[#526d56] hover:text-[#203e31]"
            >
              Anxiety, fear and panic – NHS <ArrowRight size={16} />
            </a>
            <a
              href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 text-sm font-semibold text-[#526d56] hover:text-[#203e31]"
            >
              Anxiety – Every Mind Matters <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <SectionHeading>A final thought</SectionHeading>

        <ArticleParagraph>
          Understanding anxiety is not about expecting yourself to feel calm all the time. Life will always include uncertainty, responsibilities and difficult moments. The aim is to become a little more familiar with your own responses and to recognise when you might need to pause, make a change or ask for support.
        </ArticleParagraph>

        <ArticleParagraph>
          Be patient with yourself. You do not have to change everything today, and you do not need to find the perfect technique. Sometimes a small step, a conversation or a few quiet minutes can be a worthwhile place to begin.
        </ArticleParagraph>

        <div className="mt-12 border-t border-[#e2e3d9] pt-8">
          <p className="text-xs font-semibold uppercase tracking-[1.8px] text-[#82917f]">About this article</p>
          <p className="mt-3 text-sm leading-7 text-[#788277]">
            Written by Mind Reliever. Published 21 December 2026. This article provides general wellbeing information and is not a substitute for medical advice, diagnosis or treatment. If you have concerns about your health, speak to a qualified healthcare professional.
          </p>
        </div>

        <div className="mt-10">
          <Link to="/resources" className="inline-flex items-center gap-2 rounded-full bg-[#203e31] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#365844]">
            <ArrowLeft size={16} />
            Back to all articles
          </Link>
        </div>
      </article>

      <footer className="bg-[#17251f] px-5 py-9 text-center text-xs text-white/45">
        <Link to="/" className="text-white/75 hover:text-white">Mind Reliever</Link>
        <p className="mt-3">© {new Date().getFullYear()} Mind Reliever. All rights reserved.</p>
        <p className="mt-2">General wellbeing information, not a substitute for professional support.</p>
      </footer>
    </main>
  );
}

