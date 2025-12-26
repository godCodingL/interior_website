
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

const LoadingPortal: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
      transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
      className="fixed inset-0 z-[999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Animated Particles (Simple CSS simulation) */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#d4af37] rounded-full"
            initial={{ 
              x: '50%', y: '50%', scale: 0, opacity: 0 
            }}
            animate={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`, 
              scale: [0, 2, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 2 + Math.random() * 4, 
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-8">
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 rounded-full border-2 border-[#d4af37] flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)]"
        >
          <Crown size={48} className="text-[#d4af37]" />
        </motion.div>
        
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ letterSpacing: '0.2em', opacity: 0 }}
            animate={{ letterSpacing: '0.8em', opacity: 1 }}
            className="text-white text-3xl font-cinzel font-black uppercase tracking-[0.8em]"
          >
            AMEVA
          </motion.h2>
          <p className="text-[#d4af37] uppercase tracking-[0.3em] text-xs font-light">Assembling Royal Fragments...</p>
        </div>

        <div className="w-64 h-[2px] bg-white/10 rounded-full relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_15px_#d4af37]"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 50 }}
          />
        </div>
        <span className="text-[10px] text-gray-500 font-mono">{Math.floor(progress)}%</span>
      </div>

      {/* Wormhole Tunnel Visual */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full border border-[#d4af37]/10 animate-pulse scale-150" />
        <div className="w-[600px] h-[600px] rounded-full border border-[#d4af37]/5 animate-pulse delay-75 scale-125" />
        <div className="w-[400px] h-[400px] rounded-full border border-[#d4af37]/2 animate-pulse delay-150 scale-110" />
      </div>
    </motion.div>
  );
};

export default LoadingPortal;
