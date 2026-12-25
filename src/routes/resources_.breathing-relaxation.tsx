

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

const publishedDate = "25 December 2026";

const articleUrl =
  "https://mindreliever.com/resources/breathing-relaxation";

const articleTitle =
  "5 Simple Breathing Exercises to Help You Feel Calmer";

const articleDescription =
  "Discover five simple breathing exercises and relaxation techniques to help you pause, focus on the present and create moments of calm in everyday life.";

const downloadUrl = "https://mindreliever.com/#download";

const images = {
  hero:
    "https://images.pexels.com/photos/29171780/pexels-photo-29171780.jpeg?auto=compress&cs=tinysrgb&w=1800",
  breathing:
    "https://images.pexels.com/photos/17832444/pexels-photo-17832444/free-photo-of-side-view-of-young-woman-breathing-air.jpeg?auto=compress&dpr=1&h=750&w=1260",
  reflection:
    "https://images.pexels.com/photos/9741068/pexels-photo-9741068.jpeg?auto=compress&dpr=1&h=750&w=1260",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: articleTitle,
  description: articleDescription,
  image: [images.hero, images.breathing, images.reflection],
  datePublished: "2026-12-25",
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
  "/resources_/breathing-relaxation"
)({
  head: () => ({
    meta: [
      { title: `${articleTitle} | Mind Reliever` },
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
  component: BreathingRelaxationPage,
});

function BreathingRelaxationPage() {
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
            5 Simple Breathing Exercises to Help You Feel Calmer
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#657565] sm:text-xl">
            When life feels overwhelming, taking a moment to slow down
            and notice your breathing can give you a little space to
            pause, reset and reconnect with the present.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#DCE1D5] py-4 text-sm text-[#718071]">
            <span className="inline-flex items-center gap-2">
              <BookOpen size={16} />
              Mind Reliever
            </span>
            <span>{publishedDate}</span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} />
              6–8 minute read
            </span>
          </div>
        </header>

        {/* Introductory Mind Reliever panel */}
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-[#DCE1D5] bg-[#EEF0E7] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#294B32]">
              Looking for practical ways to support your wellbeing?
            </p>
            <p className="mt-1 text-sm leading-6 text-[#657565]">
              Explore the Mind Reliever app and discover tools to help
              you make space for yourself.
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

        {/* Main article photograph */}
        <div className="mb-12 overflow-hidden rounded-3xl">
          <img
            src={images.hero}
            alt="A close-up outdoor portrait capturing a quiet moment of fresh air and calm."
            className="h-[260px] w-full object-cover sm:h-[420px]"
            fetchPriority="high"
          />
        </div>

        <div className="mx-auto max-w-3xl">
          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              Why take a moment to focus on your breathing?
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Breathing is something we do automatically throughout
              the day, so it is easy to overlook. But deliberately
              paying attention to your breathing can offer a simple
              opportunity to pause and step away from distractions.
            </p>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              You do not need to master a complicated technique or
              spend a long time practising. A few comfortable,
              unhurried breaths can give you a moment to slow down
              and focus on what is happening right now.
            </p>

            <p className="text-base leading-8 text-[#536653]">
              The exercises below are gentle suggestions. Choose
              the ones that feel comfortable and never force your
              breathing or hold your breath if it feels unpleasant.
            </p>
          </section>

          {/* Supporting article photograph */}
          <div className="my-12 overflow-hidden rounded-3xl">
            <img
              src={images.breathing}
              alt="A close-up side profile of a woman enjoying a quiet breath of fresh air outdoors."
              className="h-[240px] w-full object-cover sm:h-[350px]"
              loading="lazy"
            />
          </div>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              1. Gentle belly breathing
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Belly breathing is a simple way to become more aware
              of the natural movement of your breath. It can be
              practised sitting down or lying somewhere comfortable.
            </p>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              How to try it
            </h3>

            <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-7 text-[#536653]">
              <li>Find a comfortable position and relax your shoulders.</li>
              <li>Place one hand gently on your stomach.</li>
              <li>Breathe in naturally through your nose.</li>
              <li>Notice your stomach rising gently as you breathe in.</li>
              <li>Breathe out comfortably and notice your stomach settling.</li>
            </ol>

            <p className="text-base leading-8 text-[#536653]">
              Continue for a minute or two if it feels comfortable.
              There is no need to take unusually deep breaths.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              2. The longer-out-breath exercise
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              This exercise encourages a gentle, unhurried rhythm
              by making your out-breath slightly longer than your
              in-breath.
            </p>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              How to try it
            </h3>

            <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-7 text-[#536653]">
              <li>Sit comfortably and allow your body to relax.</li>
              <li>Breathe in gently for a count of four, if comfortable.</li>
              <li>Breathe out slowly for a count of six.</li>
              <li>Repeat for a few comfortable breaths.</li>
            </ol>

            <p className="text-base leading-8 text-[#536653]">
              You can use shorter counts if that feels more natural.
              The aim is comfort, not reaching a particular number.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              3. Box breathing
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Box breathing uses a repeating pattern of four stages.
              It gives your attention something simple to follow
              while you practise a steady breathing rhythm.
            </p>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              How to try it
            </h3>

            <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-7 text-[#536653]">
              <li>Breathe in gently for a count of four.</li>
              <li>Pause comfortably for a count of four.</li>
              <li>Breathe out gently for a count of four.</li>
              <li>Pause comfortably again for a count of four.</li>
              <li>Repeat if it feels comfortable.</li>
            </ol>

            <p className="text-base leading-8 text-[#536653]">
              If holding your breath feels uncomfortable, leave out
              the pauses and simply breathe in and out gently.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              4. Pursed-lip breathing
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              This technique involves breathing out gently through
              lips that are slightly pursed, rather like softly
              blowing on a warm drink.
            </p>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              How to try it
            </h3>

            <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-7 text-[#536653]">
              <li>Relax your neck, jaw and shoulders.</li>
              <li>Breathe in gently through your nose.</li>
              <li>Bring your lips together as though you are about to whistle.</li>
              <li>Breathe out slowly through the small opening.</li>
              <li>Repeat at a comfortable pace.</li>
            </ol>

            <p className="text-base leading-8 text-[#536653]">
              Keep the breath gentle. You should not feel that
              you are forcing air out.
            </p>
          </section>

          {/* Third article photograph */}
          <div className="my-12 overflow-hidden rounded-3xl">
            <img
              src={images.reflection}
              alt="A peaceful outdoor scene offering a moment to pause and reflect."
              className="h-[240px] w-full object-cover sm:h-[350px]"
              loading="lazy"
            />
          </div>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              5. Mindful natural breathing
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Sometimes the simplest exercise is to stop trying
              to change your breathing and simply notice it.
              This is a gentle way to bring your attention back
              to the present moment.
            </p>

            <h3 className="mb-3 text-lg font-semibold text-[#294B32]">
              How to try it
            </h3>

            <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-7 text-[#536653]">
              <li>Sit somewhere comfortable.</li>
              <li>Close your eyes if you wish, or soften your gaze.</li>
              <li>Notice the feeling of the air entering and leaving your body.</li>
              <li>When your thoughts wander, gently return your attention to your breath.</li>
              <li>Continue for two or three minutes if comfortable.</li>
            </ol>

            <p className="text-base leading-8 text-[#536653]">
              You do not need to clear your mind or stop thoughts
              from appearing. Simply notice when your attention
              wanders and gently bring it back.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              Making breathing exercises part of your day
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              You do not have to practise all five exercises at
              once. Start with one that feels comfortable and
              give yourself a couple of minutes.
            </p>

            <ul className="mb-6 space-y-3 text-base leading-7 text-[#536653]">
              {[
                "Before starting a busy day.",
                "During a quiet break.",
                "After a stressful situation.",
                "When you want to pause and refocus.",
                "Before settling down for the evening.",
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
              Be patient with yourself. There is no perfect way
              to practise, and it is perfectly fine to stop and
              return to your normal breathing whenever you need to.
            </p>
          </section>

          <section className="mb-12 rounded-2xl border border-[#DCE1D5] bg-white/50 p-6 sm:p-8">
            <h2 className="mb-4 font-serif text-2xl font-medium text-[#203E31]">
              A gentle reminder
            </h2>

            <p className="text-base leading-8 text-[#536653]">
              Stop an exercise if you feel dizzy, breathless or
              uncomfortable. Return to your normal breathing.
              These exercises are general wellbeing suggestions,
              not medical treatment or a replacement for
              professional advice.
            </p>
          </section>

          {/* NHS further information */}
          <section className="mb-12">
            <h2 className="mb-5 font-serif text-3xl font-medium text-[#203E31]">
              Further support and trusted information
            </h2>

            <p className="mb-6 text-base leading-8 text-[#536653]">
              If you would like to learn more about breathing
              exercises, stress or relaxation, the NHS provides
              helpful guidance and practical information.
              These resources offer additional advice on using
              breathing techniques safely and comfortably.
            </p>

            <div className="rounded-2xl border border-[#DCE1D5] bg-[#EEF0E7] p-6">
              <h3 className="mb-4 text-lg font-semibold text-[#294B32]">
                Helpful NHS resources
              </h3>

              <ul className="space-y-5 text-sm leading-6">
                <li>
                  <a
                    href="https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#55745B] underline underline-offset-4 hover:text-[#203E31]"
                  >
                    NHS: Breathing exercises for stress
                  </a>
                  <p className="mt-1 text-[#657565]">
                    A simple calming breathing technique that can
                    be practised in a comfortable position and
                    incorporated into your daily routine.
                  </p>
                </li>

                <li>
                  <a
                    href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#55745B] underline underline-offset-4 hover:text-[#203E31]"
                  >
                    NHS: Get help with stress
                  </a>
                  <p className="mt-1 text-[#657565]">
                    Information about recognising stress and
                    exploring practical ways to manage it.
                  </p>
                </li>

                <li>
                  <a
                    href="https://www.berkshirehealthcare.nhs.uk/advice/how-breathing-can-reduce-stress-and-anxiety"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#55745B] underline underline-offset-4 hover:text-[#203E31]"
                  >
                    Berkshire Healthcare NHS: How breathing can
                    reduce stress and anxiety
                  </a>
                  <p className="mt-1 text-[#657565]">
                    Further information about breathing patterns
                    and practical techniques for everyday use.
                  </p>
                </li>
              </ul>
            </div>
          </section>

          {/* Mind Reliever information panel */}
          <section className="mb-12">
            <div className="rounded-3xl bg-[#E8EDE2] p-7 sm:p-9">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8E2D2] text-[#426449]">
                <Wind size={25} />
              </div>

              <h2 className="mb-4 font-serif text-3xl font-medium text-[#203E31]">
                Making space for a more balanced you
              </h2>

              <p className="mb-5 text-base leading-8 text-[#536653]">
                At Mind Reliever, we believe that looking after
                your wellbeing can start with small, achievable
                steps. Our app brings together guided exercises,
                breathing practices, relaxation tools and
                personalised programmes to help you build
                supportive habits at your own pace.
              </p>

              <p className="mb-6 text-base leading-8 text-[#536653]">
                You can explore different tools and activities
                and find approaches that feel helpful to you.
                Take things one step at a time and make space
                for your own wellbeing.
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

          {/* Final thought */}
          <section className="mb-12 border-t border-[#DCE1D5] pt-8">
            <h2 className="mb-4 font-serif text-2xl font-medium text-[#203E31]">
              A final thought
            </h2>

            <p className="mb-5 text-base leading-8 text-[#536653]">
              Making time to pause and notice your breathing
              can be a simple way to reconnect with the present.
              You do not need to practise perfectly or make
              significant changes all at once.
            </p>

            <p className="text-base leading-8 text-[#536653]">
              Be patient with yourself. Find an exercise that
              feels comfortable, take things at your own pace
              and remember that small moments of self-care matter.
            </p>
          </section>

          {/* Article information */}
          <section className="mb-12 rounded-2xl border border-[#DCE1D5] bg-white/50 p-6">
            <h2 className="mb-3 text-lg font-semibold text-[#294B32]">
              About this article
            </h2>

            <p className="mb-3 text-sm leading-7 text-[#657565]">
              Written and published by Mind Reliever on {publishedDate}.
              This article is intended for general wellbeing information
              and has not been medically reviewed.
            </p>

            <p className="text-sm leading-7 text-[#657565]">
              The information is not a substitute for professional
              medical advice, diagnosis or treatment. Always speak
              to a qualified healthcare professional about concerns
              relating to your health.
            </p>
          </section>

          {/* Closing website call to action */}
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

          {/* Article navigation */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#DCE1D5] pt-8">
            <a
              href="/resources/understanding-anxiety"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#55745B] transition hover:text-[#294B32]"
            >
              <ArrowLeft size={16} />
              Previous article
            </a>

            <a
              href="/resources"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#55745B] transition hover:text-[#294B32]"
            >
              All resources
              <ArrowRight size={16} />
            </a>
          </div>

          <p className="mt-10 text-center text-xs leading-6 text-[#82907F]">
            Mind Reliever provides general wellbeing information.
            It is not a medical service or a substitute for
            professional support.
          </p>
        </div>
      </article>
    </main>
  );
}
