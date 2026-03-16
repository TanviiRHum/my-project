import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Clock, Users, Play, Search, SlidersHorizontal } from "lucide-react";
import { courses, categories } from "@/data/courses";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import EnrollModal from "@/components/EnrollModal";

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const Courses = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filtered = courses.filter((c) => {
    const matchesCategory = activeCategory === "All" || c.category === activeCategory;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar onEnrollClick={() => setModalOpen(true)} />

      <div className="pt-20 md:pt-24">
        {/* Page Header */}
        <div className="bg-foreground">
          <div className="section-container py-12 md:py-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={springConfig}
              className="font-heading font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
            >
              All Courses
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springConfig, delay: 0.1 }}
              className="mt-4 text-white/60 max-w-xl"
            >
              Browse our full catalog of {courses.length} expert-led courses designed for the modern professional.
            </motion.p>
          </div>
        </div>

        {/* Filters */}
        <div className="section-container py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 rounded-xl bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none border border-border focus:border-primary/50 focus:ring-2 focus:ring-ring/20 transition-all"
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`h-9 px-4 rounded-lg text-xs font-heading font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Showing {filtered.length} course{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Course Grid */}
        <div className="section-container pb-16 md:pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            >
              {filtered.map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springConfig, delay: Math.min(i * 0.05, 0.4) }}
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
                    {course.hasVideo && (
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
                        <div className="h-12 w-12 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                          <Play className="h-5 w-5 text-primary-foreground ml-0.5" />
                        </div>
                      </div>
                    )}
                    {(course.bestseller || course.isNew) && (
                      <div className="absolute top-3 left-3">
                        <span className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                          course.bestseller ? "bg-primary text-primary-foreground" : "bg-emerald-500 text-white"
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
                      <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-medium">
                        {course.category}
                      </span>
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
                          setModalOpen(true);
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
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground font-heading">No courses found. Try a different search or category.</p>
            </div>
          )}
        </div>
      </div>

      <FooterSection />
      <EnrollModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default Courses;
