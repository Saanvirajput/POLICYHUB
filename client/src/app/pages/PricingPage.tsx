import { motion } from "motion/react";
import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { Link } from "react-router";

export function PricingPage() {
  const plans = [
    {
      name: "Starter",
      icon: Sparkles,
      price: "0",
      period: "forever",
      description: "Perfect for individuals getting started",
      features: [
        "Up to 3 policies",
        "Basic policy management",
        "Document storage (100MB)",
        "Email support",
        "Mobile app access",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Professional",
      icon: Zap,
      price: "499",
      period: "per year",
      description: "For active policy holders",
      features: [
        "Unlimited policies",
        "Advanced policy management",
        "Document storage (5GB)",
        "Priority support",
        "Mobile app access",
        "Claims assistance",
        "Coverage analytics",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Family",
      icon: Crown,
      price: "999",
      period: "per year",
      description: "Complete protection for your family",
      features: [
        "Up to 5 family members",
        "Shared policy wallet",
        "Unlimited document storage",
        "Dedicated relationship manager",
        "Claims concierge",
        "Family coverage map",
        "Priority support",
      ],
      cta: "Go Family",
      highlighted: false,
    },
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-secondary/30 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              Simple,{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h1>
            <p className="text-xl text-foreground/70">
              Choose the plan that's right for you. All paid plans include a 14-day free trial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: plan.highlighted ? 0 : -8 }}
                className={`relative bg-white border rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all ${plan.highlighted
                    ? "border-primary scale-105 shadow-lg ring-2 ring-primary/20"
                    : "border-border"
                  }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}

                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${plan.highlighted
                      ? "bg-gradient-to-br from-primary to-accent"
                      : "bg-primary/10"
                    }`}
                >
                  <plan.icon
                    className={`w-6 h-6 ${plan.highlighted ? "text-white" : "text-primary"
                      }`}
                  />
                </motion.div>

                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-foreground/60 mb-6">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-foreground">
                      ₹{plan.price}
                    </span>
                    <span className="text-foreground/60">/{plan.period.split(" ")[1]}</span>
                  </div>
                  <p className="text-sm text-foreground/60 mt-1">{plan.period}</p>
                </div>

                <Link to="/signup" className="block mb-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 rounded-full font-medium transition-colors ${plan.highlighted
                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg hover:shadow-xl"
                        : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                  >
                    {plan.cta}
                  </motion.button>
                </Link>

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/50 to-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                q: "Can I change plans later?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
              },
              {
                q: "Is there a long-term contract?",
                a: "No contracts. Pay yearly and cancel anytime. We believe in earning your business every year.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major Indian credit cards, debit cards, UPI, and Net Banking.",
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-foreground/70">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
