import { motion } from "framer-motion";
import { GraduationCap, Users, Briefcase, Clock, Award, BookOpen, Zap, HeadphonesIcon } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Expert Instructors",
    description: "Learn from industry professionals with years of real-world experience at top companies.",
  },
  {
    icon: Briefcase,
    title: "Practical Projects",
    description: "Build portfolio-ready projects that demonstrate your skills to potential employers.",
  },
  {
    icon: BookOpen,
    title: "Industry-Relevant Curriculum",
    description: "Courses designed around the skills companies are actively hiring for right now.",
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Study at your own pace with lifetime access to all course materials and updates.",
  },
  {
    icon: Award,
    title: "Certification",
    description: "Earn recognized certificates upon completion to boost your resume and LinkedIn profile.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Join a thriving community of 50K+ learners and mentors to accelerate your growth.",
  },
  {
    icon: Zap,
    title: "Instant Access",
    description: "Start learning immediately after enrollment. No waiting, no prerequisites needed.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Get help whenever you need it with our dedicated student support team.",
  },
];

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const WhyLearnSection = () => {
  return (
    <section className="section-padding-lg bg-background">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-heading font-medium tracking-widest uppercase text-primary mb-3"
          >
            Our Advantages
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Why Learn With Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            We provide everything you need to launch a successful career in tech
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springConfig, delay: i * 0.06 }}
              className="bg-card rounded-2xl p-6 group"
              style={{ boxShadow: "var(--shadow-card)" }}
              whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-base mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyLearnSection;
