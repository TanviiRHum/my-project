import { motion } from "framer-motion";
import instructor1 from "@/assets/instructor-1.jpg";
import instructor2 from "@/assets/instructor-2.jpg";
import instructor4 from "../assets/instructor-4.jpg";
import instructor5 from "../assets/instructor-5.jpg";


const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const instructors = [
  {
    name: "Sarah Johnson",
    specialization: "Web Development",
    description:
      "Full-stack developer with 10+ years of experience. Passionate about making code accessible to everyone.",
    image: instructor2,
  },
  {
    name: "Mike Chen",
    specialization: "Digital Marketing",
    description:
      "Marketing strategist who has helped 200+ businesses grow their online presence and revenue.",
    image: instructor1,
  },
  {
    name: "Emma Davis",
    specialization: "UI/UX Design",
    description:
      "Award-winning designer who has worked with Fortune 500 companies on user experience projects.",
    image: instructor5,
  },
  {
    name: "Alex Turner",
    specialization: "Data Science",
    description:
      "PhD in Machine Learning with research published in top journals. Loves simplifying complex concepts.",
    image: instructor4,
  },
];

const InstructorsSection = () => {
  return (
    <section id="instructors" className="section-padding-lg bg-background">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Meet Our Instructors
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Learn from passionate experts who are leaders in their fields
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {instructors.map((instructor, i) => (
            <motion.div
              key={instructor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springConfig, delay: i * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden group"
              style={{ boxShadow: "var(--shadow-card)" }}
              whileHover={{ y: -6, boxShadow: "var(--shadow-card-hover)" }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-foreground text-base">
                  {instructor.name}
                </h3>
                <p className="text-xs font-heading font-medium text-primary mt-1">
                  {instructor.specialization}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {instructor.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstructorsSection;
