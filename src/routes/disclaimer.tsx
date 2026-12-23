
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, HeartHandshake, Leaf } from "lucide-react";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Wellbeing Disclaimer · Mind Reliever" },
      {
        name: "description",
        content:
          "Important information about Mind Reliever, self-guided wellbeing activities and professional support.",
      },
      { property: "og:title", content: "Wellbeing Disclaimer · Mind Reliever" },
      {
        property: "og:description",
        content: "Understand the purpose and limitations of Mind Reliever.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DisclaimerPage,
});

const sections = [
  {
    title: "1. What Mind Reliever is",
    content: [
      "Mind Reliever is a self-guided wellbeing resource designed to help adults explore everyday stress, develop helpful routines and practise relaxation techniques.",
      "Its content may include educational material, breathing exercises, relaxation activities, reflections, wellbeing check-ins and progress tracking. It offers separate 30-day, 90-day and 365-day wellbeing programmes, allowing users to choose a journey that suits their needs and pace.",
      "The service is intended to support personal reflection and everyday wellbeing. It is not a clinical or medical service.",
    ],
  },
  {
    title: "2. Not medical advice or treatment",
    content: [
      "Mind Reliever does not provide medical advice, psychological assessment, diagnosis, therapy or treatment.",
      "Nothing in the app is intended to diagnose, treat, cure or prevent anxiety, depression, stress-related disorders or any other medical or mental health condition.",
      "The information and activities are general in nature. They should not replace advice, assessment or treatment from a qualified healthcare professional.",
      "Do not delay seeking professional help because of something you have read or completed in Mind Reliever.",
    ],
  },
  {
    title: "3. Your experience may be different",
    content: [
      "People respond differently to wellbeing information and self-guided activities. We cannot guarantee that using Mind Reliever will improve your mood, reduce stress or produce a particular outcome.",
      "Your progress is personal. Assessment scores, check-ins and activity records are tools for reflection, not clinical measurements or professional assessments.",
      "Completing a programme or exercise does not mean that a health condition has been assessed, resolved or treated.",
    ],
  },
  {
    title: "4. Using exercises safely",
    content: [
      "All exercises are optional. You should decide whether an activity feels appropriate for you.",
      "Breathing and relaxation exercises may not feel comfortable for everyone. If you experience dizziness, discomfort, increased distress or any other unwanted reaction, stop the activity and return to your normal breathing.",
      "Do not force your breathing, hold your breath beyond what feels comfortable or push yourself to complete an exercise.",
      "If an activity consistently makes you feel worse, stop using it and consider speaking with a qualified professional.",
    ],
  },
  {
    title: "5. When to seek professional support",
    content: [
      "If stress, anxiety, low mood or other difficulties persist, become more severe or begin affecting your everyday life, consider speaking with your GP or another qualified healthcare professional.",
      "A professional can help you understand your circumstances and discuss appropriate support or treatment.",
      "Mind Reliever is not monitored by healthcare professionals and cannot provide individual clinical guidance.",
    ],
  },
  {
    title: "6. Urgent help and crisis support",
    content: [
      "Mind Reliever is not an emergency or crisis support service. It is not monitored for urgent messages and cannot provide emergency assistance.",
    ],
  },
  {
    title: "7. Personal responsibility",
    content: [
      "You remain responsible for deciding whether to use the information and activities provided by Mind Reliever.",
      "You should consider your own circumstances, needs and professional advice when deciding what support is right for you.",
      "If you are already receiving care or treatment, do not change or stop it because of information or activities within this app without discussing it with your healthcare professional.",
    ],
  },
];

