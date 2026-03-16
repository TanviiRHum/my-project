import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, Users, PlayCircle, Lock, Play, BarChart, Calendar, Globe, Award, CheckCircle2 } from "lucide-react";
import { courses } from "@/data/courses";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import EnrollModal from "@/components/EnrollModal";

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading font-bold text-foreground text-2xl mb-4">Course Not Found</h1>
          <button onClick={() => navigate("/")} className="text-primary font-heading font-medium hover:underline">
            Go back home
          </button>
        </div>
      </div>
    );
  }

  const handleLectureClick = (isFree: boolean) => {
    if (!isFree) setModalOpen(true);
  };

  const whatYouLearn = [
    "Build real-world projects from scratch",
    "Master industry-standard tools and frameworks",
    "Understand core concepts and best practices",
    "Prepare for technical interviews",
    "Get lifetime access to course updates",
    "Earn a certificate of completion",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar onEnrollClick={() => setModalOpen(true)} />

      {/* Hero */}
      <div className="relative pt-20 md:pt-24">
        <div className="bg-foreground">
          <div className="section-container py-12 md:py-16">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6 font-heading"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={springConfig}>
                {(course.bestseller || course.isNew) && (
                  <span className={`inline-block text-[10px] font-heading font-bold uppercase tracking-wider px-3 py-1 rounded-md mb-4 ${
                    course.bestseller ? "bg-primary text-primary-foreground" : "bg-emerald-500 text-white"
                  }`}>
                    {course.bestseller ? "Bestseller" : "New"}
                  </span>
                )}

                <h1
                  className="font-heading font-bold text-white leading-tight"
                  style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
                >
                  {course.title}
                </h1>
                <p className="mt-4 text-white/70 leading-relaxed">{course.description}</p>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/60">
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="text-white font-medium">{course.rating}</span>
                    <span>({(course.students / 1000).toFixed(1)}K ratings)</span>
                  </span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" />{(course.students / 1000).toFixed(1)}K students</span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{course.hours} hours</span>
                  <span className="flex items-center gap-1"><BarChart className="h-4 w-4" />{course.level}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Updated {course.lastUpdated}</span>
                  <span className="flex items-center gap-1"><Globe className="h-4 w-4" />English</span>
                </div>

                <p className="mt-3 text-sm text-white/50">
                  Created by <span className="text-white/80 underline cursor-pointer">{course.instructor}</span>
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div>
                    <span className="text-3xl font-heading font-bold text-white">{course.price}</span>
                    {course.originalPrice && (
                      <span className="ml-2 text-lg text-white/40 line-through">{course.originalPrice}</span>
                    )}
                  </div>
                  <motion.button
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-primary text-primary-foreground font-heading font-medium"
                    style={{ boxShadow: "var(--shadow-button)" }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    transition={springConfig}
                  >
                    Enroll Now
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...springConfig, delay: 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => setModalOpen(true)}
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full rounded-2xl object-cover aspect-video"
                  style={{ boxShadow: "0 20px 40px -10px rgba(0,0,0,0.4)" }}
                />
                {course.hasVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-2xl group-hover:bg-black/30 transition-colors">
                    <div className="h-16 w-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="h-7 w-7 text-primary-foreground ml-1" />
                    </div>
                    <span className="absolute bottom-4 left-4 text-xs text-white/80 font-heading">Preview this course</span>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>

        {/* What you'll learn */}
        <div className="section-container py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springConfig, delay: 0.15 }}
                className="bg-card rounded-2xl p-6 md:p-8 mb-8"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <h2 className="font-heading font-bold text-foreground text-lg mb-6 flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  What you'll learn
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {whatYouLearn.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <h2 className="font-heading font-bold text-foreground text-lg mb-6">
                Course Content
                <span className="text-sm font-normal text-muted-foreground ml-3">
                  {course.lectures.length} lectures • {course.hours} hours
                </span>
              </h2>
              <div className="space-y-3">
                {course.lectures.map((lecture, i) => (
                  <motion.div
                    key={lecture.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...springConfig, delay: i * 0.04 }}
                    onClick={() => handleLectureClick(lecture.isFree)}
                    className="flex items-center justify-between p-4 rounded-xl border border-border bg-card cursor-pointer transition-all duration-200 hover:border-primary/30 hover:bg-muted/50"
                    style={{ boxShadow: "var(--shadow-card)" }}
                  >
                    <div className="flex items-center gap-3">
                      {lecture.isFree ? (
                        <PlayCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      ) : (
                        <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      )}
                      <div>
                        <p className="font-heading font-medium text-foreground text-sm">{lecture.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{lecture.duration}</p>
                      </div>
                    </div>
                    {lecture.isFree ? (
                      <span className="text-xs font-heading font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        Free Preview
                      </span>
                    ) : (
                      <span className="text-xs font-heading text-muted-foreground">Locked</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sticky sidebar */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-28">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springConfig, delay: 0.2 }}
                  className="bg-card rounded-2xl p-6"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <h3 className="font-heading font-bold text-foreground text-base mb-4">This course includes:</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {[
                      `${course.hours} hours on-demand video`,
                      `${course.lectures.length} downloadable resources`,
                      "Full lifetime access",
                      "Access on mobile and TV",
                      "Certificate of completion",
                      "30-day money-back guarantee",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    onClick={() => setModalOpen(true)}
                    className="mt-6 w-full h-12 rounded-xl bg-primary text-primary-foreground font-heading font-medium text-sm inline-flex items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={springConfig}
                  >
                    Enroll Now — {course.price}
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterSection />
      <EnrollModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default CourseDetail;
