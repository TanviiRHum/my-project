import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onEnrollClick: () => void;
}

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const Navbar = ({ onEnrollClick }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    navigate(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        <button
          onClick={() => handleNavClick("/")}
          className="flex items-center gap-2 font-heading font-bold text-lg text-foreground"
        >
          <GraduationCap className="h-7 w-7 text-primary" />
          TanveSkilora
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-heading font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <motion.button
            onClick={onEnrollClick}
            className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-primary text-primary-foreground font-heading font-medium text-sm"
            style={{ boxShadow: "var(--shadow-button)" }}
            whileHover={{ scale: 1.03, boxShadow: "var(--shadow-button-hover)" }}
            whileTap={{ scale: 0.98 }}
            transition={springConfig}
          >
            Get Started
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={springConfig}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="section-container py-4 flex flex-col gap-3">
              {links.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-heading font-medium text-muted-foreground py-2 text-left"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onEnrollClick();
                  setMobileOpen(false);
                }}
                className="mt-2 inline-flex items-center justify-center h-11 px-6 rounded-xl bg-primary text-primary-foreground font-heading font-medium text-sm w-full"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
