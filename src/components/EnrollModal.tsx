import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface EnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const EnrollModal = ({ isOpen, onClose }: EnrollModalProps) => {
  const [activeTab, setActiveTab] = useState<"signin" | "register">("signin");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={springConfig}
            className="relative w-full max-w-[420px] bg-background rounded-3xl p-8"
            style={{ boxShadow: "var(--shadow-modal)" }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-heading font-bold text-foreground text-xl text-center mb-6">
              Welcome to TanveSkilora
            </h2>

            {/* Tab switcher */}
            <div className="relative flex bg-muted rounded-xl p-1 mb-6">
              {(["signin", "register"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative z-10 flex-1 h-9 rounded-lg font-heading font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {tab === "signin" ? "Sign In" : "Register"}
                </button>
              ))}
              <motion.div
                layoutId="activeTab"
                className="absolute top-1 bottom-1 rounded-lg bg-card"
                style={{
                  width: "calc(50% - 4px)",
                  left: activeTab === "signin" ? "4px" : "calc(50%)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                }}
                transition={springConfig}
              />
            </div>

            {/* Forms */}
            <AnimatePresence mode="wait">
              {activeTab === "signin" ? (
                <motion.form
                  key="signin"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div>
                    <label className="block text-sm font-heading font-medium text-foreground mb-1.5">Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full h-12 rounded-xl bg-input px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-heading font-medium text-foreground mb-1.5">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full h-12 rounded-xl bg-input px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-heading font-medium text-sm"
                    style={{ boxShadow: "var(--shadow-button)" }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={springConfig}
                  >
                    Sign In
                  </motion.button>
                </motion.form>
              ) : (
                <motion.form
                  key="register"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div>
                    <label className="block text-sm font-heading font-medium text-foreground mb-1.5">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full h-12 rounded-xl bg-input px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-heading font-medium text-foreground mb-1.5">Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full h-12 rounded-xl bg-input px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-heading font-medium text-foreground mb-1.5">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full h-12 rounded-xl bg-input px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-heading font-medium text-foreground mb-1.5">Confirm Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full h-12 rounded-xl bg-input px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-heading font-medium text-sm"
                    style={{ boxShadow: "var(--shadow-button)" }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={springConfig}
                  >
                    Create Account
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EnrollModal;
