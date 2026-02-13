import { motion } from "framer-motion";
import { User, Users } from "lucide-react";
import { FamilyMember } from "@/types/memorial";

interface FamilyTreeSectionProps {
  familyTree: {
    parents: FamilyMember[];
    siblings: FamilyMember[];
    spouse: FamilyMember;
    children: FamilyMember[];
    grandchildren: FamilyMember[];
  };
}

const FamilyTreeSection = ({ familyTree }: FamilyTreeSectionProps) => {
  const { parents, siblings, spouse, children, grandchildren } = familyTree;

  const FamilyMemberCard = ({ member, delay = 0 }: { member: FamilyMember; delay?: number }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className={`flex flex-col items-center p-3 ${member.isDeceased ? "opacity-70" : ""}`}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${member.isDeceased ? "bg-muted" : "bg-gold/20"
        }`}>
        <User className={`w-6 h-6 ${member.isDeceased ? "text-muted-foreground" : "text-gold"}`} />
      </div>
      <p className="font-serif text-sm text-foreground text-center">{member.name}</p>
      <p className="text-xs text-muted-foreground">{member.relation}</p>
      {member.isDeceased && <p className="text-xs text-muted-foreground italic">✝</p>}
    </motion.div>
  );

  return (
    <section className="memorial-section bg-cream">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="memorial-heading text-foreground">Árvore Genealógica</h2>
          <div className="memorial-divider" />
        </motion.div>

        <div className="mt-12 space-y-8">
          {/* Pais */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 bg-gold/10 rounded-full">
              <Users className="w-4 h-4 text-gold" />
              <span className="text-sm font-sans text-sepia">Pais</span>
            </div>
            <div className="flex justify-center gap-8">
              {parents.map((parent, i) => (
                <FamilyMemberCard key={i} member={parent} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>

          {/* Linha conectora */}
          <div className="flex justify-center">
            <div className="w-px h-8 bg-gold/30" />
          </div>

          {/* Irmãos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 bg-gold/10 rounded-full">
              <Users className="w-4 h-4 text-gold" />
              <span className="text-sm font-sans text-sepia">Irmãos</span>
            </div>
            <div className="flex justify-center flex-wrap gap-4">
              {siblings.map((sibling, i) => (
                <FamilyMemberCard key={i} member={sibling} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>

          {/* Linha conectora */}
          <div className="flex justify-center">
            <div className="w-px h-8 bg-gold/30" />
          </div>

          {/* Maria Helena e Esposo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="flex justify-center items-center gap-8">
              <div className="flex flex-col items-center p-4 bg-gold/10 rounded-xl border-2 border-gold/30">
                <div className="w-16 h-16 rounded-full bg-gold/30 flex items-center justify-center mb-2">
                  <User className="w-8 h-8 text-gold" />
                </div>
                {/* TODO: Pass the main person name dynamically if needed, current hardcoded Maria Helena */}
                <p className="font-serif text-lg text-foreground">Em Memória</p>
                <p className="text-xs text-muted-foreground italic">✝ In Memoriam</p>
              </div>
              <div className="text-gold text-2xl">♥</div>
              <FamilyMemberCard member={spouse} />
            </div>
          </motion.div>

          {/* Linha conectora */}
          <div className="flex justify-center">
            <div className="w-px h-8 bg-gold/30" />
          </div>

          {/* Filhos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 bg-gold/10 rounded-full">
              <Users className="w-4 h-4 text-gold" />
              <span className="text-sm font-sans text-sepia">Filhos</span>
            </div>
            <div className="flex justify-center flex-wrap gap-6">
              {children.map((child, i) => (
                <FamilyMemberCard key={i} member={child} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>

          {/* Linha conectora */}
          <div className="flex justify-center">
            <div className="w-px h-8 bg-gold/30" />
          </div>

          {/* Netos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 bg-gold/10 rounded-full">
              <Users className="w-4 h-4 text-gold" />
              <span className="text-sm font-sans text-sepia">Netos</span>
            </div>
            <div className="flex justify-center flex-wrap gap-4">
              {grandchildren.map((grandchild, i) => (
                <FamilyMemberCard key={i} member={grandchild} delay={i * 0.05} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FamilyTreeSection;
