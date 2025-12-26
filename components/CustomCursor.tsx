
import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[1000] mix-blend-difference"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovering ? 2.5 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 250, mass: 0.5 }}
      >
        <div className="w-full h-full border border-[#d4af37] rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-[#d4af37] rounded-full" />
        </div>
      </motion.div>
      
      {/* Particle Trail */}
      {[...Array(5)].map((_, i) => (
        <motion.div
            key={i}
            className="fixed top-0 left-0 w-1 h-1 bg-[#d4af37] rounded-full pointer-events-none z-[999] opacity-30"
            animate={{
              x: position.x - 2,
              y: position.y - 2,
            }}
            transition={{ 
                type: 'spring', 
                damping: 40 - i * 5, 
                stiffness: 200 - i * 20, 
                mass: 1 + i * 0.2 
            }}
        />
      ))}
    </>
  );
};

export default CustomCursor;
