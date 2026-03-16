import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Code2,
  BarChart3,
  Palette,
  Megaphone,
  Shield,
  Cloud,
  Camera,
  Smartphone,
} from "lucide-react";

const categories = [
  { icon: Code2, label: "Development", count: 120, color: "bg-blue-500/10 text-blue-600" },
  { icon: BarChart3, label: "Data Science", count: 45, color: "bg-emerald-500/10 text-emerald-600" },
  { icon: Palette, label: "Design", count: 38, color: "bg-pink-500/10 text-pink-600" },
  { icon: Megaphone, label: "Marketing", count: 32, color: "bg-orange-500/10 text-orange-600" },
  { icon: Shield, label: "Security", count: 28, color: "bg-red-500/10 text-red-600" },
  { icon: Cloud, label: "Cloud & DevOps", count: 35, color: "bg-indigo-500/10 text-indigo-600" },
  { icon: Camera, label: "Photography", count: 22, color: "bg-amber-500/10 text-amber-600" },
  { icon: Smartphone, label: "Mobile Dev", count: 30, color: "bg-teal-500/10 text-teal-600" },
];

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const CategoriesSection = () => {
  const navigate = useNavigate();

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
            Browse Categories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Explore Top Categories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            Find the perfect course in your area of interest
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ ...springConfig, delay: i * 0.06 }}
              onClick={() => navigate("/courses")}
              className="bg-card rounded-2xl p-5 md:p-6 cursor-pointer group text-center"
              style={{ boxShadow: "var(--shadow-card)" }}
              whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
            >
              <div className={`h-14 w-14 rounded-2xl ${cat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <cat.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-sm">
                {cat.label}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {cat.count}+ courses
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
