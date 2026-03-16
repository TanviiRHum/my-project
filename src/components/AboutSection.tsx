import { motion } from "framer-motion";
import aboutImage from "@/assets/about-image.jpg";

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const AboutSection = () => {
  return (
    <section id="about" className="section-padding-md bg-card">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <img
              src={aboutImage}
              alt="Team collaborating in a modern office"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
              style={{ boxShadow: "var(--shadow-card)" }}
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <h2
              className="font-heading font-bold text-foreground"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
            >
              About TanveSkilora
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
              We believe quality education should be accessible to everyone. Our platform connects passionate learners with world-class instructors, offering courses that are practical, up-to-date, and designed for real-world impact.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg">
              Since our founding, over 50,000 students have transformed their careers through our expert-led programs. We're committed to creating a learning experience that's engaging, supportive, and results-driven.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                { value: "50K+", label: "Active Students" },
                { value: "200+", label: "Expert Instructors" },
                { value: "500+", label: "Courses Available" },
                { value: "95%", label: "Satisfaction Rate" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-heading font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
