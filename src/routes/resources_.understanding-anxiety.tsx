
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Leaf,
  Wind,
} from "lucide-react";

const publishedDate = "21 December 2026";

const images = {
  hero:
    "https://migrainetrail.com/blog/early-warning-signs-migraine.webp",
  reflection:
    "https://static.wixstatic.com/media/cf8b95_5e97ef50883246d9ba28b26c4ccac247~mv2.png/v1/fill/w_1000%2Ch_571%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01/cf8b95_5e97ef50883246d9ba28b26c4ccac247~mv2.png",
  journaling:
    "https://images.squarespace-cdn.com/content/v1/61ef045ff4c9615d7461514b/19cff215-6f02-4272-b4c1-18de508806e4/notebook_storytelling_midjourney-min.png",
};

const articleUrl =
  "https://mindreliever.com/resources/understanding-anxiety";

const articleTitle =
  "Understanding Anxiety: What It Feels Like and How to Manage It";

const articleDescription =
  "Understand everyday anxiety, recognise common symptoms and explore practical ways to feel calmer. Discover supportive techniques and when to seek help.";

const downloadUrl = "https://mindreliever.com/#download";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: articleTitle,
  description: articleDescription,
  image: [images.hero, images.reflection, images.journaling],
  datePublished: "2026-12-21",
  dateModified: "2026-12-25",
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
  mainEntityOfPage: articleUrl,
};

