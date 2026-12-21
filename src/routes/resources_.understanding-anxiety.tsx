
import { createFileRoute, Link } from "@tanstack/react-router";

const articleUrl =
  "https://mindreliever.com/resources/understanding-anxiety";

const articleTitle = "Understanding anxiety";

const articleDescription =
  "Understand what anxiety is, why it happens, how it can affect everyday life and practical steps that may help you manage anxious feelings.";

const publishedDate = "2026-12-21";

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
  dateModified: publishedDate,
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
      { title: "Understanding Anxiety: Causes, Symptoms and Ways to Cope | Mind Reliever" },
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
        content: publishedDate,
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
      {/* Article header */}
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
              <span>By Mind Reliever</span>
              <span aria-hidden="true">·</span>
              <time dateTime={publishedDate}>21 December 2026</time>
              <span aria-hidden="true">·</span>
              <span>8–10 min read</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero image */}
      <section className="px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="h-[280px] overflow-hidden rounded-[4px] bg-[#e5e8df] sm:h-[430px] lg:h-[520px]">
            <img
              src={images.hero}
              alt="A peaceful, natural setting creating a calm atmosphere for reflection and wellbeing"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Article content */}
      <article className="px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[18px] leading-[1.9] text-[#536454]">
            Anxiety is something many of us experience at different points in
            life. It can appear during stressful situations, moments of
            uncertainty or sometimes without an obvious reason. For some people,
            it is occasional. For others, it can become a regular part of
            everyday life.
          </p>

          <p className="mt-6 text-[15px] leading-8 text-[#718071]">
            Understanding anxiety is not about judging how we feel or expecting
            ourselves to switch those feelings off. It is about recognising
            what may be happening, understanding our own experiences and
            finding small, manageable ways to look after ourselves.
          </p>

          <section className="mt-16">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              What is anxiety?
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              Anxiety is a natural response to situations that our brain
              perceives as challenging, uncertain or potentially threatening.
              It is part of the body's protective system and can help us
              prepare for situations that require attention or action.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              When we feel anxious, our body can activate its natural
              fight-or-flight response. This prepares us to respond to a
              perceived threat. Our heart may beat faster, our breathing may
              change and our muscles may become tense.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              These reactions can be useful in genuinely dangerous situations.
              However, anxiety can also occur when there is no immediate
              danger, or when everyday situations feel overwhelming.
            </p>
          </section>

          <section className="mt-16">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              Why does anxiety happen?
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              There is not always one clear reason why someone experiences
              anxiety. It can be influenced by a combination of life
              experiences, stress, personal circumstances, physical health
              and how we respond to uncertainty.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Common situations that may contribute to anxious feelings
              include:
            </p>

            <ul className="mt-6 space-y-4 pl-5 text-[15px] leading-8 text-[#718071] marker:text-[#91a18a]">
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
              experience is different.
            </p>
          </section>

          {/* Reflection image */}
          <figure className="my-16">
            <div className="h-[260px] overflow-hidden rounded-[4px] bg-[#e5e8df] sm:h-[390px]">
              <img
                src={images.reflection}
                alt="A quiet, thoughtful moment in a peaceful environment"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-[11px] leading-6 text-[#929b8f]">
              Taking a moment to pause can help us notice how we are feeling.
            </figcaption>
          </figure>

          <section className="mt-16">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              Common signs and symptoms of anxiety
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              Anxiety can affect both the body and the mind. Some people
              experience physical symptoms, while others notice changes in
              their thoughts, emotions or behaviour. Many experience a
              combination.
            </p>

            <h3 className="mt-9 text-[19px] font-medium text-[#3d5941]">
              Physical symptoms
            </h3>

            <ul className="mt-4 space-y-3 pl-5 text-[15px] leading-8 text-[#718071] marker:text-[#91a18a]">
              <li>A racing or noticeable heartbeat.</li>
              <li>Muscle tension or feeling physically restless.</li>
              <li>Shortness of breath or changes in breathing.</li>
              <li>Sweating, trembling or feeling shaky.</li>
              <li>Stomach discomfort or nausea.</li>
              <li>Difficulty sleeping or feeling tired.</li>
            </ul>

            <h3 className="mt-9 text-[19px] font-medium text-[#3d5941]">
              Thoughts and feelings
            </h3>

            <ul className="mt-4 space-y-3 pl-5 text-[15px] leading-8 text-[#718071] marker:text-[#91a18a]">
              <li>Constant worrying or expecting something to go wrong.</li>
              <li>Difficulty concentrating or switching off thoughts.</li>
              <li>Feeling overwhelmed or unable to relax.</li>
              <li>Being unusually irritable or on edge.</li>
              <li>Wanting to avoid situations that feel difficult.</li>
            </ul>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              Not everyone will experience these symptoms, and having one or
              more does not automatically mean someone has an anxiety
              disorder. If symptoms are troubling you, a healthcare
              professional can help you understand what may be happening.
            </p>
          </section>

          <section className="mt-16">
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
              worried about how they will make us feel. Although avoiding
              something can bring temporary relief, it can sometimes make
              those worries harder to face over time.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              It is important to remember that experiencing anxiety does not
              mean you are weak or failing. It is a human response, and
              support is available.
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

          <section className="mt-16">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              Practical ways to manage anxious feelings
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              There is no single approach that works for everyone. However,
              small, consistent steps may help you feel more supported when
              anxiety becomes difficult.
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
              </div>

              <div>
                <h3 className="text-[19px] font-medium text-[#3d5941]">
                  2. Bring your attention to the present
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-[#718071]">
                  Grounding exercises can help shift attention away from
                  worrying thoughts. Notice what you can see, hear and feel
                  around you. Take your time and focus on your immediate
                  surroundings.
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
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-serif text-[34px] font-normal tracking-[-0.7px] text-[#294b32] sm:text-[40px]">
              When should you seek extra support?
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#718071]">
              If anxiety is regularly affecting your daily life, relationships,
              work or sleep, it may be helpful to speak with someone. You do
              not need to wait until things become unbearable before asking
              for support.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#718071]">
              In the UK, your GP can discuss how you are feeling and explain
              the support that may be available. NHS talking therapies may
              also be an option, depending on your circumstances.
            </p>

            <div className="mt-8 rounded-[4px] bg-[#e9eee5] p-7 sm:p-9">
              <h3 className="text-[18px] font-medium text-[#294b32]">
                Helpful NHS resources
              </h3>

              <p className="mt-3 text-[14px] leading-7 text-[#718071]">
                These trusted resources provide further information about
                anxiety, its symptoms and where to find support.
              </p>

              <div className="mt-5 space-y-4">
                <a
                  href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-[14px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  NHS – Anxiety, fear and panic
                </a>

                <a
                  href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-[14px] font-medium text-[#496b4c] underline underline-offset-4 hover:text-[#294b32]"
                >
                  NHS Every Mind Matters – Anxiety
                </a>
              </div>
            </div>
          </section>

          <section className="mt-16">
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
            </p>

            <div className="mt-9 rounded-[4px] bg-[#294b32] px-7 py-10 text-center text-[#f7f6f0] sm:px-12 sm:py-14">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#c0d0ba]">
                Make space for yourself
              </p>

              <h3 className="mx-auto mt-4 max-w-[500px] font-serif text-[30px] font-normal leading-tight sm:text-[38px]">
                Small moments can make room for positive change.
              </h3>

              <p className="mx-auto mt-5 max-w-[470px] text-[13px] leading-7 text-[#d5dfd1]">
                Explore simple wellbeing tools and discover a gentler way to
                make time for yourself.
              </p>

              <Link
                to="/"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-[#f7f6f0] px-7 py-3 text-[12px] font-semibold text-[#294b32] transition hover:bg-white"
              >
                Discover Mind Reliever
                <span className="ml-2" aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          <section className="mt-16 border-t border-[#e0e4db] pt-10">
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
              diagnosis or treatment. If you are concerned about your health,
              speak with a qualified healthcare professional.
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


