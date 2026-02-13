import { motion } from "framer-motion";

interface FooterSectionProps {
  message?: string;
  familyName?: string;
}

const FooterSection = ({ message, familyName }: FooterSectionProps) => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-16 h-px mx-auto mb-8 bg-gold-light/50" />

          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
            Para Sempre em Nossos Corações
          </h2>

          <p className="font-sans font-light text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            {message || "Embora não possamos mais vê-la, seu amor continua a nos envolver. Sua memória é nossa herança mais preciosa."}
          </p>

          <div className="flex justify-center gap-2 text-gold-light">
            <span>✦</span>
            <span>✦</span>
            <span>✦</span>
          </div>

          <p className="mt-12 text-sm text-primary-foreground/60 font-sans">
            Com amor eterno, {familyName || "a família"}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
