import { motion } from "framer-motion";
import { Facebook, Link2, Linkedin, Mail, MessageCircle, Share2, Twitter } from "lucide-react";
import { toast } from "sonner";

const ShareButtons = () => {
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const pageTitle = "Memorial Maria Helena - Em Memória de Uma Vida Extraordinária";
  const pageDescription = "Visite o memorial online de Maria Helena e deixe sua homenagem.";

  const shareLinks = [
    {
      name: "WhatsApp",
      icon: MessageCircle,
      color: "bg-[#25D366]",
      hoverColor: "hover:bg-[#128C7E]",
      url: `https://wa.me/?text=${encodeURIComponent(`${pageTitle}\n\n${pageDescription}\n\n${pageUrl}`)}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "bg-[#1877F2]",
      hoverColor: "hover:bg-[#0d65d9]",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
    },
    {
      name: "Twitter",
      icon: Twitter,
      color: "bg-[#1DA1F2]",
      hoverColor: "hover:bg-[#0c85d0]",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(pageTitle)}&url=${encodeURIComponent(pageUrl)}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "bg-[#0A66C2]",
      hoverColor: "hover:bg-[#084d94]",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
    },
    {
      name: "Email",
      icon: Mail,
      color: "bg-[#EA4335]",
      hoverColor: "hover:bg-[#c5372b]",
      url: `mailto:?subject=${encodeURIComponent(pageTitle)}&body=${encodeURIComponent(`${pageDescription}\n\nVisite: ${pageUrl}`)}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      toast.success("Link copiado para a área de transferência!");
    } catch {
      toast.error("Não foi possível copiar o link");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="flex flex-col items-end gap-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col gap-2 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-gold/20"
        >
          <p className="text-xs text-muted-foreground text-center mb-1 flex items-center gap-1">
            <Share2 className="w-3 h-3" />
            Compartilhar
          </p>
          <div className="flex gap-2">
            {shareLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`w-10 h-10 rounded-full ${link.color} ${link.hoverColor} flex items-center justify-center text-white transition-all duration-200 hover:scale-110`}
                title={`Compartilhar no ${link.name}`}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
            <motion.button
              onClick={copyLink}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: shareLinks.length * 0.05 }}
              className="w-10 h-10 rounded-full bg-gold hover:bg-gold/90 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              title="Copiar link"
            >
              <Link2 className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ShareButtons;
