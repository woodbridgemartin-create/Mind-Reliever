import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Info, Sparkles } from "lucide-react";
import { Badge, Card, PageHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/subscription")({
  head: () => ({
    meta: [
      { title: "Plans and pricing · Mind Reliever" },
      { name: "description", content: "Free and premium Mind Reliever pricing preview, with clear renewal and annual trial disclosures." },
      { property: "og:title", content: "Plans and pricing · Mind Reliever" },
      { property: "og:description", content: "Clear Mind Reliever pricing with no pretend checkout or connected payments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SubscriptionPage,
});

const plans = [
  { name: "Free", price: "£0", renewal: "No payment or renewal", features: ["Daily check-ins and reflections", "Guided wellbeing assessment", "Core breathing and exercise tools", "Local progress history"] },
  { name: "Premium Monthly", price: "£6.99", renewal: "Per month · renews monthly", features: ["Full 15-day programme", "Full exercise and breathing library", "Relaxation content", "Enhanced progress and personalisation"] },
  { name: "Premium Quarterly", price: "£17.99", renewal: "Every three months · renews quarterly", features: ["Everything in Premium", "Three-month billing", "Full programme and library", "Enhanced progress and personalisation"] },
  { name: "Premium Annual", price: "£49.99", renewal: "Per year · renews annually", features: ["Everything in Premium", "Best-value annual billing", "Three-day free trial, subject to provider eligibility", "Full programme and library"], best: true },
];

function SubscriptionPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <Link to="/profile" className="mb-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground"><ArrowLeft className="size-4" />Profile and settings</Link>
      <PageHeader eyebrow="Plans and pricing" title="Choose support that fits." description="This is a pricing preview only. Payments and subscriptions are not connected, so no plan can be purchased yet." />
      <div className="mb-6 flex items-start gap-3 rounded-xl bg-sand/55 p-4 text-xs leading-5 text-sand-foreground"><Info className="mt-0.5 size-4 shrink-0" /><p><span className="font-bold">Your current plan is Free.</span> Premium buttons are intentionally unavailable. This app will not simulate checkout, a subscription, or a successful payment.</p></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{plans.map((plan) => <Card key={plan.name} className={cn("relative flex flex-col p-6", plan.best && "border-primary/35 bg-secondary/45")}><div className="min-h-7">{plan.best && <Badge><Sparkles className="size-3.5" />Best value</Badge>}</div><h2 className="mt-4 font-display text-2xl">{plan.name}</h2><p className="mt-5 font-display text-4xl text-primary">{plan.price}</p><p className="mt-2 min-h-10 text-[11px] leading-5 text-muted-foreground">{plan.renewal}</p><ul className="mt-5 flex-1 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-xs leading-5"><Check className="mt-0.5 size-3.5 shrink-0 text-primary" />{feature}</li>)}</ul><button disabled className="mt-6 min-h-11 cursor-not-allowed rounded-full bg-secondary px-4 text-xs font-bold text-muted-foreground opacity-70">{plan.name === "Free" ? "Current plan" : "Not available yet"}</button></Card>)}</div>
      <Card className="mt-6 p-6"><h2 className="font-display text-2xl">Annual trial and renewal disclosure</h2><div className="mt-4 grid gap-4 text-xs leading-6 text-muted-foreground sm:grid-cols-3"><p><span className="block font-bold text-foreground">Three-day trial</span>The annual plan is intended to include a three-day free trial, subject to the eventual payment provider's eligibility and configuration.</p><p><span className="block font-bold text-foreground">Then £49.99 annually</span>Unless cancelled before the trial ends, the intended renewal is £49.99 every year. Other premium plans renew at the frequency shown.</p><p><span className="block font-bold text-foreground">Cancellation</span>Once billing exists, cancellation will stop the next renewal and retain access until the paid period ends. Exact controls depend on the payment provider.</p></div></Card>
    </div>
  );
}
