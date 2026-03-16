import { motion } from "framer-motion";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Apple",
  "Netflix",
  "Spotify",
  "Adobe",
];

const TrustedBySection = () => {
  return (
    <section className="py-10 md:py-14 bg-background border-y border-border/50">
      <div className="section-container">

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center text-xs md:text-sm font-medium tracking-widest uppercase text-muted-foreground mb-8"
        >
          Trusted by employees at leading companies
        </motion.p>

        {/* Companies */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:gap-x-16">

          {companies.map((company, i) => (
            <motion.span
              key={company}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl font-semibold text-foreground/80 hover:text-primary transition-colors duration-300 select-none cursor-default"
            >
              {company}
            </motion.span>
          ))}

        </div>

      </div>
    </section>
  );
};

export default TrustedBySection;