import { motion } from "framer-motion";
import { GalleryImage } from "@/types/memorial";

interface GallerySectionProps {
  gallery: GalleryImage[];
}

const GallerySection = ({ gallery }: GallerySectionProps) => {
  return (
    <section className="memorial-section bg-cream-dark">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="memorial-heading text-foreground">Galeria de Memórias</h2>
          <div className="memorial-divider" />
          <p className="memorial-subheading mt-6">
            Momentos preciosos que guardaremos para sempre em nossos corações.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gallery.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="photo-frame aspect-square overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption || photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {photo.caption && (
                <p className="mt-3 text-sm text-muted-foreground font-sans font-light text-center italic">
                  {photo.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
