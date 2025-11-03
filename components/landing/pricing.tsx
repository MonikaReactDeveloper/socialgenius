import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Try Everything",
    price: "$0",
    period: "/month",
    features: ["10 AI posts/month", "All platforms", "Basic analytics", "Email support"],
    cta: "Start Free",
    variant: "outline" as const,
  },
  {
    name: "For Growing Teams",
    price: "$79",
    period: "/month",
    badge: "Most Popular",
    features: [
      "Unlimited posts",
      "Priority AI generation",
      "White-label access",
      "API access",
      "Dedicated support",
      "Advanced analytics",
    ],
    cta: "Start 14-Day Trial",
    variant: "default" as const,
    highlighted: true,
  },
]

export function LandingPricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Start Free. <span className="gradient-text">Scale As You Grow.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-background rounded-3xl p-8 shadow-xl ${
                plan.highlighted ? "ring-2 ring-primary shadow-2xl scale-105" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="gradient-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span
                    className={`text-5xl font-heading font-bold ${
                      plan.highlighted ? "gradient-text" : "text-foreground"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className="text-foreground-muted">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-success" />
                    </div>
                    <span className="text-foreground-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/sign-up">
                <Button
                  className={`w-full h-14 rounded-xl text-lg ${plan.highlighted ? "btn-gradient" : ""}`}
                  variant={plan.variant}
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-foreground-muted">
            Enterprise?{" "}
            <Link href="#" className="text-primary hover:underline font-medium">
              Custom solutions for large teams → Contact Sales
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
