import { Link } from "react-router-dom";
import { Check, Rocket, Zap, Loader2, Infinity as InfinityIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useStripe, type PlanId } from "@/hooks/useStripe";
import { useAuth } from "@/hooks/useAuth";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { trackEvent } from "@/lib/analytics";
import { guarantee } from "@/lib/guarantee";
import { pricingCopy } from "@/lib/pageCopy";
import { PageBand } from "@/components/PageBand";
import { bandTitle } from "@/components/ui/styles";

// How each plan in pricingCopy looks and what its button does, in the same order.
const planLooks = [
  { planId: null as PlanId | null, icon: Zap, color: "text-surface-500", cta: "Check my app", ctaVariant: "secondary" as const, ctaTo: "/scan" },
  { planId: "ship" as PlanId, icon: Rocket, color: "text-primary-600", popular: true, cta: "Get Ship — $99", ctaVariant: "primary" as const },
  { planId: "unlimited" as PlanId, icon: InfinityIcon, color: "text-surface-500", cta: "Get Unlimited — $179", ctaVariant: "secondary" as const },
];
const plans = pricingCopy.plans.map((plan, i) => ({ ...plan, ...planLooks[i]! }));

export const Pricing = () => {
  const { checkout, loading, error } = useStripe();
  const { user } = useAuth();
  useDocumentHead({
    title: "Pricing",
    description: "Free scan. $99 to publish one app. $179 for unlimited apps. No subscription, no hidden fees.",
  });

  const handleCheckout = async (planId: PlanId | null) => {
    if (!planId) return;
    trackEvent("CTA Clicked", { location: "pricing", action: "checkout", plan: planId });
    if (!user) {
      // Preserve intent: come back to pricing after login
      window.location.href = "/login?next=%2Fpricing";
      return;
    }
    await checkout(planId);
  };

  return (
    <>
    <PageBand width="max-w-5xl" className="pb-24 text-center">
      <h1 className={bandTitle}>
        {pricingCopy.headline}
      </h1>
      <p className="mt-4 text-lg">
        {pricingCopy.intro}
      </p>
    </PageBand>

    <div className="mx-auto -mt-12 max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
      {error && (
        <div className="max-w-md mx-auto mb-8 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-center">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`relative flex flex-col shadow-xl shadow-surface-900/10 ${plan.popular ? "border-2 border-surface-900" : ""}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-marigold px-3 py-0.5 text-xs font-bold text-surface-900">
                Best for one app
              </div>
            )}

            <div className="mb-6">
              <plan.icon className={`h-6 w-6 ${plan.color} mb-3`} />
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className="text-sm text-surface-500 mt-1">{plan.description}</p>
            </div>

            <div className="mb-6">
              <span className="font-display text-4xl font-black">{plan.price}</span>
              <span className="text-surface-500 text-sm ml-1">{plan.period}</span>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-surface-600">
                  <Check className="h-4 w-4 text-primary-600 mt-0.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {plan.planId ? (
              <Button
                variant={plan.ctaVariant}
                className="w-full gap-2"
                onClick={() => handleCheckout(plan.planId)}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {plan.cta}
              </Button>
            ) : (
              <Link
                to={plan.ctaTo!}
                onClick={() => trackEvent("CTA Clicked", { location: "pricing", action: "free_scan" })}
              >
                <Button variant={plan.ctaVariant} className="w-full">
                  {plan.cta}
                </Button>
              </Link>
            )}
          </Card>
        ))}
      </div>

      {/* What you need */}
      <div className="mt-14 max-w-3xl mx-auto rounded-2xl border border-surface-200 bg-white px-6 py-6">
        <h2 className="text-base font-semibold text-surface-900">{pricingCopy.needsTitle}</h2>
        <ul className="mt-4 space-y-3 text-sm text-surface-600">
          {pricingCopy.needs.map((need) => (
            <li key={need} className="flex items-start gap-2">
              <Check className="h-4 w-4 text-primary-600 mt-0.5 shrink-0" />
              {need}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-surface-500">
          {pricingCopy.uploadNote}
          {" "}(<a href={pricingCopy.rulesUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-surface-700">Google's rules</a>).
        </p>
      </div>

      {/* Guarantee */}
      <div className="mt-14 max-w-xl mx-auto rounded-xl bg-kraft px-6 py-5 text-center">
        <p className="text-base font-bold text-surface-900">{guarantee.headline}</p>
        <p className="text-sm text-surface-900 mt-1">{guarantee.detail}</p>
      </div>

      <div className="mt-8 text-center">
        <p className="text-surface-500 text-sm">
          {pricingCopy.footer}
        </p>
      </div>
    </div>
    </>
  );
};
