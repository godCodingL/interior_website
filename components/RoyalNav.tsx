
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Home, Info, Briefcase, MapPin, Phone, X, Menu } from 'lucide-react';

const RoyalNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Palace", icon: <Home />, href: "#" },
    { label: "Legacy", icon: <Info />, href: "#about" },
    { label: "Portfolio", icon: <Briefcase />, href: "#projects" },
    { label: "Locations", icon: <MapPin />, href: "#locations" },
    { label: "Connect", icon: <Phone />, href: "#contact" },
  ];

  return (
    <>
      <nav className="fixed top-8 left-8 z-[100]">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full bg-black/80 backdrop-blur-xl border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.2)]"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <div className="absolute top-0 left-0 w-screen h-screen pointer-events-none">
              {menuItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -50, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    x: 100 + (Math.cos((i / menuItems.length) * Math.PI) * 50), 
                    y: 100 + (i * 80),
                    scale: 1 
                  }}
                  exit={{ opacity: 0, x: -50, scale: 0.8 }}
                  transition={{ delay: i * 0.1, type: 'spring', damping: 20 }}
                  className="absolute pointer-events-auto flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-black border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-black transition-colors duration-300">
                    {item.icon}
                  </div>
                  <span className="font-cinzel font-bold text-lg tracking-widest text-white group-hover:text-[#d4af37] transition-colors">{item.label}</span>
                </motion.a>
              ))}
            </div>
          )}
        </AnimatePresence>
      </nav>

      {/* Top Center Logo */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[90]">
        <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
          <Crown size={20} className="text-[#d4af37]" />
          <span className="font-cinzel font-black tracking-[0.2em] text-[#d4af37]">AMEVA</span>
        </div>
      </div>
    </>
  );
};

export default RoyalNav;
