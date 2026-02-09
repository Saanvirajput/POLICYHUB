import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import {
  Shield,
  FileText,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Lock,
  Bell,
  BarChart3,
  Zap,
  Star,
  Circle,
} from "lucide-react";
import { ServiceCard } from "../components/ServiceCard";
import { ProcessStep } from "../components/ProcessStep";


export function HomePage() {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const processRef = useRef(null);


  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const processInView = useInView(processRef, { once: true, margin: "-100px" });


  const services = [
    {
      number: "01",
      icon: Shield,
      title: "Policy Management",
      description: "Centralize all your insurance policies in one secure dashboard. Track, manage, and optimize your coverage with ease.",
      features: ["Digital policy vault", "Automatic renewal reminders", "Document scanning", "Multi-device sync"],
    },
    {
      number: "02",
      icon: FileText,
      title: "Smart Claims",
      description: "File and track claims effortlessly. Our AI-powered system guides you through every step of the process.",
      features: ["Guided claim submission", "Real-time status updates", "Document upload", "Expert claim review"],
    },
    {
      number: "03",
      icon: Users,
      title: "Expert Support",
      description: "Connect with licensed insurance advisors who understand your unique needs and provide personalized guidance.",
      features: ["1-on-1 consultations", "Coverage analysis", "Policy recommendations", "Cost optimization"],
    },
    {
      number: "04",
      icon: Bell,
      title: "Proactive Notifications",
      description: "Never miss important deadlines with smart alerts for renewals, payments, and policy changes.",
      features: ["Custom alerts", "Email & SMS notifications", "Payment reminders", "Coverage gap alerts"],
    },
    {
      number: "05",
      icon: BarChart3,
      title: "Insurance Analytics",
      description: "Visualize your coverage, track spending, and identify opportunities to optimize your insurance portfolio.",
      features: ["Coverage dashboards", "Spending analysis", "Trend reports", "Savings recommendations"],
    },
    {
      number: "06",
      icon: Zap,
      title: "Instant Quote Comparison",
      description: "Compare quotes from multiple providers instantly. Find the best coverage at the best price, all in one place.",
      features: ["Multi-provider quotes", "Side-by-side comparison", "Coverage matching", "Instant recommendations"],
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "Create Account",
      description: "Sign up in seconds and set up your secure profile",
    },
    {
      step: "2",
      title: "Add Policies",
      description: "Import existing policies or explore new coverage options",
    },
    {
      step: "3",
      title: "Stay Protected",
      description: "Monitor, manage, and maximize your insurance coverage",
    },
  ];

  const floatingShapes = [
    { delay: 0, duration: 20, x: [0, 100, 0], y: [0, -100, 0], rotate: [0, 360, 0] },
    { delay: 1, duration: 25, x: [0, -80, 0], y: [0, 120, 0], rotate: [0, -360, 0] },
    { delay: 2, duration: 22, x: [0, 120, 0], y: [0, -80, 0], rotate: [0, 360, 0] },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FDFCF7] via-[#F5F3ED] to-white">
        {/* Animated Background Shapes */}
        <motion.div style={{ y, opacity }} className="absolute inset-0">
          {floatingShapes.map((shape, i) => (
            <motion.div
              key={i}
              animate={{
                x: shape.x,
                y: shape.y,
                rotate: shape.rotate,
                scale: [1, 1.2, 1],
              }}
              transition={{
                delay: shape.delay,
                duration: shape.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute ${i === 0 ? "top-20 right-[15%] w-96 h-96" :
                i === 1 ? "bottom-32 left-[10%] w-80 h-80" :
                  "top-[40%] right-[20%] w-64 h-64"
                }`}
            >
              <div className={`w-full h-full rounded-full blur-3xl ${i === 0 ? "bg-gradient-to-br from-primary/10 to-accent/10" :
                i === 1 ? "bg-gradient-to-br from-accent/10 to-primary/5" :
                  "bg-gradient-to-br from-primary/5 to-accent/15"
                }`} />
            </motion.div>
          ))}

          {/* Decorative geometric shapes */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-[25%] left-[12%] w-20 h-20 border-4 border-primary/20 rounded-2xl"
          />
          <motion.div
            animate={{
              rotate: [0, -360],
              y: [0, 20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[30%] right-[15%] w-16 h-16"
          >
            <Star className="w-full h-full text-accent/30" />
          </motion.div>
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[60%] right-[8%] w-12 h-12"
          >
            <Circle className="w-full h-full text-primary/20 fill-primary/10" />
          </motion.div>
        </motion.div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 flex flex-col items-center justify-center">
          <div className="w-full">
            {/* Center Column - Text Content */}
            <div className="text-center w-full">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "backOut" }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-full mb-8 border border-primary/20"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4 text-primary" />
                </motion.div>
                <span className="text-sm font-semibold text-primary">
                  Modern Insurance Made Simple
                </span>
                <Zap className="w-4 h-4 text-accent" />
              </motion.div>

              {/* Headline with creative layout */}
              <div className="mb-8">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-[1.1] mb-4"
                >
                  Your Insurance,
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-block"
                >
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent leading-[1.1]">
                    Beautifully
                  </h1>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-primary/20 via-accent/30 to-transparent rounded-full origin-left"
                  />
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-[1.1]"
                >
                  Organized
                </motion.h1>
              </div>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="text-lg sm:text-xl lg:text-2xl text-foreground/70 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Manage all your policies in one place. Smart, secure, and
                surprisingly{" "}
                <span className="text-primary font-semibold italic">delightful</span>.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link to="/signup">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 20px 60px rgba(4, 120, 87, 0.4)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent text-white text-lg font-semibold rounded-2xl shadow-2xl overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <span className="relative flex items-center gap-3">
                      Get Started Free
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%", skewX: -20 }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8 }}
                    />
                  </motion.button>
                </Link>
                <Link to="/services">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative px-8 py-4 bg-white text-foreground text-lg font-semibold rounded-2xl border-2 border-border hover:border-primary transition-all shadow-lg group overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="relative">Explore Services</span>
                  </motion.button>
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="flex flex-wrap items-center justify-center gap-6 mt-12"
              >
                {[
                  { icon: CheckCircle2, text: "No credit card" },
                  { icon: Lock, text: "Bank-level security" },
                  { icon: Star, text: "4.9/5 rating" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 + i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-border shadow-sm"
                  >
                    <item.icon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="w-8 h-12 border-2 border-foreground/20 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 16, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </section >

      {/* Services Section */}
      < section ref={servicesRef} className="py-20 md:py-32 bg-white relative overflow-hidden" >
        {/* Decorative background */}
        < div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16 md:mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={servicesInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Features</span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Everything you{" "}
              <span className="relative inline-block">
                <span className="relative z-10">need</span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={servicesInView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="absolute bottom-1 left-0 right-0 h-3 bg-accent/30 origin-left"
                />
              </span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Powerful features designed to make insurance management effortless
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 40 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section >

      {/* Process Section */}
      < section ref={processRef} className="py-20 md:py-32 bg-gradient-to-br from-secondary/30 via-white to-secondary/50 relative overflow-hidden" >
        {/* Decorative shapes */}
        < motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }
          }
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-64 h-64 border-2 border-primary/10 rounded-full"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16 md:mb-20"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Get started in{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                minutes
              </span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Three simple steps to better insurance management
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={processInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  delay: index * 0.2,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <ProcessStep {...step} />
              </motion.div>
            ))}
          </div>

          {/* Connecting lines (desktop only) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl">
            <motion.svg
              initial={{ pathLength: 0 }}
              animate={processInView ? { pathLength: 1 } : {}}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="w-full h-24"
            >
              <motion.path
                d="M 100 12 Q 250 12, 400 12"
                stroke="url(#gradient)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                animate={processInView ? { pathLength: 1 } : {}}
              />
              <motion.path
                d="M 500 12 Q 650 12, 800 12"
                stroke="url(#gradient)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                animate={processInView ? { pathLength: 1 } : {}}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#047857" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.3" />
                </linearGradient>
              </defs>
            </motion.svg>
          </div>
        </div>
      </section >



      {/* CTA Section */}
      < section className="py-20 md:py-32 bg-gradient-to-br from-primary via-accent to-primary text-white relative overflow-hidden" >
        {/* Animated background elements */}
        < motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, ease: "backOut" }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-8"
            >
              <Star className="w-4 h-4" />
              <span className="text-sm font-semibold">Ready to get started?</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Simplify your insurance{" "}
              <span className="italic">today</span>
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto">
              Join thousands of users who have already transformed their insurance management experience
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/signup">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-8 py-4 bg-white text-primary text-lg font-semibold rounded-2xl shadow-2xl relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="relative flex items-center gap-2">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-semibold rounded-2xl border-2 border-white/30 hover:bg-white/20 transition-all"
                >
                  Contact Sales
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section >
    </div >
  );
}
