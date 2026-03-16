import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface CTABannerProps {
  onEnrollClick: () => void;
}

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const CTABanner = ({ onEnrollClick }: CTABannerProps) => {
  return (
    <section className="section-padding-lg bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={springConfig}
          className="relative overflow-hidden rounded-3xl bg-foreground p-10 md:p-16 text-center"
          style={{ boxShadow: "0 20px 60px -15px rgba(0,0,0,0.3)" }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/8 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-primary/15 text-primary px-4 py-1.5 rounded-full text-xs font-heading font-medium mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Limited Time Offer
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: 0.15 }}
              className="font-heading font-bold text-white max-w-2xl mx-auto"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
            >
              Start Learning Today & Get{" "}
              <span className="text-primary">50% Off</span> Your First Course
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: 0.2 }}
              className="mt-4 text-white/60 max-w-lg mx-auto"
            >
              Join thousands of learners who are already advancing their careers with our expert-led courses. No risk — 30-day money-back guarantee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: 0.25 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                onClick={onEnrollClick}
                className="inline-flex items-center justify-center gap-2 h-13 px-8 rounded-xl bg-primary text-primary-foreground font-heading font-medium"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={springConfig}
              >
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <p className="text-xs text-white/40">
                No credit card required • Cancel anytime
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
