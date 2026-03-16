import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustedBySection from "@/components/TrustedBySection";
import StatsCounter from "@/components/StatsCounter";
import CoursesSection from "@/components/CoursesSection";
import CategoriesSection from "@/components/CategoriesSection";
import WhyLearnSection from "@/components/WhyLearnSection";
import FeaturesSection from "@/components/FeaturesSection";
import InstructorsSection from "@/components/InstructorsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import CTABanner from "@/components/CTABanner";
import FooterSection from "@/components/FooterSection";
import EnrollModal from "@/components/EnrollModal";

const Index = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleEnrollClick = () => setModalOpen(true);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onEnrollClick={handleEnrollClick} />
      <HeroSection onEnrollClick={handleEnrollClick} />
      <TrustedBySection />
      <CoursesSection onEnrollClick={handleEnrollClick} />
      <StatsCounter />
      <CategoriesSection />
      <WhyLearnSection />
      <FeaturesSection />
      <InstructorsSection />
      <TestimonialsSection />
      <PricingSection onEnrollClick={handleEnrollClick} />
      <CTABanner onEnrollClick={handleEnrollClick} />
      <FooterSection />
      <EnrollModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default Index;