export const Route = createFileRoute(
  "/resources_/understanding-anxiety"
)({
  head: () => ({
    meta: [
      { title: articleTitle + " | Mind Reliever" },
      {
        name: "description",
        content: articleDescription,
      },
      {
        name: "robots",
        content: "index, follow",
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        property: "og:title",
        content: articleTitle,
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
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: articleTitle,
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
    <main className="min-h-screen bg-[#F5F3EA] text-[#294B32]">
      <article className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-8 lg:px-10">
        <a
          href="/resources"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#55745B] transition hover:text-[#294B32]"
        >
          <ArrowLeft size={17} />
          Back to resources
        </a>

        <header className="mb-10">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#789078]">
            <Leaf size={17} />
            Mind Reliever
            <span className="text-[#A5B19F]">·</span>
            Wellbeing
          </div>

          <h1 className="max-w-4xl font-serif text-4xl font-medium leading-tight tracking-tight text-[#203E31] sm:text-5xl lg:text-6xl">
            Understanding Anxiety: What It Feels Like and How to Manage It
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#657565] sm:text-xl">
            Anxiety is something many of us experience. Understanding what is
            happening, recognising how it affects us and finding small ways to
            manage it can help us feel more in control.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#DCE1D5] py-4 text-sm text-[#718071]">
            <span className="inline-flex items-center gap-2">
              <BookOpen size={16} />
              Mind Reliever
            </span>
            <span>{publishedDate}</span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} />
              7–9 minute read
            </span>
          </div>
        </header>

        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-[#DCE1D5] bg-[#EEF0E7] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#294B32]">
              Looking for practical ways to support your wellbeing?
            </p>
            <p className="mt-1 text-sm leading-6 text-[#657565]">
              Explore the Mind Reliever app and discover tools to help you make
              space for yourself.
            </p>
          </div>

          <a
            href={downloadUrl}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#294B32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#203E31]"
          >
            Discover Mind Reliever
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="mb-12 overflow-hidden rounded-3xl">
          <img
            src={images.hero}
            alt="A woman sitting quietly in a naturally lit, comfortable home"
            className="h-[260px] w-full object-cover sm:h-[420px]"
          />
        </div>

        <div className="mx-auto max-w-3xl">
          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              What is anxiety?
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Anxiety is a natural response to situations that feel stressful,
              uncertain or threatening. It is part of the body's way of
              preparing us to deal with challenges. In certain situations,
              feeling anxious can be useful because it encourages us to pay
              attention and respond to potential problems.
            </p>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              However, anxiety can become difficult when it feels overwhelming,
              happens frequently or continues even when there is no obvious
              reason for concern. It can affect our thoughts, emotions, physical
              sensations and everyday activities.
            </p>

            <p className="text-base leading-8 text-[#536653]">
              Anxiety is not a personal failing. It is a common human
              experience, and there are ways to understand it and find support.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              What can cause anxiety?
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              There is not always one clear reason why someone experiences
              anxiety. It can develop through a combination of life
              experiences, personal circumstances and ongoing pressures.
            </p>

            <ul className="mb-6 space-y-3 text-base leading-7 text-[#536653]">
              {[
                "Work pressures, responsibilities or financial worries.",
                "Relationship difficulties or family concerns.",
                "Major life changes, uncertainty or important decisions.",
                "Health concerns or worries about the future.",
                "Lack of sleep, ongoing stress or feeling overwhelmed.",
                "Past experiences that continue to affect how we feel.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-[#82967A]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-base leading-8 text-[#536653]">
              Sometimes anxiety appears without an obvious trigger. You do not
              need to identify one particular cause before you can begin
              exploring ways to manage how you feel.
            </p>
          </section>

          <div className="my-12 overflow-hidden rounded-3xl">
            <img
              src={images.reflection}
              alt="A quiet, naturally lit living space with soft neutral furnishings"
              className="h-[240px] w-full object-cover sm:h-[350px]"
            />
          </div>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              Recognising the signs of anxiety
            </h2>

            <p className="mb-6 text-base leading-8 text-[#536653]">
              Anxiety can affect everyone differently. Some people notice
              physical sensations first, while others experience changes in
              their thoughts, mood or behaviour.
            </p>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              Physical signs
            </h3>

            <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-[#536653]">
              <li>A racing heartbeat or feeling light-headed.</li>
              <li>Muscle tension, headaches or feeling restless.</li>
              <li>Breathing faster or feeling short of breath.</li>
              <li>Difficulty sleeping or feeling constantly tired.</li>
              <li>Changes in appetite or stomach discomfort.</li>
            </ul>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              Emotional and mental signs
            </h3>

            <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-[#536653]">
              <li>Persistent worry or expecting something to go wrong.</li>
              <li>Difficulty concentrating or switching off your thoughts.</li>
              <li>Feeling overwhelmed, irritable or on edge.</li>
              <li>Finding it difficult to relax or feel settled.</li>
              <li>Avoiding situations that feel uncomfortable or worrying.</li>
            </ul>

            <p className="text-base leading-8 text-[#536653]">
              Experiencing one or more of these signs does not automatically
              mean you have an anxiety disorder. If symptoms are persistent,
              distressing or affecting daily life, it is worth speaking with a
              healthcare professional.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              How anxiety can affect everyday life
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              When anxiety becomes part of everyday life, even ordinary tasks
              can begin to feel difficult. You might find yourself putting
              things off, avoiding social situations or spending a lot of time
              thinking about what could happen.
            </p>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              It can also affect relationships, work, sleep and confidence.
              Sometimes the effort of trying to appear fine can be exhausting
              in itself.
            </p>

            <p className="text-base leading-8 text-[#536653]">
              Recognising these patterns is a useful first step. Rather than
              criticising yourself for how you feel, try to approach the
              experience with patience and understanding.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              Five practical ways to manage anxiety
            </h2>

            <p className="mb-8 text-base leading-8 text-[#536653]">
              Small, manageable actions can help you create moments of calm.
              They will not necessarily make anxiety disappear, but they may
              help you respond to difficult feelings in a more supportive way.
            </p>

            <div className="mb-8">
              <h3 className="mb-3 text-xl font-semibold text-[#294B32]">
                1. Slow down your breathing
              </h3>
              <p className="mb-4 text-base leading-8 text-[#536653]">
                When we feel anxious, our breathing can become quicker and
                shallower. Taking a few comfortable, slower breaths may help
                you feel more settled. Try breathing in gently and allowing
                your breath to leave slowly, without forcing it.
              </p>
              <a
                href={downloadUrl}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#55745B] hover:text-[#203E31]"
              >
                Explore Mind Reliever
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="mb-8">
              <h3 className="mb-3 text-xl font-semibold text-[#294B32]">
                2. Bring your attention to the present
              </h3>
              <p className="mb-4 text-base leading-8 text-[#536653]">
                Anxiety can pull our attention towards possible future problems.
                Grounding techniques can help bring your focus back to what is
                happening around you. Notice what you can see, hear and feel.
                Take your time and gently bring your attention back whenever
                your thoughts wander.
              </p>
              <a
                href={downloadUrl}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#55745B] hover:text-[#203E31]"
              >
                Discover our wellbeing tools
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="mb-8">
              <h3 className="mb-3 text-xl font-semibold text-[#294B32]">
                3. Make space for relaxation
              </h3>
              <p className="mb-4 text-base leading-8 text-[#536653]">
                Give yourself permission to take a short break. This might mean
                listening to calming sounds, sitting somewhere peaceful,
                stretching gently or spending a few minutes away from screens.
                You do not need to achieve anything during this time.
              </p>
              <a
                href={downloadUrl}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#55745B] hover:text-[#203E31]"
              >
                Find moments of calm with Mind Reliever
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="mb-8">
              <h3 className="mb-3 text-xl font-semibold text-[#294B32]">
                4. Write down what is on your mind
              </h3>
              <p className="text-base leading-8 text-[#536653]">
                Putting your thoughts into words can sometimes make them feel
                easier to understand. You could write down what is worrying
                you, what you can control and one small thing you could do
                next. There is no right or wrong way to do this.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-xl font-semibold text-[#294B32]">
                5. Build supportive daily habits
              </h3>
              <p className="text-base leading-8 text-[#536653]">
                Regular sleep, gentle physical activity, balanced meals and
                staying connected with people you trust can all contribute to
                general wellbeing. Start with small changes that feel realistic
                rather than trying to change everything at once.
              </p>
            </div>
          </section>

          <div className="my-12 overflow-hidden rounded-3xl">
            <img
              src={images.journaling}
              alt="An open notebook with handwritten notes and a pen in natural light"
              className="h-[240px] w-full object-cover sm:h-[350px]"
            />
          </div>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              When should you seek extra support?
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              You do not have to wait until anxiety becomes unbearable before
              asking for help. If it is affecting your sleep, relationships,
              work or ability to enjoy everyday life, speaking to someone can
              be an important step.
            </p>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              In the UK, your GP can help you discuss what you are experiencing
              and explore appropriate support. NHS Talking Therapies services
              may also be available, depending on where you live.
            </p>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              If you feel unable to keep yourself safe or need urgent mental
              health support, seek immediate help through NHS 111, the urgent
              mental health option where available, or emergency services if
              there is an immediate danger.
            </p>

            <div className="rounded-2xl border border-[#DCE1D5] bg-[#EEF0E7] p-6">
              <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
                Helpful NHS resources
              </h3>

              <ul className="space-y-3 text-sm leading-6">
                <li>
                  <a
                    href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#55745B] underline underline-offset-4 hover:text-[#203E31]"
                  >
                    NHS: Anxiety, fear and panic
                  </a>
                  <p className="mt-1 text-[#657565]">
                    Information about anxiety, symptoms and where to find help.
                  </p>
                </li>

                <li>
                  <a
                    href="https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#55745B] underline underline-offset-4 hover:text-[#203E31]"
                  >
                    NHS Every Mind Matters: Anxiety
                  </a>
                  <p className="mt-1 text-[#657565]">
                    Guidance and practical suggestions for managing anxiety.
                  </p>
                </li>

                <li>
                  <a
                    href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#55745B] underline underline-offset-4 hover:text-[#203E31]"
                  >
                    NHS: Self-help CBT techniques
                  </a>
                  <p className="mt-1 text-[#657565]">
                    Techniques that may help you work through difficult
                    thoughts and feelings.
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <div className="rounded-3xl bg-[#E8EDE2] p-7 sm:p-9">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8E2D2] text-[#426449]">
                <Wind size={25} />
              </div>

              <h2 className="mb-4 font-serif text-3xl font-medium text-[#203E31]">
                Making space for a more balanced you
              </h2>

              <p className="mb-5 text-base leading-8 text-[#536653]">
                At Mind Reliever, we believe that looking after your wellbeing
                can start with small, achievable steps. Our app brings together
                breathing exercises, relaxation activities, calming audio and
                structured programmes lasting 30, 90 or 365 days, giving you
                different ways to build supportive habits at your own pace.
              </p>

              <p className="mb-6 text-base leading-8 text-[#536653]">
                You can explore the app with a three-day free trial, with no
                payment details required to start. Take things at your own
                pace and find the tools that feel helpful to you.
              </p>

              <a
                href={downloadUrl}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#294B32] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#203E31]"
              >
                Discover Mind Reliever
                <ArrowRight size={17} />
              </a>
            </div>
          </section>

          <section className="mb-12 border-t border-[#DCE1D5] pt-8">
            <h2 className="mb-4 font-serif text-2xl font-medium text-[#203E31]">
              A final thought
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Anxiety can make everyday life feel more difficult, but you do
              not have to face everything at once. Understanding what you are
              experiencing, making time for yourself and reaching out for
              support when you need it are all worthwhile steps.
            </p>

            <p className="text-base leading-8 text-[#536653]">
              Be patient with yourself. Progress does not have to be perfect,
              and even small steps can matter.
            </p>
          </section>

          <section className="mb-12 rounded-2xl border border-[#DCE1D5] bg-white/50 p-6">
            <h2 className="mb-3 text-lg font-semibold text-[#294B32]">
              About this article
            </h2>

            <p className="mb-3 text-sm leading-7 text-[#657565]">
              Written and published by Mind Reliever on {publishedDate}.
              This article is intended for general wellbeing information and
              has not been medically reviewed.
            </p>

            <p className="text-sm leading-7 text-[#657565]">
              The information is not a substitute for professional medical
              advice, diagnosis or treatment. Always speak to a qualified
              healthcare professional about concerns relating to your health.
            </p>
          </section>

          <div className="border-t border-[#DCE1D5] pt-8">
            <a
              href={downloadUrl}
              className="flex items-center justify-between gap-4 rounded-2xl bg-[#294B32] p-6 text-white transition hover:bg-[#203E31] sm:p-8"
            >
              <div>
                <p className="mb-2 text-sm font-medium text-[#D5E1D1]">
                  Take a moment for yourself
                </p>
                <h2 className="font-serif text-2xl font-medium sm:text-3xl">
                  Make space for a more balanced you.
                </h2>
                <p className="mt-3 text-sm text-[#E0E8DC]">
                  Discover Mind Reliever.
                </p>
              </div>
              <ArrowRight size={25} className="shrink-0" />
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}