function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f0] px-5 py-10 text-[#24352b] sm:px-8 sm:py-14 lg:px-14">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-xs font-semibold text-[#718071] transition hover:text-[#203e31]"
        >
          <ArrowLeft size={15} />
          Back to home
        </Link>

        <header className="mb-10 border-b border-[#e2e4d9] pb-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce4d6] bg-[#edf1e8] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#526d56]">
            <HeartHandshake size={15} />
            Your wellbeing comes first
          </div>

          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-[-2px] text-[#293b2e] sm:text-6xl">
            A little clarity
            <br />
            <span className="font-serif font-normal italic text-[#718b70]">
              matters.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#788277] sm:text-base">
            Please understand what Mind Reliever can and cannot provide
            before using its wellbeing tools.
          </p>

          <p className="mt-6 text-[11px] text-[#8a9488]">
            Last updated: 4 December 2026
          </p>
        </header>

        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-[#e5e6dc] bg-white/75 p-6 shadow-[0_4px_20px_rgba(35,53,43,0.025)] sm:p-8"
            >
              <h2 className="text-xl font-semibold tracking-[-0.5px] text-[#293b2e] sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#707d71]">
                {section.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {section.title.startsWith("6.") && (
                <div className="mt-6 space-y-6 rounded-xl bg-[#f1f3ec] p-5">
                  <div>
                    <h3 className="font-semibold text-[#344638]">
                      If you are in England and need urgent mental health help
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#707d71]">
                      Call NHS 111 and select the mental health option, or use
                      the NHS 111 online service.
                    </p>
                    <a
                      href="https://111.nhs.uk/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-[#526d56] underline underline-offset-4 hover:text-[#203e31]"
                    >
                      NHS 111 online
                    </a>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#344638]">
                      If you or someone else is in immediate danger
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#707d71]">
                      Call 999 or go to your nearest Accident and Emergency
                      department (A&E).
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#344638]">
                      If you need someone to listen
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#707d71]">
                      Samaritans offer free telephone support at any time of
                      day or night. Call{" "}
                      <strong className="text-[#344638]">116 123</strong>.
                    </p>
                    <a
                      href="https://www.samaritans.org/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-[#526d56] underline underline-offset-4 hover:text-[#203e31]"
                    >
                      Visit Samaritans
                    </a>
                  </div>

                  <p className="text-xs leading-6 text-[#879184]">
                    These services are independent of Mind Reliever. If you
                    are outside the UK, contact the appropriate emergency or
                    crisis service in your location.
                  </p>
                </div>
              )}
            </section>
          ))}

          <section className="rounded-2xl border border-[#e5e6dc] bg-white/75 p-6 shadow-[0_4px_20px_rgba(35,53,43,0.025)] sm:p-8">
            <h2 className="text-xl font-semibold tracking-[-0.5px] text-[#293b2e] sm:text-2xl">
              8. Contact and other policies
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-[#707d71]">
              <p>
                Mind Reliever is a trading name of Leadsopedia Limited,
                company number 13145058.
              </p>
              <p>
                Company address: Suite 9, Bicycle Mews, London SW4 6FE,
                United Kingdom.
              </p>
              <p>
                For information about how personal information is handled,
                please read our{" "}
                <Link
                  to="/privacy"
                  className="font-semibold text-[#526d56] underline underline-offset-4 hover:text-[#203e31]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <p>
                You can also read our{" "}
                <Link
                  to="/terms"
                  className="font-semibold text-[#526d56] underline underline-offset-4 hover:text-[#203e31]"
                >
                  Terms and Conditions
                </Link>
                .
              </p>
              <p>
                General enquiries:{" "}
                <a
                  href="mailto:support@mindreliever.com"
                  className="font-semibold text-[#526d56] underline underline-offset-4 hover:text-[#203e31]"
                >
                  support@mindreliever.com
                </a>
              </p>
            </div>
          </section>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-[#e2e4d9] pt-8 text-center">
          <div className="flex items-center gap-2 text-[#526d56]">
            <Leaf size={17} />
            <span className="text-sm font-semibold tracking-[-0.3px]">
              mindreliever
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071] transition hover:text-[#203e31]"
          >
            <ArrowLeft size={14} />
            Return to Mind Reliever home
          </Link>
        </div>
      </div>
    </main>
  );
}


