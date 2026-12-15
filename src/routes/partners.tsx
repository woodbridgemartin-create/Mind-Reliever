

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Users,
  Heart,
  TrendingUp,
  Mail,
  Instagram,
  Sparkles,
} from "lucide-react";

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
        content:
          "Join the Mind Reliever Creator Partners Programme.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  const applicationSubject = encodeURIComponent(
    "Mind Reliever Creator Partner Application",
  );

  const applicationBody = encodeURIComponent(
    "Hello Mind Reliever team,\n\nI would like to apply to become a Mind Reliever Creator Partner.\n\nMy name:\nEmail address:\nSocial media platform(s):\nProfile link(s):\nLocation / main audience:\nApproximate audience size:\nWhy I would like to work with Mind Reliever:\n\nThank you.",
  );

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
              href={`mailto:support@mindreliever.com?subject=${applicationSubject}&body=${applicationBody}`}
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

          <div className="mt-16 rounded-3xl border border-[#294b32]/10 bg-white p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#294b32]">
              <Mail size={23} />
            </div>
            <h2 className="mt-5 font-display text-2xl font-medium">
              Interested in partnering with us?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#294b32]/70">
              We would love to hear from you. Send us your details and
              social media profiles and our team will be in touch.
            </p>
            <a
              href={`mailto:support@mindreliever.com?subject=${applicationSubject}&body=${applicationBody}`}
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#294b32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#203d29]"
            >
              <Mail size={17} />
              Email your application
            </a>
            <p className="mt-5 text-xs text-[#294b32]/55">
              Applications: support@mindreliever.com
            </p>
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
