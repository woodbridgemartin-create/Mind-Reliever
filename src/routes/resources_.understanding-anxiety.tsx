
import { createFileRoute, Link } from "@tanstack/react-router";

const articleUrl =
  "https://mindreliever.com/resources/understanding-anxiety";

const articleTitle = "Understanding anxiety";

const articleDescription =
  "Understand what anxiety is, why it happens, how it can affect everyday life and practical ways to look after your wellbeing.";

const publishedDate = "2026-12-21";
const modifiedDate = "2026-12-21";

const images = {
  hero: "https://images.unsplash.com/photo-1734523121921-3d6ff409ac1b?auto=format&fit=crop&w=1800&q=85",
  reflection:
    "https://images.unsplash.com/photo-1601879522176-c6f7a07cc7dd?auto=format&fit=crop&w=1400&q=85",
  journaling:
    "https://storage.googleapis.com/web-api-media-uploads/media/tmpara9_ydd_2ac1fe5960/tmpara9_ydd_2ac1fe5960.png",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: articleTitle,
  description: articleDescription,
  image: [images.hero],
  datePublished: publishedDate,
  dateModified: modifiedDate,
  author: {
    "@type": "Organization",
    name: "Mind Reliever",
    url: "https://mindreliever.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Mind Reliever",
    url: "https://mindreliever.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": articleUrl,
  },
};

export const Route = createFileRoute(
  "/resources_/understanding-anxiety",
)({
  head: () => ({
    meta: [
      {
        title: "Understanding Anxiety: Symptoms, Causes and Ways to Cope | Mind Reliever",
      },
      {
        name: "description",
        content: articleDescription,
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large",
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        property: "og:title",
        content: "Understanding anxiety | Mind Reliever",
      },
      {
        property: "og:description",
        content: articleDescription,
      },
      {
        property: "og:url",
        content: articleUrl,
      },
      {
        property: "og:image",
        content: images.hero,
      },
      {
        property: "article:published_time",
        content: publishedDate,
      },
      {
        property: "article:modified_time",
        content: modifiedDate,
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Understanding anxiety | Mind Reliever",
      },
      {
        name: "twitter:description",
        content: articleDescription,
      },
      {
        name: "twitter:image",
        content: images.hero,
      },
    ],
    links: [
      {
        rel: "canonical",
        href: articleUrl,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(articleSchema),
      },
    ],
  }),
  component: UnderstandingAnxietyPage,
});

function UnderstandingAnxietyPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f0] text-[#293b2e]">
      {/* Article introduction */}
      <header className="px-5 pb-12 pt-8 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1100px]">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm text-[#71836f] transition hover:text-[#294b32]"
          >
            <span aria-hidden="true">←</span>
            Back to resources
          </Link>

          <div className="mx-auto mt-14 max-w-[820px] text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#81927d]">
              Mind Reliever · Understanding wellbeing
            </p>

            <h1 className="mt-6 font-serif text-[42px] font-normal leading-[1.12] tracking-[-1.5px] text-[#294b32] sm:text-[58px] lg:text-[68px]">
              Understanding anxiety
            </h1>

            <p className="mx-auto mt-6 max-w-[650px] text-[15px] leading-8 text-[#738073] sm:text-[17px]">
              Explore everyday anxiety, how it can affect us and practical
              ways to understand what we are feeling.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#899388]">
              <span>Written by Mind Reliever</span>
              <span aria-hidden="true">·</span>
              <time dateTime={publishedDate}>21 December 2026</time>
              <span aria-hidden="true">·</span>
              <span>8–10 min read</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main image */}
      <section className="px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="h-[280px] overflow-hidden rounded-[4px] bg-[#e5e8df] sm:h-[430px] lg:h-[520px]">
            <img
              src={images.hero}
              alt="A peaceful natural setting for reflection and wellbeing"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <article className="px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[18px] leading-[1.9] text-[#536454]">
            Anxiety is something many of us experience at different points in
            life. It can appear during stressful situations, moments of
            uncertainty or sometimes without an obvious reason. For some
            people, it is occasional. For others, it can become a regular part
            of everyday life.
          </p>

          <p className="mt-6 text-[15px] leading-8 text-[#718071]">
            Understanding anxiety is not about judging how we feel or
            expecting ourselves to switch those feelings off. It is about
            recognising what may be happening, understanding our own
            experiences and finding small, manageable ways to look after
            ourselves.
          </p>

          {/* Contents */}
          <nav
            aria-label="Article contents"
            className="mt-12 rounded-[4px] border border-[#e0e5dc] bg-white/60 p-6 sm:p-8"
          >
            <h2 className="font-serif text-[23px] text-[#294b32]">
              In this article
            </h2>

            <ol className="mt-5 grid gap-3 text-[14px] text-[#607360] sm:grid-cols-2">
              <li><a className="hover:text-[#294b32] hover:underline" href="#what-is-anxiety">1. What is anxiety?</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#why-anxiety-happens">2. Why does anxiety happen?</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#symptoms">3. Common signs and symptoms</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#everyday-life">4. Anxiety in everyday life</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#practical-steps">5. Practical ways to look after yourself</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#extra-support">6. Finding extra support</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#mind-reliever">7. How Mind Reliever can help</a></li>
              <li><a className="hover:text-[#294b32] hover:underline" href="#sources">8. Sources and further reading</a></li>
            </ol>
          </nav>

          {/* What is anxiety */}
          <section id="what-is-anxiety" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              What is anxiety?
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              Anxiety is a natural response to situations that our brain
              perceives as challenging, uncertain or potentially threatening.
              It is part of the body's protective response and can help us
              prepare for situations that require attention or action.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              When we feel anxious, our body can become more alert. Our heart
              may beat faster, our breathing may change and our muscles may
              become tense. These reactions can be part of the body's response
              to stress or perceived danger.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Anxiety can also arise when there is no immediate danger, or
              when everyday situations begin to feel overwhelming. The
              experience is different for everyone.
            </p>
          </section>

          {/* Why anxiety happens */}
          <section id="why-anxiety-happens" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              Why does anxiety happen?
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              There is not always one clear reason why someone experiences
              anxiety. It can be influenced by a combination of life
              experiences, stress, personal circumstances and uncertainty.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Situations that may contribute to anxious feelings include:
            </p>

            <ul className="mt-6 space-y-3 pl-5 text-[15px] leading-8 text-[#718071] marker:text-[#91a18a]">
              <li>Work pressures or financial worries.</li>
              <li>Changes in relationships or family circumstances.</li>
              <li>Concerns about health or the future.</li>
              <li>Feeling under pressure to meet expectations.</li>
              <li>Past experiences that continue to affect us.</li>
              <li>Periods of uncertainty or significant change.</li>
            </ul>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Sometimes anxiety can seem to arrive without a clear trigger.
              That does not make the experience any less real. Everyone's
              circumstances and responses are different.
            </p>
          </section>

          {/* Reflection image */}
          <figure className="my-16">
            <div className="h-[260px] overflow-hidden rounded-[4px] bg-[#e5e8df] sm:h-[390px]">
              <img
                src={images.reflection}
                alt="A quiet moment in a peaceful environment"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-[11px] leading-6 text-[#929b8f]">
              Taking a moment to pause can help us notice how we are feeling.
            </figcaption>
          </figure>

          {/* Symptoms */}
          <section id="symptoms" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              Common signs and symptoms of anxiety
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              Anxiety can affect the body, thoughts, feelings and behaviour.
              Some people experience physical symptoms, while others notice
              changes in their thoughts or actions. Many experience a
              combination.
            </p>

            <h3 className="mt-9 text-[19px] font-medium text-[#3d5941]">
              Physical symptoms
            </h3>

            <ul className="mt-4 space-y-3 pl-5 text-[15px] leading-8 text-[#718071] marker:text-[#91a18a]">
              <li>A racing or more noticeable heartbeat.</li>
              <li>Muscle tension or feeling restless.</li>
              <li>Changes in breathing or breathlessness.</li>
              <li>Sweating, trembling or feeling shaky.</li>
              <li>Stomach discomfort or nausea.</li>
              <li>Difficulty sleeping or feeling tired.</li>
            </ul>

            <h3 className="mt-9 text-[19px] font-medium text-[#3d5941]">
              Thoughts, feelings and behaviour
            </h3>

            <ul className="mt-4 space-y-3 pl-5 text-[15px] leading-8 text-[#718071] marker:text-[#91a18a]">
              <li>Feeling tense, nervous or unable to relax.</li>
              <li>Worrying about the past or what might happen in the future.</li>
              <li>Difficulty concentrating or making decisions.</li>
              <li>Feeling tearful, irritable or overwhelmed.</li>
              <li>Avoiding places or situations that feel difficult.</li>
            </ul>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Not everyone experiences the same symptoms. Having one or more
              of these experiences does not automatically mean someone has an
              anxiety disorder. If you are concerned about how you feel, speak
              with a healthcare professional.
            </p>
          </section>

          {/* Everyday life */}
          <section id="everyday-life" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              How anxiety can affect everyday life
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              Anxiety can influence many ordinary parts of life. It may make
              social situations feel more difficult, affect concentration at
              work, interrupt sleep or make everyday decisions feel
              overwhelming.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Sometimes we may start avoiding situations because we are
              worried about how they will make us feel. Avoidance can bring
              temporary relief, but it may also make some worries harder to
              face over time.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Experiencing anxiety does not mean you are weak or failing. It
              is a human experience, and support is available.
            </p>
          </section>

          {/* Journaling image */}
          <figure className="my-16">
            <div className="h-[260px] overflow-hidden rounded-[4px] bg-[#e5e8df] sm:h-[390px]">
              <img
                src={images.journaling}
                alt="A calm space for writing down thoughts and reflecting"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-[11px] leading-6 text-[#929b8f]">
              Writing down thoughts can be one way to explore what is on your mind.
            </figcaption>
          </figure>

          {/* Practical steps */}
          <section id="practical-steps" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              Practical ways to look after yourself
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              There is no single approach that works for everyone. Small,
              manageable activities may help you pause, reflect and look
              after your general wellbeing.
            </p>

            <div className="mt-9 space-y-9">
              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  1. Give yourself a moment to breathe
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  When you feel overwhelmed, gently bringing your attention
                  to your breathing may help you pause. Try breathing slowly
                  and comfortably, without forcing deep breaths. Allow your
                  breathing to settle at its own pace.
                </p>
                <Link
                  to="/"
                  className="mt-3 inline-flex text-[13px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  Discover Mind Reliever breathing tools →
                </Link>
              </div>

              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  2. Bring your attention to the present
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  Grounding activities can help shift your attention towards
                  your surroundings. Notice what you can see, hear and feel.
                  Take your time and focus on the present moment.
                </p>
              </div>

              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  3. Be kinder to yourself
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  Try to notice when you are being overly critical of
                  yourself. You do not need to have everything figured out.
                  Treat yourself with the same patience and understanding
                  you would offer someone you care about.
                </p>
              </div>

              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  4. Break things into smaller steps
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  When everything feels like too much, focus on one manageable
                  task at a time. Small steps can make difficult situations
                  feel less overwhelming.
                </p>
              </div>

              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  5. Make time to reflect
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  Taking a few minutes to write down how you feel may help
                  you notice patterns, identify possible triggers and
                  understand what you might need.
                </p>
              </div>

              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  6. Make space to relax
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  Some people find it helpful to make time for quiet activities
                  or relaxation. Choose something comfortable and manageable
                  rather than putting pressure on yourself to feel a certain
                  way.
                </p>
                <Link
                  to="/"
                  className="mt-3 inline-flex text-[13px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  Discover Mind Reliever relaxation tools →
                </Link>
              </div>
            </div>
          </section>

          {/* Extra support */}
          <section id="extra-support" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              When should you seek extra support?
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              If anxiety is regularly affecting your daily life,
              relationships, work or sleep, it may be helpful to speak with
              someone. You do not need to wait until things become unbearable
              before asking for support.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              In the UK, your GP can discuss how you are feeling and explain
              what support may be available. NHS talking therapies may also
              be an option, depending on your circumstances.
            </p>

            <div className="mt-8 rounded-[4px] bg-[#e9eee5] p-7 sm:p-9">
              <h3 className="text-[18px] font-medium text-[#294b32]">
                Helpful NHS resources
              </h3>

              <p className="mt-3 text-[14px] leading-7 text-[#718071]">
                The NHS provides further information about anxiety, common
                symptoms and ways to find support.
              </p>

              <div className="mt-5 space-y-4">
                <a
                  href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  NHS – Anxiety, fear and panic
                </a>

                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  NHS Every Mind Matters – Managing anxiety
                </a>

                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  NHS – Self-help CBT techniques
                </a>
              </div>
            </div>
          </section>

          {/* Mind Reliever */}
          <section id="mind-reliever" className="mt-16 scroll-mt-8">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              How Mind Reliever can support your wellbeing
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              Understanding how you feel is one part of looking after your
              wellbeing. Finding a little time for yourself, building gentle
              habits and exploring practical activities can also be helpful.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Mind Reliever brings together tools designed to help you make
              space for everyday wellbeing. These include breathing exercises,
              relaxation activities, guided audio and a structured 15-day
              programme.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              You can explore the tools at your own pace, choosing what feels
              useful to you. There is no pressure to do everything at once.
              Mind Reliever is designed as a wellbeing companion, not a
              replacement for professional care.
            </p>

            <div className="mt-9 rounded-[4px] bg-[#294b32] px-7 py-10 text-center text-[#f7f6f0] sm:px-12 sm:py-14">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#c0d0ba]">
                Make space for yourself
              </p>

              <h3 className="mx-auto mt-4 max-w-[500px] font-serif text-[30px] font-normal leading-tight sm:text-[38px]">
                Small moments can make room for positive change.
              </h3>

              <p className="mx-auto mt-5 max-w-[470px] text-[13px] leading-7 text-[#d5dfd1]">
                Discover breathing exercises, relaxation activities, guided
                audio and a structured programme to help you make time for
                your everyday wellbeing.
              </p>

              <Link
                to="/"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-[#f7f6f0] px-7 py-3 text-[12px] font-semibold text-[#294b32] transition hover:bg-white"
              >
                Explore Mind Reliever
                <span className="ml-2" aria-hidden="true">→</span>
              </Link>

              <p className="mt-5 text-[12px] leading-6 text-[#d5dfd1]">
                New to Mind Reliever? Discover the 3-day free trial, with no
                payment details required to get started.
              </p>
            </div>
          </section>

          {/* Sources */}
          <section id="sources" className="mt-16 scroll-mt-8 border-t border-[#e0e4db] pt-10">
            <h2 className="font-serif text-[30px] font-normal text-[#294b32]">
              Sources and further reading
            </h2>

            <p className="mt-4 text-[14px] leading-7 text-[#718071]">
              The information in this article has been prepared using
              publicly available NHS guidance. These sources provide further
              information about anxiety, its symptoms and possible ways to
              seek support.
            </p>

            <ol className="mt-6 space-y-5 text-[13px] leading-7 text-[#718071]">
              <li>
                <span className="font-medium text-[#536454]">
                  1. NHS – Anxiety, fear and panic.
                </span>
                <br />
                <a
                  href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#496b4c] underline underline-offset-4"
                >
                  Read the NHS guidance
                </a>
              </li>

              <li>
                <span className="font-medium text-[#536454]">
                  2. NHS Every Mind Matters – Managing anxiety.
                </span>
                <br />
                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#496b4c] underline underline-offset-4"
                >
                  Read the NHS guidance
                </a>
              </li>

              <li>
                <span className="font-medium text-[#536454]">
                  3. NHS Every Mind Matters – Self-help CBT techniques.
                </span>
                <br />
                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#496b4c] underline underline-offset-4"
                >
                  Read the NHS guidance
                </a>
              </li>
            </ol>
          </section>

          {/* Editorial information */}
          <section className="mt-12 rounded-[4px] bg-[#eeefe8] p-6 sm:p-8">
            <h2 className="text-[16px] font-medium text-[#294b32]">
              About this article
            </h2>

            <p className="mt-3 text-[13px] leading-7 text-[#718071]">
              Written and published by Mind Reliever. This article draws on
              the NHS resources listed above. It has not been medically
              reviewed, and Mind Reliever does not present this content as
              medical advice.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-[#899388]">
              <span>
                Published:{" "}
                <time dateTime={publishedDate}>21 December 2026</time>
              </span>
              <span>
                Updated:{" "}
                <time dateTime={modifiedDate}>21 December 2026</time>
              </span>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="mt-10 border-t border-[#e0e4db] pt-9">
            <h2 className="font-serif text-[27px] font-normal text-[#294b32]">
              A gentle reminder
            </h2>

            <p className="mt-5 text-[14px] leading-8 text-[#718071]">
              Everyone's experience of anxiety is different. Be patient with
              yourself and remember that small steps matter. You do not have
              to work everything out today.
            </p>

            <p className="mt-5 text-[12px] leading-7 text-[#929b8f]">
              This article is for general information and wellbeing purposes
              only. It is not a substitute for professional medical advice,
              diagnosis or treatment. Do not use it to diagnose yourself.
              If you are concerned about your health or how you are feeling,
              speak with a qualified healthcare professional.
            </p>
          </section>

          {/* Final invitation */}
          <section className="mt-14 rounded-[4px] border border-[#dfe5da] bg-white/60 px-6 py-9 text-center sm:px-10">
            <h2 className="font-serif text-[27px] text-[#294b32]">
              Make a little more space for yourself.
            </h2>

            <p className="mx-auto mt-4 max-w-[480px] text-[14px] leading-7 text-[#718071]">
              Discover how Mind Reliever can help you build gentle wellbeing
              habits, explore practical tools and find time for yourself.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-[#294b32] px-8 py-3.5 text-[12px] font-semibold text-white transition hover:bg-[#203e31]"
            >
              Discover Mind Reliever
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

            <p className="mt-4 text-[11px] text-[#899388]">
              Explore the 3-day free trial. No payment details required.
            </p>
          </section>

          <div className="mt-14 border-t border-[#e0e4db] pt-8">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#496b4c] transition hover:text-[#294b32]"
            >
              <span aria-hidden="true">←</span>
              Explore more resources
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}


