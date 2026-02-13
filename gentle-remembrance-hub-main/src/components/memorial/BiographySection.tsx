import { motion } from "framer-motion";

interface BiographySectionProps {
  biography: {
    text: string[];
    stats: {
      label: string;
      value: string;
    }[];
  };
}

const BiographySection = ({ biography }: BiographySectionProps) => {
  return (
    <section className="memorial-section bg-cream">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="memorial-heading text-foreground">Sua História</h2>
          <div className="memorial-divider" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 space-y-6 text-center"
        >
          {biography.text.map((paragraph, index) => (
            <p key={index} className="text-lg md:text-xl font-sans font-light leading-relaxed text-sepia">
              {paragraph}
            </p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16 flex justify-center gap-12 md:gap-20"
        >
          {biography.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-gold font-medium">{stat.value}</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BiographySection;
