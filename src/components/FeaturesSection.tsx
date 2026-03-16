import { motion } from "framer-motion";
import { BookOpen, Award, Clock, Users, Video, Shield, Download, Laptop } from "lucide-react";

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const features = [
  {
    icon: BookOpen,
    title: "Expert-Led Courses",
    description: "Learn from industry leaders and certified professionals with real-world experience.",
  },
  {
    icon: Video,
    title: "10,000+ Video Hours",
    description: "Comprehensive video lessons with hands-on projects and downloadable resources.",
  },
  {
    icon: Clock,
    title: "Learn at Your Pace",
    description: "Lifetime access to all enrolled courses. Study anytime, anywhere, on any device.",
  },
  {
    icon: Award,
    title: "Certificates",
    description: "Earn industry-recognized certificates upon successful course completion.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Join a thriving community of learners. Get help, share ideas, and grow together.",
  },
  {
    icon: Shield,
    title: "Money-Back Guarantee",
    description: "Not satisfied? Get a full refund within 30 days. No questions asked.",
  },
  {
    icon: Download,
    title: "Offline Access",
    description: "Download courses and learn on the go — no internet connection required.",
  },
  {
    icon: Laptop,
    title: "Multi-Device Support",
    description: "Seamlessly switch between desktop, tablet, and mobile while learning.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="section-padding-lg bg-card">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-heading font-medium tracking-widest uppercase text-primary mb-3"
          >
            Platform Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Why Choose Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            Everything you need to accelerate your learning journey
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springConfig, delay: i * 0.06 }}
              className="bg-background rounded-2xl p-6 group"
              style={{ boxShadow: "var(--shadow-card)" }}
              whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-sm">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
