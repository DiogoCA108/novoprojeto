import { motion } from "framer-motion";
import { Tribute } from "@/types/memorial";

interface TributesSectionProps {
  tributes: Tribute[];
}

const TributesSection = ({ tributes }: TributesSectionProps) => {
  return (
    <section className="memorial-section bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="memorial-heading text-foreground">Homenagens</h2>
          <div className="memorial-divider" />
          <p className="memorial-subheading mt-6">
            Palavras daqueles cujas vidas ela tocou.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {tributes.map((tribute, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card p-8 rounded-sm border border-border"
            >
              <svg
                className="w-8 h-8 text-gold-light mb-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="font-sans font-light text-sepia leading-relaxed mb-6">
                {tribute.text}
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-serif text-lg text-foreground">{tribute.name}</p>
                <p className="text-sm text-muted-foreground">{tribute.relation}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TributesSection;
