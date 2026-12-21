
import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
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
        title:
          "Understanding Anxiety: What It Feels Like and How to Manage It | Mind Reliever",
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

function ArticleSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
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
      {/* Header */}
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

      {/* Article */}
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
            happening, recognising how it affects us and finding small ways
            to respond can help us feel a little more in control.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#7b8377]">
            <span>By Mind Reliever</span>
            <span>·</span>
            <time dateTime="2026-12-21">21 December 2026</time>
          </div>
        </div>

        {/* Main photographic image */}
        <figure className="rounded-3xl overflow-hidden mb-12 shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1761502186315-71b01e7389cb?auto=format&fit=crop&w=1800&q=85"
            alt="Sunlight shining through trees onto a peaceful woodland path"
            className="w-full h-[260px] md:h-[420px] object-cover"
            loading="eager"
          />
        </figure>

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
              These reactions are intended to protect you, even when there
              is no immediate physical danger.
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

          {/* Second photographic image */}
          <figure className="rounded-3xl overflow-hidden my-12 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1749731893316-61407e440300?auto=format&fit=crop&w=1400&q=85"
              alt="A woman enjoying a quiet moment with a cup of tea beside a window"
              className="w-full h-[280px] md:h-[420px] object-cover object-center"
              loading="lazy"
            />
          </figure>

          <ArticleSection title="How anxiety can affect everyday life">
            <p>
              Anxiety can influence how we think, feel and behave. Sometimes
              the changes are subtle, and we may not immediately connect them
              with how we are feeling.
            </p>
            <p>For example, you might find yourself:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Replaying conversations or worrying about what might happen.
              </li>
              <li>
                Putting off tasks because they feel difficult to face.
              </li>
              <li>
                Finding it harder to relax, even when you have time to rest.
              </li>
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
              <li>
                Work pressures, financial worries or family responsibilities.
              </li>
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
              Try breathing in comfortably and breathing out slowly. There
              is no need to take unusually deep breaths or hold your breath.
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

          {/* Third photographic image */}
          <figure className="rounded-3xl overflow-hidden my-12 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1728931710303-b14d84dc1550?auto=format&fit=crop&w=1400&q=85"
              alt="A person holding a warm drink and reading a book"
              className="w-full h-[260px] md:h-[380px] object-cover"
              loading="lazy"
            />
          </figure>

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

          {/* Mind Reliever section */}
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
                <CheckCircle2
                  className="shrink-0 mt-1 text-[#56775a]"
                  size={21}
                />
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
              Mind Reliever is a wellbeing companion, not a medical service
              or a replacement for professional support.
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

          {/* Disclaimer */}
          <div className="mt-12 rounded-2xl bg-[#eeeee5] p-5 text-sm leading-7 text-[#697364]">
            <strong className="text-[#465447]">
              Wellbeing disclaimer:
            </strong>{" "}
            This article is for general information and wellbeing purposes
            only. It is not intended to diagnose, treat or replace advice
            from a qualified healthcare professional. If you are concerned
            about your health or wellbeing, please seek appropriate
            professional advice.
          </div>

          {/* Bottom navigation */}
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

      {/* Footer */}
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

