import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

// Local fallback function to generate a colored initial
const getInitialAvatar = (name: string, size = 100) => {
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500',
    'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500', 'bg-amber-500'
  ];
  const char = name.charAt(0).toUpperCase();
  const colorIndex = char.charCodeAt(0) % colors.length;
  
  return (
    <div className={`${colors[colorIndex]} w-full h-full flex items-center justify-center text-white text-4xl font-bold`}>
      {char}
    </div>
  );
};
// Partner logo URLs (using placeholder images from a placeholder service)
const getLogoUrl = (name: string) => {
  const logos: Record<string, string> = {
    "ceylon": "https://via.placeholder.com/100/FFD700/000000?text=CCC",
    "uoc": "https://via.placeholder.com/100/FFD700/000000?text=UOC",
    "arts": "https://via.placeholder.com/100/FFD700/000000?text=ACSL",
    "slma": "https://via.placeholder.com/100/FFD700/000000?text=SLMA",
    "env": "https://via.placeholder.com/100/FFD700/000000?text=EF",
    "tech": "https://via.placeholder.com/100/FFD700/000000?text=TECH"
  };
  
  const key = name.toLowerCase().includes('ceylon') ? 'ceylon' :
             name.toLowerCase().includes('colombo') ? 'uoc' :
             name.toLowerCase().includes('arts') ? 'arts' :
             name.toLowerCase().includes('medical') ? 'slma' :
             name.toLowerCase().includes('environment') ? 'env' : 'tech';
             
  return logos[key] || logos.tech;
};

const partners = [
  {
    id: 1,
    name: "Ceylon Chamber of Commerce",
    logo: getLogoUrl('ceylon'),
    type: "Business Partner",
    description: "Supporting business excellence across Sri Lanka"
  },
  {
    id: 2,
    name: "University of Colombo",
    logo: getLogoUrl('uoc'),
    type: "Academic Partner",
    description: "Advancing educational achievements and research"
  },
  {
    id: 3,
    name: "Arts Council of Sri Lanka",
    logo: getLogoUrl('arts'),
    type: "Cultural Partner",
    description: "Promoting arts and cultural excellence"
  },
  {
    id: 4,
    name: "Sri Lanka Medical Association",
    logo: getLogoUrl('slma'),
    type: "Healthcare Partner",
    description: "Recognizing healthcare innovations and excellence"
  },
  {
    id: 5,
    name: "Environmental Foundation",
    logo: getLogoUrl('env'),
    type: "Sustainability Partner",
    description: "Supporting environmental conservation efforts"
  },
  {
    id: 6,
    name: "Tech Innovation Hub",
    logo: getLogoUrl('tech'),
    type: "Technology Partner",
    description: "Fostering technological advancement and innovation"
  }
];

interface PartnerSliderProps {
  className?: string;
}

export default function PartnerSlider({ className = "" }: PartnerSliderProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(partners.length / 3));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const getVisiblePartners = () => {
    const startIndex = currentIndex * 3;
    const visiblePartners = [];
    for (let i = 0; i < 3; i++) {
      const index = (startIndex + i) % partners.length;
      visiblePartners.push(partners[index]);
    }
    return visiblePartners;
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Header */}
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl font-bold text-gold mb-4"
        >
          {t('partners.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto"
        >
          {t('partners.description')}
        </motion.p>
      </div>

      {/* Partner Cards Container */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {getVisiblePartners().map((partner, index) => (
              <motion.div
                key={`${partner.id}-${currentIndex}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02
                }}
                className="group"
              >
                <div className="bg-card border border-gold/20 rounded-2xl p-8 h-full flex flex-col items-center text-center hover:border-gold/40 transition-all duration-300 hover:shadow-xl hover:shadow-gold/10">
                  {/* Logo */}
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md overflow-hidden">
                    {partner.logo ? (
                      <img 
                        src={partner.logo} 
                        alt={partner.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          const container = (e.target as HTMLElement).parentElement;
                          if (container) {
                            container.innerHTML = '';
                            container.appendChild(
                              document.createRange().createContextualFragment(
                                getInitialAvatar(partner.name).props.children
                              )
                            );
                          }
                        }}
                      />
                    ) : (
                      getInitialAvatar(partner.name)
                    )}
                  </div>
                  
                  {/* Partner Name */}
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-gold transition-colors">
                    {partner.name}
                  </h3>
                  
                  {/* Partner Type */}
                  <div className="inline-block px-4 py-1 bg-gold/10 text-gold text-sm font-medium rounded-full mb-4">
                    {partner.type}
                  </div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                    {partner.description}
                  </p>
                  
                  {/* Hover Effect */}
                  <motion.div
                    className="w-full h-1 bg-gradient-to-r from-gold via-yellow-400 to-gold rounded-full mt-6 opacity-0 group-hover:opacity-100"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Progress Dots */}
        <div className="flex justify-center space-x-3 mt-12">
          {Array.from({ length: Math.ceil(partners.length / 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gold scale-125"
                  : "bg-gold/30 hover:bg-gold/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Partner Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >
        <div className="p-6 bg-card border border-gold/10 rounded-xl">
          <div className="text-3xl font-bold text-gold mb-2">50+</div>
          <div className="text-muted-foreground text-sm">Partner Organizations</div>
        </div>
        <div className="p-6 bg-card border border-gold/10 rounded-xl">
          <div className="text-3xl font-bold text-gold mb-2">25</div>
          <div className="text-muted-foreground text-sm">Years of Excellence</div>
        </div>
        <div className="p-6 bg-card border border-gold/10 rounded-xl">
          <div className="text-3xl font-bold text-gold mb-2">1000+</div>
          <div className="text-muted-foreground text-sm">Awards Presented</div>
        </div>
        <div className="p-6 bg-card border border-gold/10 rounded-xl">
          <div className="text-3xl font-bold text-gold mb-2">500K+</div>
          <div className="text-muted-foreground text-sm">Lives Impacted</div>
        </div>
      </motion.div>
    </div>
  );
}