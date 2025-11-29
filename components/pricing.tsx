import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "Perfect for individuals getting started",
    features: [
      "Up to 50 tasks per month",
      "Basic task prioritization",
      "Calendar integration",
      "Mobile app access",
      "Email support",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Professional",
    price: "12",
    description: "For professionals who want more power",
    features: [
      "Unlimited tasks",
      "Advanced AI prioritization",
      "Automated workflows",
      "Productivity analytics",
      "Time tracking",
      "Priority support",
      "Team collaboration",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "49",
    description: "For teams and organizations",
    features: [
      "Everything in Professional",
      "Unlimited team members",
      "Advanced security & compliance",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee",
      "Custom training",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-muted/30 py-20 md:py-32 transition-all duration-500 hover:shadow-[0_0_60px_rgba(99,102,241,0.1)]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Simple, transparent <span className="text-accent">pricing</span>
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Choose the plan that's right for you. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-lg border bg-card p-8 transition-all duration-300 hover:scale-105 hover:-translate-y-2 ${
                plan.popular
                  ? "border-accent shadow-lg lg:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.4)]"
                  : "border-border hover:border-accent/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.25)]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-sm font-medium text-accent-foreground">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold text-card-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-card-foreground">${plan.price}</span>
                  <span className="ml-2 text-muted-foreground">/month</span>
                </div>
              </div>

              <Button
                className={`mb-8 w-full transition-all duration-300 hover:scale-105 ${plan.popular ? "bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]" : "hover:shadow-[0_0_25px_rgba(99,102,241,0.3)]"}`}
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.cta}
              </Button>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-sm leading-relaxed text-card-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
