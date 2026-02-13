import { motion } from "framer-motion";

interface HeroSectionProps {
  name: string;
  dates: string;
  heroImage: string;
  portraitImage: string;
  quote: string;
}

const HeroSection = ({ name, dates, heroImage, portraitImage, quote }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Memorial garden"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          {/* Portrait */}
          <div className="photo-frame w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden mb-8">
            <img
              src={portraitImage}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-warm-gray mb-4 font-sans font-light">
            Em Memória de
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-foreground mb-4 tracking-wide">
            {name}
          </h1>
          <p className="text-lg md:text-xl text-sepia-light font-sans font-light tracking-wide">
            {dates}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12"
        >
          <div className="memorial-divider" />
          <blockquote className="max-w-2xl mx-auto mt-8">
            <p className="font-serif text-xl md:text-2xl italic text-sepia-light leading-relaxed">
              "{quote}"
            </p>
          </blockquote>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-warm-gray/50 rounded-full flex justify-center"
          >
            <div className="w-1 h-2 bg-gold rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
