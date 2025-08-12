import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import LionLogo from "@/components/LionLogo";
import LanguageToggle from "@/components/LanguageToggle";
import { HiMenu, HiX } from "react-icons/hi";
import { FiHome, FiInfo, FiImage, FiMail, FiAward } from "react-icons/fi";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { name: t('nav.home'), path: "/", icon: FiHome },
    { name: t('nav.about'), path: "/about", icon: FiInfo },
    { name: t('nav.gallery'), path: "/gallery", icon: FiImage },
    { name: t('nav.contact'), path: "/contact", icon: FiMail },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b border-gold/20"
    >
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <img src="/assets/logo.png" alt="" className="w-20 h-20"/>
              <div>
                <h1 className="font-serif text-xl font-bold text-white">
                  Sinhawalokanaya
                </h1>
                <p className="text-sm text-white">Awards</p>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <motion.span
                  whileHover={{ y: -2 }}
                  className={`text-foreground hover:text-gold transition-colors cursor-pointer ${
                    location === item.path ? "text-gold" : ""
                  }`}
                >
                  {item.name}
                </motion.span>
              </Link>
            ))}
            <Link href="/register">
              <Button className="bg-gold text-background hover:bg-yellow-400 font-semibold flex items-center space-x-2">
                <FiAward size={16} />
                <span>{t('nav.register')}</span>
              </Button>
            </Link>
          </div>

          {/* Language Toggle - Desktop */}
          <div className="hidden md:block">
            <LanguageToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gold"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 border-t border-gold/20"
            >
              <div className="flex flex-col space-y-4 pt-4">
                {navItems.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className={`flex items-center space-x-3 text-foreground hover:text-gold transition-colors cursor-pointer p-2 rounded-lg hover:bg-card ${
                        location === item.path ? "text-gold bg-card" : ""
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon size={18} />
                      <span>{item.name}</span>
                    </motion.div>
                  </Link>
                ))}
                
                {/* Mobile Language Toggle */}
                <div className="pt-4 border-t border-gold/20">
                  <LanguageToggle />
                </div>
                
                <Link href="/register">
                  <Button
                    className="bg-gold text-background hover:bg-yellow-400 font-semibold w-full flex items-center justify-center space-x-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <FiAward size={18} />
                    <span>{t('nav.register')}</span>
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
