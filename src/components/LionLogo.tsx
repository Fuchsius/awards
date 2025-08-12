import { motion } from "framer-motion";

interface LionLogoProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export default function LionLogo({ size = 48, className = "", animate = false }: LionLogoProps) {
  const logoVariants = {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      transition: { duration: 2, repeat: Infinity }
    }
  };

  return (
    <motion.div
      variants={animate ? logoVariants : {}}
      initial="initial"
      animate={animate ? "animate" : "initial"}
      className={className}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Lion Head Circle Background */}
        <circle cx="50" cy="50" r="45" fill="url(#lionGradient)" stroke="currentColor" strokeWidth="2" />
        
        {/* Lion Mane */}
        <path
          d="M50 15C65 15 78 25 82 40C85 35 88 38 85 45C90 42 92 48 88 52C92 50 95 55 90 60C95 58 95 65 88 68C92 70 88 75 82 72C85 78 78 80 72 75C75 82 68 85 62 78C65 85 58 85 52 80C55 88 48 88 42 82C45 88 38 85 35 78C38 85 28 82 25 75C28 80 22 78 18 72C25 75 22 70 18 68C25 65 25 58 30 60C25 55 28 50 32 52C28 48 30 42 35 45C32 38 35 35 38 40C42 25 55 15 50 15Z"
          fill="url(#maneGradient)"
          opacity="0.8"
        />
        
        {/* Lion Face */}
        <ellipse cx="50" cy="45" rx="15" ry="18" fill="url(#faceGradient)" />
        
        {/* Eyes */}
        <ellipse cx="45" cy="40" rx="3" ry="4" fill="#1a1a1a" />
        <ellipse cx="55" cy="40" rx="3" ry="4" fill="#1a1a1a" />
        <circle cx="45" cy="39" r="1" fill="#FFD700" />
        <circle cx="55" cy="39" r="1" fill="#FFD700" />
        
        {/* Nose */}
        <path
          d="M50 48C47 48 46 50 48 52C50 54 52 54 54 52C56 50 55 48 52 48H50Z"
          fill="#1a1a1a"
        />
        
        {/* Mouth */}
        <path
          d="M50 52C47 55 45 57 42 58C45 60 48 58 50 56C52 58 55 60 58 58C55 57 53 55 50 52Z"
          stroke="#1a1a1a"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Crown/Royal Symbol */}
        <path
          d="M40 25L45 30L50 20L55 30L60 25L58 35L42 35Z"
          fill="url(#crownGradient)"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="44" cy="30" r="2" fill="#FFD700" />
        <circle cx="50" cy="25" r="2.5" fill="#FFD700" />
        <circle cx="56" cy="30" r="2" fill="#FFD700" />
        
        {/* Gradient Definitions */}
        <defs>
          <radialGradient id="lionGradient" cx="0.3" cy="0.3" r="0.8">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#FFD700" stopOpacity="0.1" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          
          <linearGradient id="maneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FF8C00" />
          </linearGradient>
          
          <linearGradient id="faceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DAA520" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
          
          <linearGradient id="crownGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#FFA500" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}