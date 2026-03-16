import { motion } from "framer-motion";
import { Star, Clock, Users, Play, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { courses } from "@/data/courses";

interface CoursesSectionProps {
  onEnrollClick: () => void;
}

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const CoursesSection = ({ onEnrollClick }: CoursesSectionProps) => {
  const navigate = useNavigate();
  const featured = courses.filter((c) => c.bestseller || c.isNew).slice(0, 8);

  return (
    <section id="courses" className="section-padding-lg bg-background">
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-heading font-medium tracking-widest uppercase text-primary mb-3"
          >
            Top Picks for You
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
          >
            Featured Courses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            Explore our most popular courses handpicked by our team
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featured.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springConfig, delay: i * 0.08 }}
              className="bg-card rounded-2xl overflow-hidden cursor-pointer group"
              style={{ boxShadow: "var(--shadow-card)" }}
              whileHover={{ y: -6, boxShadow: "var(--shadow-card-hover)" }}
              onClick={() => navigate(`/course/${course.id}`)}
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Play overlay */}
                {course.hasVideo && (
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                      <Play className="h-5 w-5 text-primary-foreground ml-0.5" />
                    </div>
                  </div>
                )}
                {/* Badge */}
                {(course.bestseller || course.isNew) && (
                  <div className="absolute top-3 left-3">
                    <span className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                      course.bestseller
                        ? "bg-primary text-primary-foreground"
                        : "bg-emerald-500 text-white"
                    }`}>
                      {course.bestseller ? "Bestseller" : "New"}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-foreground text-sm leading-snug line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {course.instructor}
                </p>

                <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-primary fill-primary" />
                    <span className="font-medium text-foreground">{course.rating}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {(course.students / 1000).toFixed(1)}K
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {course.hours}h
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-medium">
                    {course.level}
                  </span>
                  {course.hasVideo && (
                    <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                      <Play className="h-2.5 w-2.5" /> Video
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-foreground">
                      {course.price}
                    </span>
                    {course.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        {course.originalPrice}
                      </span>
                    )}
                  </div>
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnrollClick();
                    }}
                    className="inline-flex items-center justify-center h-9 px-5 rounded-lg bg-primary text-primary-foreground font-heading font-medium text-xs"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={springConfig}
                  >
                    Enroll
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            onClick={() => navigate("/courses")}
            className="inline-flex items-center gap-2 h-12 px-8 rounded-xl bg-foreground text-background font-heading font-medium text-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={springConfig}
          >
            <TrendingUp className="h-4 w-4" />
            Browse All Courses
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesSection;
