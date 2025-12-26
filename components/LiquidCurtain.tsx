
import React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface LiquidCurtainProps {
  isVisible: boolean;
}

// Fixed: Added explicit Variants type and cast the easing array to a tuple to satisfy Framer Motion types
const variants: Variants = {
  initial: {
    clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
  },
  animate: {
    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    transition: { 
      duration: 0.8, 
      ease: [0.77, 0, 0.175, 1] as [number, number, number, number]
    }
  },
  exit: {
    clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
    transition: { 
      duration: 0.8, 
      ease: [0.77, 0, 0.175, 1] as [number, number, number, number]
    }
  }
};

const LiquidCurtain: React.FC<LiquidCurtainProps> = ({ isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-[1000] bg-[#001F3F] flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="w-16 h-px bg-[#E5C482] mx-auto mb-4"></div>
            <h2 className="font-cinzel text-[#E5C482] text-2xl tracking-[0.8em]">AMEVA</h2>
            <div className="w-16 h-px bg-[#E5C482] mx-auto mt-4"></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LiquidCurtain;
