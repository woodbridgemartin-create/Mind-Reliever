
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  PlayCircle,
  Sparkles,
  Smartphone,
  Clock,
  Download,
} from "lucide-react";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () => ({
    meta: [
      { title: "Articles & Resources | Mind Reliever" },
      {
        name: "description",
        content:
          "Explore practical articles, helpful guidance and videos about everyday wellbeing, anxiety, breathing, relaxation and sleep.",
      },
      {
        property: "og:title",
        content: "Articles & Resources | Mind Reliever",
      },
      {
        property: "og:description",
        content:
          "Practical guidance, helpful ideas and breathing exercises to support your everyday wellbeing.",
      },
    ],
  }),
});

const topics = [
  {
    number: "01",
    title: "Understanding anxiety",
    description:
      "Explore everyday anxiety, how it can affect us and practical ways to understand what we are feeling.",
    href: "/resources/understanding-anxiety",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A peaceful moment of mindfulness and reflection",
    readTime: "6 minute read",
  },
  {
    number: "02",
    title: "Breathing & relaxation",
    description:
      "Discover simple breathing practices and relaxation techniques to help you pause and unwind.",
    href: "/resources/breathing-relaxation",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A person practising gentle movement and relaxation",
    readTime: "6–8 minute read",
  },
  {
    number: "03",
    title: "Sleep & rest",
    description:
      "Explore helpful ideas for creating calmer evenings and building more restful routines.",
  },
  {
    number: "04",
    title: "Everyday wellbeing",
    description:
      "Practical thoughts and ideas to help make time for yourself and support your everyday wellbeing.",
  },
];

const googlePlayUrl =
  "https://play.google.com/store/search?q=Mind%20Reliever&c=apps";

