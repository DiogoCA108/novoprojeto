import { motion } from "framer-motion";
import { TimelineEvent } from "@/types/memorial";

interface TimelineSectionProps {
  timeline: TimelineEvent[];
}

const TimelineSection = ({ timeline }: TimelineSectionProps) => {
  return (
    <section className="memorial-section bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="memorial-heading text-foreground">Momentos de uma Vida</h2>
          <div className="memorial-divider" />
        </motion.div>

        <div className="mt-16 relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {timeline.map((event, index) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex items-start gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-gold rounded-full -translate-x-1/2 mt-2 ring-4 ring-background" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                <span className="text-gold font-serif text-2xl font-medium">{event.year}</span>
                <h3 className="font-serif text-xl md:text-2xl text-foreground mt-1">{event.title}</h3>
                <p className="text-muted-foreground font-sans font-light mt-2">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
