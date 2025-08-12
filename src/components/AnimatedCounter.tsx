import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { IoMdTrophy, IoMdStar, IoMdHeart, IoMdTime } from "react-icons/io";
import { FaUsers, FaAward, FaCrown } from "react-icons/fa";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  label: string;
  icon?: "trophy" | "users" | "star" | "heart" | "time" | "award" | "crown";
  prefix?: string;
  suffix?: string;
}

const iconMap = {
  trophy: IoMdTrophy,
  users: FaUsers,
  star: IoMdStar,
  heart: IoMdHeart,
  time: IoMdTime,
  award: FaAward,
  crown: FaCrown
};

export default function AnimatedCounter({ 
  end, 
  duration = 2, 
  label,
  icon = "trophy",
  prefix = "",
  suffix = ""
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const IconComponent = iconMap[icon];

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationId: number;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = (currentTime - startTime) / (duration * 1000);

        if (progress < 1) {
          // Easing function for smoother animation
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          setCount(Math.floor(end * easeOutQuart));
          animationId = requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      animationId = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationId);
    }
  }, [isInView, end, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className="text-center group"
    >
      <div className="relative">
        {/* Background Circle Animation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-20 h-20 mx-auto mb-4 border-2 border-gold/20 rounded-full"
        />
        
        {/* Icon Container */}
        <motion.div 
          className="relative w-20 h-20 bg-gradient-to-br from-gold/10 to-gold/30 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-gold/20 group-hover:to-gold/40 transition-all duration-300"
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <IconComponent className="text-gold text-2xl" />
          </motion.div>
        </motion.div>
        
        {/* Counter */}
        <motion.div 
          className="text-5xl font-bold text-gold mb-2 font-serif"
          animate={isInView ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {prefix}{count.toLocaleString()}{suffix}
        </motion.div>
        
        {/* Label */}
        <motion.p 
          className="text-muted-foreground font-medium"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {label}
        </motion.p>
        
        {/* Progress Bar */}
        <motion.div
          className="w-full h-1 bg-gold/20 rounded-full mt-4 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.3 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-gold to-yellow-400"
            initial={{ width: "0%" }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ delay: 1.2, duration: duration, ease: "easeOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
