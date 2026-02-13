import { motion } from "framer-motion";
import { Coffee, Heart, Quote, Utensils, Star, Music, Book } from "lucide-react";

interface QuotesAndHabitsSectionProps {
  favoriteQuotes: string[];
  habits: {
    title: string;
    items: string[];
  }[];
}

const QuotesAndHabitsSection = ({ favoriteQuotes, habits }: QuotesAndHabitsSectionProps) => {

  // Helper to get icon based on title (or pass icon name in data in future)
  const getIcon = (title: string) => {
    if (title.toLowerCase().includes("bebida")) return Coffee;
    if (title.toLowerCase().includes("comida")) return Utensils;
    if (title.toLowerCase().includes("hábito")) return Heart;
    if (title.toLowerCase().includes("música")) return Music;
    if (title.toLowerCase().includes("leitura")) return Book;
    return Star;
  };

  return (
    <section className="memorial-section bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="memorial-heading text-foreground">Jeito de Ser</h2>
          <div className="memorial-divider" />
        </motion.div>

        {/* Frases Marcantes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12"
        >
          <h3 className="text-xl font-serif text-gold mb-8 text-center">Frases que Sempre Dizia</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {favoriteQuotes.map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cream rounded-lg p-6 text-center relative"
              >
                <Quote className="w-8 h-8 text-gold/30 absolute top-4 left-4" />
                <p className="text-sepia font-serif italic text-lg leading-relaxed pt-4">
                  "{quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Favoritos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {habits.map((category, index) => {
            const Icon = getIcon(category.title);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-gold" />
                </div>
                <h4 className="font-serif text-lg text-foreground mb-4">{category.title}</h4>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="text-sepia text-sm font-sans">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default QuotesAndHabitsSection;
