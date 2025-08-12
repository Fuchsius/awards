import { motion } from "framer-motion";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import LionLogo from "@/components/LionLogo";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube,
  FaArrowRight,
  FaArrowUp
} from "react-icons/fa";
import { IoMdHeart } from "react-icons/io";

export default function Footer() {
  const { t } = useLanguage();

  const footerSections = [
    {
      title: t('footer.quickLinks'),
      links: [
        { name: t('nav.home'), href: '/' },
        { name: t('nav.about'), href: '/about' },
        { name: t('nav.gallery'), href: '/gallery' },
        { name: t('nav.contact'), href: '/contact' },
        { name: t('nav.register'), href: '/register' },
      ]
    },
    {
      title: t('footer.categories'),
      links: [
        { name: t('category.business'), href: '/register?category=business' },
        { name: t('category.arts'), href: '/register?category=arts' },
        { name: t('category.education'), href: '/register?category=education' },
        { name: t('category.community'), href: '/register?category=community' },
      ]
    },
    {
      title: t('footer.contactUs'),
      links: [
        { name: t('footer.email'), href: 'mailto:info@sinhawalokanayaawards.lk' },
        { name: t('footer.phone'), href: 'tel:+94112345678' },
        { name: t('footer.address'), href: '#' },
      ]
    }
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: FaTwitter, href: '#', label: 'Twitter', color: 'hover:bg-blue-400' },
    { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: FaYoutube, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-5, 5, -5],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Top border accent */}
      <div className="h-1 bg-gradient-to-r from-gold to-yellow-400"></div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxRTI0MkYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMCAwYzIuMiAwIDIuMiA0IDAgNGgtNHYtNGg0em0wIDBjLTIuMiAwLTIuMiA0IDAgNGg0di00aC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="transition-transform duration-300 hover:rotate-12">
                <LionLogo size={50} animate />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gold font-serif">
                  Sinhawalokanaya
                </h2>
                <p className="text-gold/80 font-medium">Awards</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              {t('footer.about.desc')}
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-3 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white transition-colors duration-300 ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, index) => (
            <div key={section.title} className="mb-8">
              <h3 className="text-lg font-bold text-white mb-4 relative pb-2">
                {section.title}
                <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-gold to-transparent"></div>
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={link.name} className="group">
                    <Link 
                      href={link.href}
                      className="flex items-center text-gray-300 hover:text-gold transition-colors duration-300 text-sm"
                    >
                      <FaArrowRight className="w-3 h-3 mr-2 text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-800/50 p-6 rounded-lg">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">
                {t('footer.newsletter.title')}
              </h3>
              <p className="text-gray-300 text-sm">
                {t('footer.newsletter.subtitle')}
              </p>
            </div>
            <div className="w-full md:w-auto flex-1 max-w-md">
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder={t('footer.newsletter.placeholder')}
                  className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-gold focus:outline-none text-white placeholder-gray-400 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gold hover:bg-yellow-500 text-white font-medium rounded-lg transition-colors duration-300 whitespace-nowrap"
                >
                  {t('footer.newsletter.button')}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>{t('footer.copyright')}</p>
            <div className="flex items-center space-x-4">
              <Link 
                href="/privacy"
                className="hover:text-gold transition-colors"
              >
                {t('footer.privacy')}
              </Link>
              <span>•</span>
              <Link 
                href="/terms"
                className="hover:text-gold transition-colors"
              >
                {t('footer.terms')}
              </Link>
              <span>•</span>
              {/* <span className="flex items-center">
                {t('footer.madeWith')} <IoMdHeart className="mx-1 text-red-500" /> {t('footer.inSriLanka')}
              </span> */}
            </div>
          </div>
        </div>

      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-10 h-10 bg-gold hover:bg-yellow-500 text-slate-900 rounded-full shadow-lg flex items-center justify-center z-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}