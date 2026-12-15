
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Users,
  Heart,
  TrendingUp,
  Instagram,
  Sparkles,
  Send,
} from "lucide-react";
import { submitPartnerApplication } from "@/functions/support.functions";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Creator Partners · Mind Reliever" },
      {
        name: "description",
        content:
          "Partner with Mind Reliever and help more people make space for a calmer, more balanced life.",
      },
      { property: "og:title", content: "Creator Partners · Mind Reliever" },
      {
        property: "og:description",
        content: "Join the Mind Reliever Creator Partners Programme.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    platforms: "",
    profiles: "",
    location: "",
    audienceSize: "",
    message: "",
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function updateField(
    field: keyof typeof form,
    value: string,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await submitPartnerApplication({ data: form });
      setSubmitted(true);
    } catch (err) {
      console.error("Partner application failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Your application could not be sent. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f3ea] text-[#294b32]">
      <header className="border-b border-[#294b32]/10 bg-[#fbfaf5]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#294b32] text-white">
              <Heart size={20} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              Mind Reliever
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#294b32]/70 transition hover:text-[#294b32]"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </div>
      </header>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#294b32]/15 bg-white/70 px-4 py-2 text-sm font-medium">
              <Sparkles size={15} />
              Mind Reliever Creator Partners
            </div>

            <h1 className="font-display text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
              Help people find a little more space in their day.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#294b32]/75">
              We are looking for genuine creators who care about everyday
              wellbeing, taking a moment to pause, and helping people build
              healthier daily routines.
            </p>

            <a
              href="#apply"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#294b32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#203d29]"
            >
              Apply to become a partner
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-[#294b32]/10 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#294b32]">
                <Users size={23} />
              </div>
              <h2 className="mt-5 font-display text-xl font-medium">
                Be part of something positive
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#294b32]/70">
                Introduce your audience to practical wellbeing tools,
                relaxation exercises and a little more breathing space.
              </p>
            </div>

            <div className="rounded-3xl border border-[#294b32]/10 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#294b32]">
                <TrendingUp size={23} />
              </div>
              <h2 className="mt-5 font-display text-xl font-medium">
                Earn through referrals
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#294b32]/70">
                Our proposed standard partner rate is 30% commission on
                eligible paid subscriptions attributed to your referrals.
              </p>
            </div>

            <div className="rounded-3xl border border-[#294b32]/10 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#294b32]">
                <Instagram size={23} />
              </div>
              <h2 className="mt-5 font-display text-xl font-medium">
                Create in your own style
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#294b32]/70">
                Share authentic content with your community across the
                social platforms you already use.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl bg-[#294b32] p-8 text-white sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/65">
              The proposed commission
            </p>
            <p className="mt-4 font-display text-5xl font-medium sm:text-6xl">
              30%
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">
              Earn commission on eligible new paid subscriptions that are
              successfully attributed to your referral link. Free downloads
              and trial registrations do not earn commission.
            </p>
            <p className="mt-5 text-sm leading-6 text-white/65">
              Partner applications are subject to approval. Commission
              arrangements, referral attribution, payment timing and
              eligibility will be confirmed in a partner agreement before
              participation begins.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-medium">
                Who are we looking for?
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-[#294b32]/75">
                {[
                  "Wellbeing, lifestyle and self-care creators.",
                  "Creators who make relatable, authentic content.",
                  "People who want to encourage positive everyday habits.",
                  "Creators with an engaged audience, whatever its size.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-[#567b4c]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium">
                How does it work?
              </h2>
              <ol className="mt-6 space-y-4 text-sm leading-7 text-[#294b32]/75">
                <li>
                  <strong className="text-[#294b32]">1. Apply.</strong>{" "}
                  Tell us a little about yourself and your audience.
                </li>
                <li>
                  <strong className="text-[#294b32]">2. Get approved.</strong>{" "}
                  We review your application and discuss the partnership.
                </li>
                <li>
                  <strong className="text-[#294b32]">3. Share.</strong>{" "}
                  Approved partners receive their own referral link once
                  tracking is ready.
                </li>
                <li>
                  <strong className="text-[#294b32]">4. Earn.</strong>{" "}
                  Eligible commissions are calculated and paid under your
                  agreed partner terms.
                </li>
              </ol>
            </div>
          </div>

          <div
            id="apply"
            className="mt-16 scroll-mt-8 rounded-3xl border border-[#294b32]/10 bg-white p-8 sm:p-12"
          >
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#294b32]">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="mt-6 font-display text-3xl font-medium">
                  Application received
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#294b32]/70">
                  Thank you for your interest in becoming a Mind Reliever
                  Creator Partner. We have received your application and
                  will review your details.
                </p>
                <p className="mt-4 text-sm text-[#294b32]/70">
                  Please check your inbox for an acknowledgement email.
                </p>
                <Link
                  to="/"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#294b32] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#203d29]"
                >
                  Return to homepage
                  <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#294b32]">
                    <Send size={23} />
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-medium">
                    Apply to become a partner
                  </h2>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#294b32]/70">
                    Tell us a little about yourself and your audience.
                    Complete the form below and your application will be
                    sent directly to our team.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="mx-auto mt-10 max-w-2xl space-y-6"
                >
                  <div>
                    <label
                      htmlFor="partner-name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Your name
                    </label>
                    <input
                      id="partner-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Email address
                    </label>
                    <input
                      id="partner-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-platforms"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Which social platforms do you use?
                    </label>
                    <input
                      id="partner-platforms"
                      name="platforms"
                      type="text"
                      required
                      minLength={2}
                      maxLength={300}
                      value={form.platforms}
                      onChange={(event) =>
                        updateField("platforms", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                      placeholder="e.g. Instagram, TikTok, YouTube"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-profiles"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Links to your social profiles
                    </label>
                    <textarea
                      id="partner-profiles"
                      name="profiles"
                      required
                      minLength={3}
                      maxLength={1000}
                      rows={3}
                      value={form.profiles}
                      onChange={(event) =>
                        updateField("profiles", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                      placeholder="Paste your profile links here"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-location"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Your location or main audience
                    </label>
                    <input
                      id="partner-location"
                      name="location"
                      type="text"
                      required
                      minLength={2}
                      maxLength={150}
                      value={form.location}
                      onChange={(event) =>
                        updateField("location", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                      placeholder="e.g. UK, mainly adults aged 25–45"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-audience"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Approximate audience size
                    </label>
                    <select
                      id="partner-audience"
                      name="audienceSize"
                      required
                      value={form.audienceSize}
                      onChange={(event) =>
                        updateField("audienceSize", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                    >
                      <option value="">Choose an audience size</option>
                      <option value="Under 1,000">Under 1,000</option>
                      <option value="1,000–5,000">1,000–5,000</option>
                      <option value="5,001–10,000">5,001–10,000</option>
                      <option value="10,001–50,000">10,001–50,000</option>
                      <option value="50,001–100,000">50,001–100,000</option>
                      <option value="Over 100,000">Over 100,000</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-message"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Why would you like to work with Mind Reliever?
                    </label>
                    <textarea
                      id="partner-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={3000}
                      rows={5}
                      value={form.message}
                      onChange={(event) =>
                        updateField("message", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#294b32]/20 bg-[#fbfaf5] px-4 py-3 text-sm outline-none transition focus:border-[#567b4c] focus:ring-2 focus:ring-[#567b4c]/15"
                      placeholder="Tell us about your content, your audience and why this partnership interests you."
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="partner-website">
                      Leave this field empty
                    </label>
                    <input
                      id="partner-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(event) =>
                        updateField("website", event.target.value)
                      }
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#294b32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#203d29] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Sending your application..."
                      : "Submit partner application"}
                    {!submitting && <ArrowRight size={17} />}
                  </button>

                  <p className="text-center text-xs leading-6 text-[#294b32]/55">
                    Your details will be used to review your partner
                    application and contact you about it. Submitting an
                    application does not guarantee acceptance.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#294b32]/10 bg-[#fbfaf5] px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-[#294b32]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mind Reliever.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="transition hover:text-[#294b32]">
              Privacy
            </Link>
            <Link to="/terms" className="transition hover:text-[#294b32]">
              Terms
            </Link>
            <Link
              to="/disclaimer"
              className="transition hover:text-[#294b32]"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
