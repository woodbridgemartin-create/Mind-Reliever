
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { membershipOptions, trialDays } from "@/lib/membership";
import {
  activateTrial,
  readMembership,
} from "@/lib/membership.functions";

type MembershipData = {
  trial: {
    activated_at: string;
    expires_at: string;
  } | null;
  membership: {
    plan: string;
    status: string;
    access_until: string | null;
    cancel_at_period_end: boolean;
  } | null;
  access: boolean;
  serverNow: string;
};

export const Route = createFileRoute("/subscription")({
  head: () => ({
    meta: [
      { title: "Membership · Mind Reliever" },
      {
        name: "description",
        content:
          "Manage your Mind Reliever membership and three-day trial.",
      },
    ],
  }),
  component: SubscriptionPage,
});

function SubscriptionPage() {
  const [membership, setMembership] =
    useState<MembershipData | null>(null);

  const [loading, setLoading] = useState(true);
  const [activating, setActivating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refreshMembership() {
    setLoading(true);
    setError(null);

    try {
      const result = await readMembership();
      setMembership(result);
      return result;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Membership information could not be loaded.";

      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refreshMembership();
  }, []);

  async function handleActivateTrial() {
    setActivating(true);
    setError(null);

    try {
      await activateTrial();

      const result = await readMembership();

      setMembership(result);

      if (!result?.access) {
        throw new Error(
          "Your trial was requested, but access could not yet be verified. Please refresh the page."
        );
      }

      toast.success("Your 3-day free trial is now active.");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Your trial could not be activated.";

      setError(message);
      toast.error(message);
    } finally {
      setActivating(false);
    }
  }

  const trial = membership?.trial ?? null;

  const trialActive =
    Boolean(trial) &&
    Date.parse(trial!.expires_at) >
      Date.parse(membership?.serverNow ?? "");

  const membershipActive =
    Boolean(membership?.access) && !trialActive;

  const canStartTrial =
    Boolean(membership) &&
    !membership?.access &&
    !trial;

  const trialExpired = Boolean(trial) && !trialActive;

  return (
    <div className="mx-auto max-w-4xl pb-10 text-[#344238]">
      <Link
        to="/profile"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#66805F] hover:text-[#294B32]"
      >
        <ArrowLeft className="size-4" />
        Profile and settings
      </Link>

      <PageHeader
        eyebrow="YOUR MEMBERSHIP"
        title="One membership. Two ways to renew."
        description="Choose quarterly or annual billing when subscriptions become available. Start your eligible free trial below."
      />

      {/* MEMBERSHIP STATUS */}
      <Card className="mt-7 overflow-hidden rounded-2xl border border-[#D5E2D1] bg-[#FAF9F4] p-6 shadow-sm sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#456A49]">
            <ShieldCheck className="size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-display text-xl font-semibold text-[#294B32]">
              Your membership status
            </h2>

            {loading ? (
              <p className="mt-2 text-sm text-[#788578]">
                Checking your membership…
              </p>
            ) : error && !membership ? (
              <p className="mt-2 text-sm leading-6 text-[#A15D48]">
                Membership information could not be verified. Please try
                again.
              </p>
            ) : trialActive ? (
              <>
                <Badge className="mt-3 border border-[#C8DCC3] bg-[#E8EFE5] text-[#34543A]">
                  <Check className="size-3.5" />
                  Free trial active
                </Badge>

                <p className="mt-3 text-sm leading-6 text-[#68786A]">
                  Your three-day trial is active. Your programme lessons
                  should now be available.
                </p>

                <p className="mt-2 text-xs text-[#788578]">
                  Trial ends:{" "}
                  {new Date(trial!.expires_at).toLocaleString("en-GB")}
                </p>
              </>
            ) : membershipActive ? (
              <>
                <Badge className="mt-3 border border-[#C8DCC3] bg-[#E8EFE5] text-[#34543A]">
                  <Check className="size-3.5" />
                  Membership access active
                </Badge>

                <p className="mt-3 text-sm leading-6 text-[#68786A]">
                  Your membership currently provides access to the
                  programme.
                </p>
              </>
            ) : trialExpired ? (
              <>
                <Badge className="mt-3 border border-[#E5D8CD] bg-[#F3EAE2] text-[#956B52]">
                  Trial ended
                </Badge>

                <p className="mt-3 text-sm leading-6 text-[#68786A]">
                  Your previous trial has expired. A second trial cannot be
                  started using the same verified email.
                </p>
              </>
            ) : (
              <>
                <Badge className="mt-3 border border-[#E5D8CD] bg-[#F3EAE2] text-[#956B52]">
                  No active trial or membership
                </Badge>

                <p className="mt-3 text-sm leading-6 text-[#68786A]">
                  If you are eligible, you can start your free three-day
                  trial below. No payment details are required.
                </p>
              </>
            )}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-[#E8D8CE] bg-[#F8F0EA] p-4 text-sm leading-6 text-[#875B45]"
          >
            {error}
          </div>
        )}

        <div className="mt-6 border-t border-[#E2E8DE] pt-5">
          {canStartTrial && (
            <Button
              size="lg"
              onClick={() => void handleActivateTrial()}
              disabled={activating || loading}
              className="w-full bg-[#294B32] text-white hover:bg-[#365D3F] sm:w-auto"
            >
              <Sparkles className="size-4" />
              {activating ? "Activating your trial…" : "Start my free 3-day trial"}
              {!activating && <ArrowRight className="size-4" />}
            </Button>
          )}

          {(trialActive || membershipActive) && (
            <Button asChild className="bg-[#294B32] text-white hover:bg-[#365D3F]">
              <Link to="/programme">
                Go to my programme
                <ArrowRight />
              </Link>
            </Button>
          )}

          {trialExpired && (
            <Button asChild variant="outline">
              <Link to="/support">Contact membership support</Link>
            </Button>
          )}

          {!membership && (
            <Button
              variant="outline"
              onClick={() => void refreshMembership()}
              disabled={loading}
              className="border-[#B8CBB4] text-[#34543A]"
            >
              Try again
            </Button>
          )}
        </div>
      </Card>

      {/* MEMBERSHIP OPTIONS */}
      <div className="mt-9">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#66805F]">
            Membership options
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#294B32]">
            One membership, two billing options
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#788578]">
            Payment integration is not yet available. No subscription
            payment can be taken through this page.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {membershipOptions.map((plan) => (
            <Card
              key={plan.id}
              className="flex flex-col rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 shadow-sm sm:p-7"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#456A49]">
                <CreditCard className="size-5" />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#66805F]">
                Mind Reliever membership
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold text-[#294B32]">
                {plan.name}
              </h3>

              <p className="mt-3 text-sm text-[#788578]">
                {plan.renewal}
              </p>

              <p className="mt-6 text-2xl font-semibold text-[#344238]">
                {plan.price}
              </p>

              <p className="mt-1 text-xs text-[#788578]">
                Indicative planned price, not currently payable
              </p>

              <ul className="my-6 flex-1 space-y-3 text-sm leading-6 text-[#68786A]">
                <li className="flex gap-2">
                  <Check className="mt-1 size-4 shrink-0 text-[#66805F]" />
                  The same membership on either billing option
                </li>
                <li className="flex gap-2">
                  <Check className="mt-1 size-4 shrink-0 text-[#66805F]" />
                  {trialDays}-day trial for eligible new subscribers
                </li>
                <li className="flex gap-2">
                  <Check className="mt-1 size-4 shrink-0 text-[#66805F]" />
                  Your saved wellbeing history is retained
                </li>
              </ul>

              <div className="mb-5 border-t border-[#E2E8DE] pt-4">
                <Link
                  to="/refunds"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#456A49] underline underline-offset-4 hover:text-[#294B32]"
                >
                  14-day refund policy and cancellations
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <Badge className="w-fit border border-[#E5D8CD] bg-[#F3EAE2] text-[#956B52]">
                Payments not connected
              </Badge>
            </Card>
          ))}
        </div>
      </div>

      {/* TRIAL TERMS */}
      <section className="mt-9 rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 sm:p-7">
        <h2 className="font-display text-xl font-semibold text-[#294B32]">
          Trial, renewal and cancellation
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div>
            <Clock3 className="size-5 text-[#66805F]" />
            <h3 className="mt-3 text-sm font-semibold text-[#344238]">
              Three-day trial
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#788578]">
              Eligible new subscribers receive three days of membership
              access. The trial starts only when you activate it.
            </p>
          </div>

          <div>
            <CreditCard className="size-5 text-[#66805F]" />
            <h3 className="mt-3 text-sm font-semibold text-[#344238]">
              Clear renewal terms
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#788578]">
              Quarterly subscriptions are planned to renew every three
              months; annual subscriptions every twelve months. Payment
              terms will be shown before purchase.
            </p>
          </div>

          <div>
            <LockKeyhole className="size-5 text-[#66805F]" />
            <h3 className="mt-3 text-sm font-semibold text-[#344238]">
              Your data stays yours
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#788578]">
              Membership expiry does not delete your saved wellbeing
              information or block account and billing support.
            </p>
          </div>
        </div>

        <p className="mt-5 border-t border-[#E2E8DE] pt-4 text-sm text-[#788578]">
          Please read our{" "}
          <Link
            to="/refunds"
            className="font-semibold text-[#456A49] underline underline-offset-4 hover:text-[#294B32]"
          >
            refund and cancellation policy
          </Link>{" "}
          before purchasing a membership.
        </p>
      </section>

      {/* PAYMENT STATUS */}
      <section className="mt-8 border-t border-[#DDE5D8] pt-6">
        <h2 className="text-base font-semibold text-[#344238]">
          Android payment options
        </h2>

        <p className="mt-2 text-sm leading-7 text-[#788578]">
          Google Play purchases are not configured. Stripe will remain
          unavailable in the Android app until the applicable Google Play
          billing requirements are satisfied.
        </p>

        <Button
          asChild
          variant="outline"
          className="mt-4 border-[#B8CBB4] text-[#34543A]"
        >
          <Link to="/support">
            Membership and billing help
            <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}

