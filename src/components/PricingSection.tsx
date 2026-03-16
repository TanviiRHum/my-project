import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface PricingSectionProps {
  onEnrollClick: () => void;
}

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const plans = [
  {
    name: "Basic",
    price: "₹749",
    period: "/month",
    description: "Perfect for getting started with online learning",
    features: [
      "Access to 50+ courses",
      "Basic certificates",
      "Community forum access",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "₹2,499",
    period: "/month",
    description: "Most popular plan for serious learners",
    features: [
      "Access to 300+ courses",
      "Pro certificates",
      "1-on-1 mentorship sessions",
      "Priority support",
      "Downloadable resources",
      "Offline viewing",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "₹4,999",
    period: "/month",
    description: "For teams and professionals who want it all",
    features: [
      "Unlimited course access",
      "Premium certificates",
      "Unlimited mentorship",
      "24/7 dedicated support",
      "All downloadable resources",
      "Offline viewing",
      "Team management dashboard",
      "Custom learning paths",
    ],
    highlighted: false,
  },
];

const PricingSection = ({ onEnrollClick }: PricingSectionProps) => {
  return (
    <section id="pricing" className="section-padding-lg bg-card">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Choose the plan that fits your learning goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springConfig, delay: i * 0.1 }}
              className={`rounded-2xl p-6 md:p-8 relative ${
                plan.highlighted
                  ? "bg-foreground text-white"
                  : "bg-background"
              }`}
              style={{
                boxShadow: plan.highlighted
                  ? "0 20px 40px -10px rgba(0,0,0,0.25)"
                  : "var(--shadow-card)",
              }}
              whileHover={{ y: -6 }}
            >
              {plan.highlighted && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-heading font-medium px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="font-heading font-bold text-lg">{plan.name}</h3>

              <p
                className={`text-sm mt-1 ${
                  plan.highlighted ? "text-white/60" : "text-muted-foreground"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-heading font-bold text-4xl">
                  {plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.highlighted ? "text-white/50" : "text-muted-foreground"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                    <span
                      className={
                        plan.highlighted
                          ? "text-white/80"
                          : "text-muted-foreground"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={onEnrollClick}
                className={`mt-8 w-full h-12 rounded-xl font-heading font-medium text-sm inline-flex items-center justify-center ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground"
                    : "bg-foreground text-background"
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={springConfig}
              >
                Enroll Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;