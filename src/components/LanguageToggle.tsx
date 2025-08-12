import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { MdLanguage } from "react-icons/md";
import { FiGlobe } from "react-icons/fi";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center space-x-2"
    >
      <MdLanguage className="text-gold" size={20} />
      <div className="flex bg-card border border-gold/20 rounded-full p-1">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
            language === 'en'
              ? 'bg-gold text-background shadow-lg'
              : 'text-foreground hover:text-gold'
          }`}
        >
          EN
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setLanguage('si')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
            language === 'si'
              ? 'bg-gold text-background shadow-lg'
              : 'text-foreground hover:text-gold'
          }`}
        >
          සිං
        </motion.button>
      </div>
    </motion.div>
  );
}