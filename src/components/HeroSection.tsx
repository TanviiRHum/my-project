import { motion } from "framer-motion";

interface HeroSectionProps {
  onEnrollClick: () => void;
}

const springConfig = { type: "spring" as const, duration: 0.6, bounce: 0 };

const HeroSection = ({ onEnrollClick }: HeroSectionProps) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay (improves text visibility) */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center px-6">

        {/* Small Heading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.1 }}
          className="text-sm uppercase tracking-[3px] text-yellow-300 font-semibold mb-4"
        >
          Online Learning Platform
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.2 }}
          className="font-extrabold leading-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)]"
          style={{ fontSize: "clamp(2.8rem,5vw,4.8rem)" }}
        >
          Find Your Focus.
          <br />

          <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
            Master Your Craft.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.3 }}
          className="mt-6 text-gray-200 text-lg leading-relaxed max-w-2xl mx-auto"
        >
        
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.4 }}
          className="mt-8 flex justify-center gap-4 flex-wrap"
        >
          <motion.button
            onClick={onEnrollClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 h-12 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-semibold rounded-xl shadow-xl hover:shadow-2xl transition"
          >
            Enroll Now
          </motion.button>

          <motion.a
            href="#courses"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 h-12 flex items-center justify-center rounded-xl border border-yellow-300 text-yellow-200 bg-white/10 backdrop-blur-md hover:bg-white/20 transition"
          >
            Explore Courses
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.55 }}
          className="mt-14 flex justify-center gap-12 flex-wrap"
        >
          <div>
            <p className="text-3xl font-bold text-yellow-300">500+</p>
            <p className="text-gray-200">Courses</p>
          </div>

          <div>
            <p className="text-3xl font-bold text-yellow-300">50K+</p>
            <p className="text-gray-200">Students</p>
          </div>

          <div>
            <p className="text-3xl font-bold text-yellow-300">200+</p>
            <p className="text-gray-200">Instructors</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;