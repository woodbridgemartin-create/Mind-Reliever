
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { Card, PageHeader } from "@/components/ui";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { title: "Refunds and cancellations · Mind Reliever" },
      {
        name: "description",
        content:
          "Refund, cancellation and subscription information for Mind Reliever customers.",
      },
      {
        property: "og:title",
        content: "Refunds and cancellations · Mind Reliever",
      },
      {
        property: "og:description",
        content:
          "Understand Mind Reliever's refund and subscription cancellation policy.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: RefundsPage,
});

function RefundsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Mind Reliever
      </Link>

      <PageHeader
        eyebrow="Customer information"
        title="Refunds and cancellations"
        description="We want you to feel comfortable choosing Mind Reliever. This policy explains how refunds, cancellations and subscription renewals work."
      />

      <Card className="space-y-3 border-primary/20 bg-primary/5 p-5">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <ShieldCheck className="size-5 text-primary" />
          Our 14-day money-back promise
        </div>
        <p className="text-sm leading-7 text-muted-foreground">
          If you purchase your first paid Mind Reliever subscription and
          change your mind, you can request a full refund within 14 days of
          your first payment. This voluntary promise applies to the first
          paid subscription purchase, whether you choose the Quarterly or
          Annual plan.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          This promise does not limit or replace any cancellation or refund
          rights you have under consumer law. Your statutory rights continue
          to apply, including where they provide a right to a refund on a
          later renewal payment.
        </p>
      </Card>

      <Card className="space-y-5 p-6">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            1. Plans and payments
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Mind Reliever offers a free option and paid subscription plans.
            The paid plans currently presented are:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Free plan: £0.</li>
            <li>Quarterly plan: £17.99.</li>
            <li>Annual plan: £49.99.</li>
          </ul>
          <p className="text-sm leading-7 text-muted-foreground">
            The price, subscription period, renewal arrangements and any
            applicable trial or introductory offer will be shown before you
            confirm a purchase. No payment should be taken without your
            agreement to the purchase.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            2. Requesting a refund
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            To request a refund under our 14-day money-back promise, contact
            us within 14 days of your first paid subscription payment.
            Please include the email address associated with your account
            and enough information for us to identify the payment.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            You can contact us by email at{" "}
            <a
              href="mailto:support@mindreliever.com"
              className="font-medium text-primary underline underline-offset-4"
            >
              support@mindreliever.com
            </a>{" "}
            or through the Help and Support section of the app.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Where a refund is approved, it will normally be returned to the
            original payment method. The time it takes to appear in your
            account may depend on your payment provider or bank.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            3. Your legal cancellation rights
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Depending on the type of purchase and the circumstances, UK
            consumer law gives you cancellation rights, including cooling-off
            rights for eligible online purchases and subscription contracts.
            These rights are separate from our voluntary 14-day money-back
            promise.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Where a subscription provides digital content immediately, the
            law may allow a cooling-off cancellation right to be lost once
            supply begins, but only where the required express consent,
            acknowledgement and written confirmation have been obtained.
            We will not treat access to digital content alone as proof that
            you have given that consent or acknowledgement.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Where the law gives you a right to cancel or receive a refund,
            nothing in this policy takes that right away.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            4. Cancelling a subscription
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            You can ask to cancel your Quarterly or Annual subscription so
            that it does not renew for another subscription period. Please
            use the cancellation controls made available in your account or
            contact our support team if you need help.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Unless your legal cancellation rights or an agreed refund
            provide otherwise, cancelling a subscription stops future
            renewals but does not automatically refund a payment already
            made. Access will normally continue until the end of the
            subscription period you have paid for.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Please check the renewal date and cancellation information
            displayed when purchasing your subscription. We will provide
            any notices and cancellation options required by applicable
            consumer law.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            5. Renewal payments
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            If your chosen plan renews automatically, the renewal period,
            amount and timing will be explained before you purchase.
            Applicable legal cancellation and refund rights also apply to
            renewal payments. In particular, certain subscription renewals
            may carry a further cooling-off right under UK subscription
            rules.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            If you believe a payment has been taken incorrectly, contact
            support as soon as possible so that we can investigate.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            6. Free access
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            The Free plan does not require a subscription payment. There is
            therefore no subscription payment to refund for use of the Free
            plan.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            7. Faulty or unavailable services
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            If Mind Reliever does not work as described, or paid access is
            not provided, please contact us. Your rights under the Consumer
            Rights Act 2015 and other applicable consumer protection laws
            are not affected by this policy.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold">
            8. Contact us
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            For refund requests, subscription cancellation questions or
            payment enquiries, contact:
          </p>
          <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-4">
            <Mail className="mt-1 size-5 text-primary" />
            <div className="text-sm leading-6">
              <p className="font-semibold text-foreground">
                Mind Reliever Support
              </p>
              <a
                href="mailto:support@mindreliever.com"
                className="text-primary underline underline-offset-4"
              >
                support@mindreliever.com
              </a>
              <p className="text-muted-foreground">
                <Link
                  to="/contact"
                  className="text-primary underline underline-offset-4"
                >
                  Contact us
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-2 border-t border-border pt-5">
          <h2 className="font-display text-xl font-semibold">
            9. About Mind Reliever
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Mind Reliever is a trading name of Leadsopedia Limited.
            Registered in England and Wales. Company No. 13145058.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
          </p>
          <p className="text-xs text-muted-foreground">
            Policy last updated: 15 December 2026.
          </p>
        </section>
      </Card>
    </div>
  );
}
