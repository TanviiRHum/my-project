import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Globe, Heart, Target, Lightbulb, BookOpen } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import EnrollModal from "@/components/EnrollModal";

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const team = [
  {
    name: "Neha Keswani",
    role: "Lead Web Instructor",
    description: "10+ years in full-stack development at top tech companies.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Mike Dimelo",
    role: "Marketing Expert",
    description: "Former head of digital marketing at a Fortune 500 company.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Nisa Davis",
    role: "UI/UX Lead",
    description: "Designed products used by millions at leading startups.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Gray Lakr",
    role: "Data Science Head",
    description: "PhD in Machine Learning with 50+ published research papers.",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
  },
];

const About = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onEnrollClick={() => setModalOpen(true)} />

      <div className="pt-20 md:pt-24">

        {/* HEADER */}
        <section className="bg-foreground py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="font-heading font-bold text-white text-3xl md:text-4xl">
              About TanveSkilora
            </h1>

            <p className="mt-4 text-white/70 max-w-xl">
              Empowering learners worldwide with accessible, expert-led
              education.
            </p>
          </div>
        </section>


        {/* MISSION SECTION */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

            <img
              src={aboutImage}
              alt="Team collaborating"
              className="rounded-2xl w-full object-cover aspect-[4/3]"
            />

            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Our Mission
              </h2>

              <p className="mt-6 text-muted-foreground leading-relaxed">
                We believe quality education should be accessible to everyone.
                Our platform connects passionate learners with world-class
                instructors, offering courses that are practical and designed
                for real-world impact.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-8">

                <div>
                  <p className="text-2xl font-bold">50K+</p>
                  <p className="text-sm text-muted-foreground">
                    Active Students
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold">200+</p>
                  <p className="text-sm text-muted-foreground">
                    Expert Instructors
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold">500+</p>
                  <p className="text-sm text-muted-foreground">
                    Courses Available
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold">95%</p>
                  <p className="text-sm text-muted-foreground">
                    Satisfaction Rate
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>


        {/* TEAM SECTION */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-2xl md:text-3xl font-bold text-center mb-14">
              Meet Our Team
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ ...springConfig, delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition"
                >

                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-primary/20"
                  />

                  <h3 className="font-bold text-sm">
                    {member.name}
                  </h3>

                  <p className="text-xs text-primary mt-1">
                    {member.role}
                  </p>

                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {member.description}
                  </p>

                </motion.div>
              ))}

            </div>
          </div>
        </section>


        {/* CTA SECTION */}
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6 text-center">

            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to Start Learning?
            </h2>

            <p className="mt-4 text-muted-foreground">
              Join over 50,000 students already learning on our platform.
            </p>

            <button
              onClick={() => setModalOpen(true)}
              className="mt-8 h-12 px-8 rounded-xl bg-primary text-white hover:opacity-90 transition"
            >
              Get Started Now
            </button>

          </div>
        </section>

      </div>

      <FooterSection />
      <EnrollModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default About;