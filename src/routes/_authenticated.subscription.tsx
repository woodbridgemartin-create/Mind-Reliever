
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { membershipOptions, trialDays } from "@/lib/membership";
import {
  activateTrial,
  readMembership,
} from "@/lib/membership.functions";
import {
  buyPlaySubscription,
  getPlayPrices,
  restorePlayPurchases,
} from "@/lib/google-play-billing";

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

type PlayPrice = {
  itemId: string;
  price: {
    currency: string;
    value: string;
  };
};

const productIds: Record<string, string> = {
  quarterly: "mindreliever_quarterly",
  annual: "mindreliever_annual",
};

export const Route = createFileRoute("/_authenticated/subscription")({
  head: () => ({
    meta: [
      { title: "Membership · Mind Reliever" },
      {
        name: "description",
        content: "Manage your Mind Reliever membership.",
      },
    ],
  }),
  component: SubscriptionPage,
});

function SubscriptionPage() {
  const [membership, setMembership] =
    useState<MembershipData | null>(null);

  const [prices, setPrices] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<string | null>(null);
  const [trialActivating, setTrialActivating] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [billingAvailable, setBillingAvailable] = useState(false);

  async function refreshMembership() {
    setLoading(true);
    setError(null);

    try {
      const result = await readMembership();
      setMembership(result);
      return result;
    } catch {
      setError(
        "Membership information could not be verified. Please try again."
      );
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function handleActivateTrial() {
    setTrialActivating(true);
    setError(null);

    try {
      const result = await activateTrial();

      if (!result?.activated) {
        throw new Error("Your free trial could not be activated.");
      }

      const updated = await refreshMembership();

      if (!updated?.trial) {
        throw new Error(
          "Your trial was activated, but its status could not be refreshed. Please refresh your membership status."
        );
      }

      toast.success("Your 3-day free trial is now active.");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Your free trial could not be activated.";

      setError(message);
      toast.error(message);
    } finally {
      setTrialActivating(false);
    }
  }

  async function loadPrices() {
    try {
      const details = await getPlayPrices();
      const formatted: Record<string, string> = {};

      for (const item of details as PlayPrice[]) {
        formatted[item.itemId] = new Intl.NumberFormat(
          navigator.language,
          {
            style: "currency",
            currency: item.price.currency,
          }
        ).format(Number(item.price.value));
      }

      setPrices(formatted);
      setBillingAvailable(true);
    } catch {
      setBillingAvailable(false);
    }
  }

  useEffect(() => {
    void refreshMembership();
    void loadPrices();
  }, []);

  async function handlePurchase(productId: string) {
    setBuying(productId);
    setError(null);

    try {
      const result = await buyPlaySubscription(productId);

      if (!result?.verified) {
        throw new Error("Your purchase could not be verified.");
      }

      await refreshMembership();

      toast.success("Your Google Play purchase has been verified.");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Purchase could not be completed.";

      setError(message);
      toast.error(message);
    } finally {
      setBuying(null);
    }
  }

  async function handleRestore() {
    setRestoring(true);
    setError(null);

    try {
      const count = await restorePlayPurchases();
      const result = await refreshMembership();

      if (count > 0 && result?.access) {
        toast.success("Your membership has been restored.");
      } else {
        toast.info("No active Google Play membership was found.");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Purchases could not be restored.";

      setError(message);
      toast.error(message);
    } finally {
      setRestoring(false);
    }
  }

  const trial = membership?.trial ?? null;

  const trialActive =
    Boolean(trial) &&
    Date.parse(trial!.expires_at) >
      Date.parse(membership?.serverNow ?? "");

  const membershipActive =
    Boolean(membership?.access) && !trialActive;

  const trialExpired = Boolean(trial) && !trialActive;

  const canActivateTrial =
    !loading &&
    Boolean(membership) &&
    !trial &&
    !membership?.membership &&
    !membershipActive;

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
        description="Start with a free trial or choose quarterly or annual membership through Google Play."
      />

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
              <p className="mt-2 text-sm text-[#A15D48]">
                Membership could not be verified.
              </p>
            ) : trialActive ? (
              <>
                <Badge className="mt-3 border border-[#C8DCC3] bg-[#E8EFE5] text-[#34543A]">
                  <Check className="size-3.5" />
                  Free trial active
                </Badge>
                <p className="mt-3 text-sm text-[#68786A]">
                  Your trial is active and your programme should be available.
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
                <p className="mt-3 text-sm text-[#68786A]">
                  Your membership currently provides programme access.
                </p>
                {membership?.membership?.access_until && (
                  <p className="mt-2 text-xs text-[#788578]">
                    Access until:{" "}
                    {new Date(
                      membership.membership.access_until
                    ).toLocaleString("en-GB")}
                  </p>
                )}
                {membership?.membership?.cancel_at_period_end && (
                  <p className="mt-2 text-xs text-[#956B52]">
                    Your subscription is set not to renew.
                  </p>
                )}
              </>
            ) : trialExpired ? (
              <>
                <Badge className="mt-3 border border-[#E5D8CD] bg-[#F3EAE2] text-[#956B52]">
                  Trial ended
                </Badge>
                <p className="mt-3 text-sm text-[#68786A]">
                  Your previous trial has expired. Choose a membership below to continue.
                </p>
              </>
            ) : (
              <>
                <Badge className="mt-3 border border-[#E5D8CD] bg-[#F3EAE2] text-[#956B52]">
                  No active membership
                </Badge>
                <p className="mt-3 text-sm text-[#68786A]">
                  Eligible new members can activate a three-day free trial directly through Mind Reliever.
                </p>
              </>
            )}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-[#E8D8CE] bg-[#F8F0EA] p-4 text-sm text-[#875B45]"
          >
            {error}
          </div>
        )}

        <div className="mt-6 border-t border-[#E2E8DE] pt-5">
          {(trialActive || membershipActive) && (
            <Button asChild className="bg-[#294B32] text-white">
              <Link to="/programme">
                Go to my programme <ArrowRight />
              </Link>
            </Button>
          )}

          <Button
            variant="outline"
            onClick={() => void refreshMembership()}
            disabled={loading}
            className="ml-2 border-[#B8CBB4] text-[#34543A]"
          >
            Refresh status
          </Button>
        </div>
      </Card>

      {canActivateTrial && (
        <Card className="mt-6 rounded-2xl border border-[#C8DCC3] bg-[#E8EFE5] p-6">
          <h2 className="font-display text-xl font-semibold text-[#294B32]">
            Start your 3-day free trial
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#456A49]">
            Activate your free trial directly through Mind Reliever.
            No Google Play checkout or payment card is required.
          </p>

          <Button
            size="lg"
            disabled={trialActivating || buying !== null}
            onClick={() => void handleActivateTrial()}
            className="mt-5 w-full bg-[#294B32] text-white hover:bg-[#365D3F]"
          >
            {trialActivating
              ? "Activating your free trial…"
              : "Activate my 3-day free trial"}
            {!trialActivating && <ArrowRight className="size-4" />}
          </Button>
        </Card>
      )}

      <div className="mt-9">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#66805F]">
          Membership options
        </p>

        <h2 className="mt-2 font-display text-2xl font-semibold text-[#294B32]">
          Choose your membership
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#788578]">
          Payments are processed securely through Google Play.
          The separate three-day free trial is activated directly through Mind Reliever.
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {membershipOptions.map((plan) => {
            const productId = productIds[plan.id];

            return (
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
                  {prices[productId] ?? plan.price}
                </p>

                <p className="mt-1 text-xs text-[#788578]">
                  {prices[productId]
                    ? "Price supplied by Google Play"
                    : "Store price will be confirmed at checkout"}
                </p>

                <ul className="my-6 flex-1 space-y-3 text-sm leading-6 text-[#68786A]">
                  <li className="flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-[#66805F]" />
                    Full programme membership
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-[#66805F]" />
                    {trialDays}-day free trial available separately for eligible new members
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-1 size-4 shrink-0 text-[#66805F]" />
                    Saved wellbeing history retained
                  </li>
                </ul>

                <Button
                  size="lg"
                  disabled={
                    !billingAvailable ||
                    buying !== null ||
                    loading ||
                    membershipActive ||
                    trialActive
                  }
                  onClick={() => void handlePurchase(productId)}
                  className="w-full bg-[#294B32] text-white hover:bg-[#365D3F]"
                >
                  {buying === productId
                    ? "Opening Google Play…"
                    : "Continue with Google Play"}
                  {!buying && <ArrowRight className="size-4" />}
                </Button>

                {!billingAvailable && (
                  <p className="mt-3 text-xs leading-5 text-[#956B52]">
                    Open the installed Mind Reliever Android app to use Google Play checkout.
                  </p>
                )}

                <div className="mt-5 border-t border-[#E2E8DE] pt-4">
                  <Link
                    to="/refunds"
                    className="text-sm font-semibold text-[#456A49] underline underline-offset-4"
                  >
                    Refund policy and cancellations
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <section className="mt-9 rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 sm:p-7">
        <h2 className="font-display text-xl font-semibold text-[#294B32]">
          Restore a previous purchase
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#788578]">
          If you have already subscribed through Google Play, restore your purchase to reconnect it to your account.
        </p>

        <Button
          variant="outline"
          onClick={() => void handleRestore()}
          disabled={!billingAvailable || restoring}
          className="mt-4 border-[#B8CBB4] text-[#34543A]"
        >
          {restoring ? "Checking purchases…" : "Restore purchases"}
        </Button>
      </section>

      <section className="mt-9 rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 sm:p-7">
        <h2 className="font-display text-xl font-semibold text-[#294B32]">
          Trial, renewal and cancellation
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div>
            <Clock3 className="size-5 text-[#66805F]" />
            <h3 className="mt-3 text-sm font-semibold">Three-day trial</h3>
            <p className="mt-2 text-xs leading-6 text-[#788578]">
              Eligible new members can activate a three-day trial directly through Mind Reliever, without Google Play checkout.
            </p>
          </div>

          <div>
            <CreditCard className="size-5 text-[#66805F]" />
            <h3 className="mt-3 text-sm font-semibold">Clear renewal terms</h3>
            <p className="mt-2 text-xs leading-6 text-[#788578]">
              Quarterly subscriptions renew every three months; annual subscriptions every twelve months.
            </p>
          </div>

          <div>
            <LockKeyhole className="size-5 text-[#66805F]" />
            <h3 className="mt-3 text-sm font-semibold">Your data stays yours</h3>
            <p className="mt-2 text-xs leading-6 text-[#788578]">
              Membership expiry does not delete your saved wellbeing information.
            </p>
          </div>
        </div>

        <p className="mt-5 border-t border-[#E2E8DE] pt-4 text-sm text-[#788578]">
          Please read our{" "}
          <Link
            to="/refunds"
            className="font-semibold text-[#456A49] underline"
          >
            refund and cancellation policy
          </Link>{" "}
          before purchasing.
        </p>
      </section>

      <section className="mt-8 border-t border-[#DDE5D8] pt-6">
        <h2 className="text-base font-semibold text-[#344238]">
          Need membership help?
        </h2>

        <Button
          asChild
          variant="outline"
          className="mt-4 border-[#B8CBB4] text-[#34543A]"
        >
          <Link to="/support">
            Contact support <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}


