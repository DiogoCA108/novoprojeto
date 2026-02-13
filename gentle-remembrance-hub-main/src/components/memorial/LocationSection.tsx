import { motion } from "framer-motion";
import { Car, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MemorialData } from "@/types/memorial";

interface LocationSectionProps {
  location: MemorialData['location'];
}

const LocationSection = ({ location }: LocationSectionProps) => {
  const { cemetery, tomb, directions, mapLink } = location;

  const openMaps = () => {
    if (mapLink) {
      window.open(mapLink, "_blank");
      return;
    }
    const address = encodeURIComponent(`${cemetery.name}, ${cemetery.address}, ${cemetery.city}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, "_blank");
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
          <h2 className="memorial-heading text-foreground">Localização do Túmulo</h2>
          <div className="memorial-divider" />
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {/* Informações do Cemitério */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-cream rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground">{cemetery.name}</h3>
                <p className="text-sm text-muted-foreground">{cemetery.hours}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <p className="text-sepia font-sans">{cemetery.address}</p>
              <p className="text-sepia font-sans">{cemetery.city}</p>
              {cemetery.cep && <p className="text-sepia font-sans">CEP: {cemetery.cep}</p>}
              {cemetery.phone && (
                <div className="flex items-center gap-2 text-sepia">
                  <Phone className="w-4 h-4" />
                  <span>{cemetery.phone}</span>
                </div>
              )}
            </div>

            <Button
              onClick={openMaps}
              className="w-full bg-gold hover:bg-gold/90 text-white"
            >
              <Navigation className="w-4 h-4 mr-2" />
              Abrir no Google Maps
            </Button>
          </motion.div>

          {/* Localização do Túmulo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-cream rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <span className="text-gold text-xl">✝</span>
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground">Localização Exata</h3>
                <p className="text-sm text-muted-foreground">Dentro do cemitério</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {tomb.quadra && (
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Quadra</p>
                  <p className="font-serif text-2xl text-gold">{tomb.quadra}</p>
                </div>
              )}
              {tomb.setor && (
                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Setor</p>
                  <p className="font-serif text-2xl text-gold">{tomb.setor}</p>
                </div>
              )}
              <div className="col-span-2 bg-white rounded-lg p-4 text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Túmulo</p>
                <p className="font-serif text-3xl text-gold">{tomb.numero}</p>
              </div>
            </div>

            {tomb.referencia && (
              <p className="text-sm text-sepia italic text-center">
                📍 {tomb.referencia}
              </p>
            )}
          </motion.div>
        </div>

        {/* Instruções de Como Chegar */}
        {directions && (
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {directions.byCar && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-cream rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Car className="w-6 h-6 text-gold" />
                  <h3 className="font-serif text-lg text-foreground">Como Chegar ao Cemitério</h3>
                </div>
                <ol className="space-y-3">
                  {directions.byCar.map((step, index) => (
                    <li key={index} className="flex gap-3 text-sepia font-sans text-sm">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-xs text-gold font-medium">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}

            {directions.toTomb && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-cream rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-gold" />
                  <h3 className="font-serif text-lg text-foreground">Como Chegar ao Túmulo</h3>
                </div>
                <ol className="space-y-3">
                  {directions.toTomb.map((step, index) => (
                    <li key={index} className="flex gap-3 text-sepia font-sans text-sm">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-xs text-gold font-medium">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default LocationSection;