function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f0] text-[#24352b]">
      {/* Header */}
      <header className="border-b border-black/[0.06]">
        <div className="mx-auto flex h-[90px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link to="/">
            <img
              src="/images/mind-reliever-logo.png"
              alt="Mind Reliever"
              className="h-16 w-auto max-w-[250px] object-contain"
            />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#68766a] transition hover:text-[#203e31]"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#203e31] px-5 py-24 text-white sm:px-8 lg:py-32">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-[1100px]">
          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#c2d1b4]">
            Learn, explore and find helpful ideas
          </p>

          <h1 className="mt-6 max-w-[800px] text-[48px] font-medium leading-[1.04] tracking-[-2.5px] sm:text-[68px]">
            Articles &
            <br />
            <span className="font-serif font-normal italic text-[#c2d1b4]">
              Resources.
            </span>
          </h1>

          <p className="mt-7 max-w-[590px] text-[14px] leading-8 text-white/70 sm:text-[16px]">
            A growing collection of practical guidance, helpful ideas and
            videos to explore everyday wellbeing. Take your time, discover
            something useful and find what feels right for you.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="px-5 py-24 sm:px-8 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <BookOpen size={20} className="text-[#718b70]" />
            <p className="text-[10px] font-semibold uppercase tracking-[2.2px] text-[#788b73]">
              Explore our guides
            </p>
          </div>

          <h2 className="mt-5 text-[38px] font-medium tracking-[-1.8px] text-[#293b2e] sm:text-[48px]">
            Articles
          </h2>

          <p className="mt-5 max-w-[600px] text-[13px] leading-7 text-[#788277]">
            Straightforward information, practical suggestions and ideas
            to help you make more space for everyday wellbeing.
          </p>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-2">
            {topics.map((topic) => (
              <article
                key={topic.number}
                className="group flex flex-col overflow-hidden border border-[#e2e3d9] bg-white/60 transition duration-300 hover:border-[#b9c8b5] hover:shadow-lg hover:shadow-[#203e31]/5"
              >
                {topic.image ? (
                  <div className="overflow-hidden">
                    <img
                      src={topic.image}
                      alt={topic.imageAlt}
                      className="h-[230px] w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="flex h-[230px] items-center justify-center bg-[#e8ece3]">
                    <BookOpen
                      size={38}
                      strokeWidth={1.2}
                      className="text-[#82917f]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[2px] text-[#82917f]">
                      {topic.number}
                    </span>

                    {topic.readTime && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] text-[#879184]">
                        <Clock size={12} />
                        {topic.readTime}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.5px] text-[#344638]">
                    {topic.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-7 text-[#788277]">
                    {topic.description}
                  </p>

                  <div className="mt-auto pt-7">
                    {topic.href ? (
                      <Link
                        to={topic.href}
                        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#526d56] transition hover:text-[#203e31]"
                      >
                        Read article
                        <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#718b70]">
                        Coming soon
                        <ArrowRight size={13} />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* App download section */}
      <section
        id="download"
        className="scroll-mt-8 bg-[#203e31] px-5 py-24 text-white sm:px-8 lg:px-14 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1100px] items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <Smartphone size={21} className="text-[#c2d1b4]" />
              <p className="text-[10px] font-semibold uppercase tracking-[2.2px] text-[#c2d1b4]">
                Your everyday wellbeing space
              </p>
            </div>

            <h2 className="mt-6 max-w-[600px] text-[38px] font-medium leading-tight tracking-[-1.8px] sm:text-[48px]">
              Make space for a more balanced you.
            </h2>

            <p className="mt-6 max-w-[520px] text-[14px] leading-8 text-white/70">
              Discover Mind Reliever, bringing together guided exercises,
              breathing and relaxation practices, wellbeing tools and
              personalised programmes to support your everyday wellbeing.
            </p>

            <a
              href={googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f7f6f0] px-7 py-4 text-[12px] font-semibold text-[#203e31] transition hover:bg-white"
            >
              <Download size={16} />
              Find Mind Reliever on Google Play
              <ArrowRight size={15} />
            </a>

            <p className="mt-5 text-[11px] text-white/50">
              iOS version coming soon.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-5 sm:p-8">
              <img
                src="/images/mind-reliever-logo.png"
                alt="Mind Reliever"
                className="mx-auto h-20 w-auto max-w-full object-contain"
              />

              <div className="mt-7 border-t border-white/10 pt-7">
                <div className="flex items-center gap-3">
                  <Sparkles size={19} className="text-[#c2d1b4]" />
                  <p className="text-[13px] font-medium text-white">
                    Small steps. Your own pace.
                  </p>
                </div>

                <p className="mt-4 text-[12px] leading-7 text-white/60">
                  Make a little time for yourself and explore ways to
                  support your wellbeing, whenever you need it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="bg-[#e8ece3] px-5 py-24 sm:px-8 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-3">
            <PlayCircle size={21} className="text-[#718b70]" />
            <p className="text-[10px] font-semibold uppercase tracking-[2.2px] text-[#788b73]">
              Watch and discover
            </p>
          </div>

          <h2 className="mt-5 text-[38px] font-medium tracking-[-1.8px] text-[#293b2e] sm:text-[48px]">
            Videos
          </h2>

          <p className="mt-5 max-w-[600px] text-[13px] leading-7 text-[#788277]">
            Watch helpful videos and explore ideas around breathing,
            relaxation and everyday wellbeing. New videos will be added
            as they are published.
          </p>

          <div className="mt-12 flex flex-col items-center border border-[#d7dfd3] bg-[#f7f6f0]/70 px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#dce6d6] text-[#526d56]">
              <PlayCircle size={28} strokeWidth={1.4} />
            </div>

            <h3 className="mt-6 text-[20px] font-semibold text-[#344638]">
              Videos coming soon
            </h3>

            <p className="mt-3 max-w-[430px] text-[12px] leading-6 text-[#788277]">
              We're building a collection of videos to accompany our
              articles and provide more ways to explore everyday wellbeing.
            </p>

            <a
              href="https://www.youtube.com/@mindrelieverchannel"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#203e31] px-6 py-3.5 text-[11px] font-semibold text-white transition hover:bg-[#365844]"
            >
              Visit our YouTube channel
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-24 text-center sm:px-8">
        <div className="mx-auto max-w-[650px]">
          <Sparkles size={25} className="mx-auto text-[#718b70]" />

          <h2 className="mt-6 text-[34px] font-medium tracking-[-1.5px] text-[#293b2e] sm:text-[42px]">
            Make a little space for yourself.
          </h2>

          <p className="mt-5 text-[13px] leading-7 text-[#788277]">
            Explore the Mind Reliever tools and discover practical ways
            to make time for your everyday wellbeing.
          </p>

          <a
            href="#download"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#203e31] px-7 py-4 text-[12px] font-semibold text-white transition hover:bg-[#365844]"
          >
            Discover Mind Reliever
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#17251f] px-5 py-9 text-center text-[11px] text-white/45">
        <Link
          to="/"
          className="text-white/70 transition hover:text-white"
        >
          Mind Reliever
        </Link>

        <div className="mt-4 flex flex-wrap justify-center gap-5">
          <Link
            to="/privacy"
            className="transition hover:text-white"
          >
            Privacy
          </Link>

          <Link
            to="/terms"
            className="transition hover:text-white"
          >
            Terms
          </Link>

          <Link
            to="/contact"
            className="transition hover:text-white"
          >
            Contact
          </Link>
        </div>

        <p className="mt-4">
          © {new Date().getFullYear()} Mind Reliever. All rights reserved.
        </p>

        <p className="mt-2">
          General wellbeing information, not a substitute for professional support.
        </p>
      </footer>
    </main>
  );
}

