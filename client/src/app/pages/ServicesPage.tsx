import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Shield, FileText, Users, Bell, BarChart3, Zap, Lock, Clock } from "lucide-react";

export function ServicesPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Shield,
      title: "Comprehensive Policy Management",
      description: "Store and organize all your insurance policies in one secure location. Track renewals, coverage details, and important documents effortlessly.",
      features: ["Digital policy vault", "Automatic renewal reminders", "Document scanning", "Multi-device sync"],
    },
    {
      icon: FileText,
      title: "Smart Claims Processing",
      description: "File claims quickly with our AI-powered assistant. Track status in real-time and get expert support when you need it most.",
      features: ["Guided claim submission", "Real-time status updates", "Document upload", "Expert claim review"],
    },
    {
      icon: Users,
      title: "Expert Consultation",
      description: "Connect with licensed insurance advisors who provide personalized recommendations based on your unique situation.",
      features: ["1-on-1 consultations", "Coverage analysis", "Policy recommendations", "Cost optimization"],
    },
    {
      icon: Bell,
      title: "Proactive Notifications",
      description: "Never miss important deadlines with smart alerts for renewals, payments, and policy changes.",
      features: ["Custom alerts", "Email & SMS notifications", "Payment reminders", "Coverage gap alerts"],
    },
    {
      icon: BarChart3,
      title: "Insurance Analytics",
      description: "Visualize your coverage, track spending, and identify opportunities to optimize your insurance portfolio.",
      features: ["Coverage dashboards", "Spending analysis", "Trend reports", "Savings recommendations"],
    },
    {
      icon: Zap,
      title: "Instant Quote Comparison",
      description: "Compare quotes from multiple providers instantly. Find the best coverage at the best price, all in one place.",
      features: ["Multi-provider quotes", "Side-by-side comparison", "Coverage matching", "Instant recommendations"],
    },
  ];

  const benefits = [
    {
      icon: Lock,
      title: "Bank-Level Security",
      description: "Your data is encrypted and protected with industry-leading security standards.",
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Reduce policy management time by 80% with our automated workflows.",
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
              Services Built for{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Your Peace of Mind
              </span>
            </h1>
            <p className="text-xl text-foreground/70">
              Everything you need to manage, optimize, and protect your insurance coverage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={ref} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)" }}
                className="bg-white border border-border rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group"
              >
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6"
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>

                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose PolicyHub?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-sm text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
                >
                  <benefit.icon className="w-8 h-8 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-foreground/70">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
