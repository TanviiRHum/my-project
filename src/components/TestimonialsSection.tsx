import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import instructor1 from "@/assets/instructor-1.jpg";
import instructor2 from "@/assets/instructor-2.jpg";
import instructor6 from "@/assets/instructor-6.jpg";
import instructor7 from "@/assets/instructor-7.jpg";
import instructor5 from "@/assets/instructor-5.jpg";



const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const testimonials = [
  {
    quote: "TanveSkilora completely transformed my career. The courses are practical, well-structured, and the instructors are amazing!",
    name: "Priya Sharma",
    role: "Frontend Developer at Google",
    avatar: instructor7,
    rating: 5,
  },
  {
    quote: "I went from zero coding knowledge to landing my first developer job in 6 months. Best investment I ever made.",
    name: "James Wilson",
    role: "Software Engineer at Microsoft",
    avatar: instructor5,
    rating: 5,
  },
  {
    quote: "The data science course gave me the confidence to switch careers. The hands-on projects were incredibly valuable.",
    name: "Ava Chen",
    role: "Data Analyst at Amazon",
    avatar: instructor6,
    rating: 5,
  },
  {
    quote: "Flexible learning at its best. I completed my certification while working full-time. Highly recommended platform!",
    name: "Marcus Johnson",
    role: "DevOps Engineer at Netflix",
    avatar: instructor2,
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding-lg bg-muted/30">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-heading font-medium tracking-widest uppercase text-primary mb-3"
          >
            Student Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            What Our Students Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            Real stories from real learners around the world
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 md:p-8"
              style={{ boxShadow: "var(--shadow-card)" }}
              whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
            >
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 text-primary fill-primary" />
                ))}
              </div>
              <Quote className="h-6 w-6 text-primary/30 mb-3" />
              <p className="text-foreground leading-relaxed text-sm">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-heading font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
