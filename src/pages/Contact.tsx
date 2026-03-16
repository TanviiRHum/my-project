import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import EnrollModal from "@/components/EnrollModal";
import { toast } from "sonner";

const springConfig = { type: "spring" as const, duration: 0.4, bounce: 0 };

const Contact = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    toast.success("Message sent successfully! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "support@tanveskilora.com",
      href: "mailto:support@tanveskilora.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8756734578",
      href: "tel:+918756734578",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Goa, India",
      href: "#",
    },
    {
      icon: Clock,
      label: "Working Hours",
      value: "Mon - Sat : 9:00 AM - 6:00 PM",
      href: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar onEnrollClick={() => setModalOpen(true)} />

      <div className="pt-20 md:pt-24">
        <div className="section-container section-padding-lg">

          {/* Title */}
          <div className="text-center mb-12 md:mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={springConfig}
              className="font-heading font-bold text-foreground"
              style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)" }}
            >
              Get in Touch
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springConfig, delay: 0.1 }}
              className="mt-4 text-muted-foreground max-w-xl mx-auto"
            >
              Have questions about our courses or platform? Contact us and our team will assist you.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 max-w-5xl mx-auto">

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...springConfig, delay: 0.15 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="font-heading font-bold text-lg mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {item.label}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...springConfig, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="lg:col-span-3 bg-card rounded-2xl p-6 md:p-8 space-y-5"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div>
                <label className="text-sm font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full h-12 rounded-xl bg-input px-4 mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full h-12 rounded-xl bg-input px-4 mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full rounded-xl bg-input px-4 py-3 mt-1"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full h-12 rounded-xl bg-primary text-white flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="h-4 w-4" />
                Send Message
              </motion.button>
            </motion.form>
          </div>

          {/* Google Map */}
          <div className="mt-16">
            <h2 className="text-center text-xl font-bold mb-6">
              Our Location
            </h2>

            <iframe
              src="https://maps.google.com/maps?q=goa&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[350px] rounded-xl"
            />
          </div>

          {/* FAQ */}
          <div className="mt-16 max-w-4xl mx-auto">
            <h2 className="text-center text-xl font-bold mb-8">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <div className="bg-card p-6 rounded-xl">
                <h3 className="font-semibold">
                  How do I enroll in a course?
                </h3>
                <p className="text-muted-foreground text-sm mt-2">
                  Simply click the Enroll button on any course and complete the registration process.
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl">
                <h3 className="font-semibold">
                  Do you provide certificates?
                </h3>
                <p className="text-muted-foreground text-sm mt-2">
                  Yes, we provide completion certificates for most of our courses.
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl">
                <h3 className="font-semibold">
                  Can I access courses on mobile?
                </h3>
                <p className="text-muted-foreground text-sm mt-2">
                  Yes, our platform is fully responsive and works on mobile devices.
                </p>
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

export default Contact;