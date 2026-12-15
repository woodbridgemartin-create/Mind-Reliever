
import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Send,
} from "lucide-react";
import { submitPartnerApplication } from "@/lib/account/support.functions";

export const Route = createFileRoute("/partners")({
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
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function updateField(
    field: keyof typeof form,
    value: string,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const result = await submitPartnerApplication({
        data: form,
      });

      if (!result?.success) {
        throw new Error("Your application could not be sent. Please try again.");
      }

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        platforms: "",
        profiles: "",
        location: "",
        audienceSize: "",
        message: "",
        website: "",
      });
    } catch (err) {
      console.error("Partner application error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F3EA] text-[#294B32]">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#526B55] transition hover:text-[#294B32]"
        >
          <ArrowLeft size={16} />
          Back to Mind Reliever
        </Link>

        <section className="mx-auto max-w-3xl">
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4EBDD]">
            <HeartHandshake size={25} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#71866D]">
            Work with Mind Reliever
          </p>

          <h1 className="mb-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Become a Creator Partner
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-8 text-[#5B6D5B]">
            Help more people discover simple ways to make space for a
            more balanced life. We welcome creators, wellbeing
            professionals and community voices who share our approach.
          </p>

          <div className="mb-10 grid gap-5 rounded-3xl border border-[#DCE3D5] bg-white/70 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <h2 className="mb-2 text-lg font-semibold">
                Proposed 30% commission
              </h2>
              <p className="text-sm leading-6 text-[#61715F]">
                We propose a 30% commission on eligible paid
                subscriptions generated through an approved partner
                arrangement.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-lg font-semibold">
                A straightforward partnership
              </h2>
              <p className="text-sm leading-6 text-[#61715F]">
                Tell us about your audience and how you would like to
                work together. We will review your application and
                contact you.
              </p>
            </div>
          </div>

          <div className="mb-10 space-y-3 text-sm leading-6 text-[#61715F]">
            <p>
              <strong className="text-[#294B32]">Please note:</strong>{" "}
              Commission is not payable on free downloads or free
              trials. Referral links and tracking will be provided
              once the partner tracking arrangements are ready.
            </p>
            <p>
              Commission eligibility, attribution, payment timing and
              other terms will be confirmed in a partner agreement.
              Submitting an application does not guarantee acceptance
              or create an entitlement to commission.
            </p>
          </div>

          <section className="rounded-3xl border border-[#DCE3D5] bg-white p-6 shadow-sm sm:p-9">
            <h2 className="mb-2 font-serif text-2xl font-semibold">
              Apply to become a partner
            </h2>
            <p className="mb-8 text-sm leading-6 text-[#71806E]">
              Complete the form below and our team will review your
              application. You do not need to create an account.
            </p>

            {success ? (
              <div className="rounded-2xl border border-[#C9DDC5] bg-[#F0F6ED] p-6">
                <CheckCircle2
                  className="mb-3 text-[#47744B]"
                  size={30}
                />
                <h3 className="mb-2 text-lg font-semibold">
                  Application received
                </h3>
                <p className="text-sm leading-6 text-[#526B55]">
                  Thank you for your interest in partnering with Mind
                  Reliever. Your application has been submitted.
                  Please check your email for an acknowledgement.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Your name *
                    </label>
                    <input
                      id="partner-name"
                      required
                      maxLength={120}
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email address *
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="partner-platforms"
                    className="mb-2 block text-sm font-medium"
                  >
                    Which platforms do you use? *
                  </label>
                  <input
                    id="partner-platforms"
                    required
                    maxLength={300}
                    value={form.platforms}
                    onChange={(event) =>
                      updateField("platforms", event.target.value)
                    }
                    className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                    placeholder="Instagram, TikTok, YouTube, blog, podcast..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-profiles"
                    className="mb-2 block text-sm font-medium"
                  >
                    Links to your profiles or website
                  </label>
                  <textarea
                    id="partner-profiles"
                    rows={3}
                    maxLength={1500}
                    value={form.profiles}
                    onChange={(event) =>
                      updateField("profiles", event.target.value)
                    }
                    className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                    placeholder="Paste your social media or website links"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-location"
                      className="mb-2 block text-sm font-medium"
                    >
                      Your location
                    </label>
                    <input
                      id="partner-location"
                      maxLength={120}
                      value={form.location}
                      onChange={(event) =>
                        updateField("location", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                      placeholder="Country or region"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-audience"
                      className="mb-2 block text-sm font-medium"
                    >
                      Approximate audience size
                    </label>
                    <input
                      id="partner-audience"
                      maxLength={100}
                      value={form.audienceSize}
                      onChange={(event) =>
                        updateField("audienceSize", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                      placeholder="e.g. 5,000 followers"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="partner-message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Tell us about your audience and your ideas *
                  </label>
                  <textarea
                    id="partner-message"
                    required
                    rows={5}
                    maxLength={3000}
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    className="w-full rounded-xl border border-[#D9E0D5] bg-[#FCFCF9] px-4 py-3 text-sm outline-none transition focus:border-[#71866D]"
                    placeholder="Tell us why you would like to work with Mind Reliever and how you might introduce it to your audience."
                  />
                </div>

                <div
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="partner-website">
                    Leave this field empty
                  </label>
                  <input
                    id="partner-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) =>
                      updateField("website", event.target.value)
                    }
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                <p className="text-xs leading-5 text-[#7A8877]">
                  By submitting this form, you agree that Mind Reliever
                  may use the information provided to review your
                  partnership application and contact you about it.
                  See our{" "}
                  <Link
                    to="/privacy"
                    className="font-medium underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#294B32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#203D28] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit application
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </section>

          <p className="mt-8 text-center text-sm text-[#71806E]">
            Questions? Contact{" "}
            <a
              href="mailto:support@mindreliever.com"
              className="font-medium underline underline-offset-2"
            >
              support@mindreliever.com
            </a>
          </p>

          <div className="mt-10 border-t border-[#DCE3D5] pt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#526B55] hover:text-[#294B32]"
            >
              Return to Mind Reliever
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

