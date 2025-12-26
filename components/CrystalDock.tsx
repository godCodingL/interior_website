
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Briefcase, Info, Phone, Crown } from 'lucide-react';
import { PageType } from '../App';

interface CrystalDockProps {
  activePage: PageType;
  onNavigate: (page: PageType) => void;
}

const CrystalDock: React.FC<CrystalDockProps> = ({ activePage, onNavigate }) => {
  const navItems: { label: PageType; icon: React.ReactNode; text: string }[] = [
    { label: 'home', icon: <Home size={18} />, text: 'Palace' },
    { label: 'projects', icon: <Briefcase size={18} />, text: 'Rotunda' },
    { label: 'about', icon: <Info size={18} />, text: 'Legacy' },
    { label: 'contact', icon: <Phone size={18} />, text: 'Connect' },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[200]">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card px-6 py-3 rounded-full flex items-center gap-8 shadow-xl"
      >
        <div className="flex items-center gap-2 pr-4 border-r border-[#E5C482]/30 group cursor-pointer" onClick={() => onNavigate('home')}>
          <Crown size={20} className="text-[#E5C482] group-hover:rotate-12 transition-transform" />
          <span className="font-cinzel font-black text-[#001F3F] text-sm tracking-widest">AMEVA</span>
        </div>

        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.label)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                activePage === item.label ? 'text-[#001F3F]' : 'text-[#001F3F]/50 hover:text-[#001F3F]'
              }`}
            >
              {item.icon}
              <span className="text-[10px] uppercase font-bold tracking-widest hidden md:inline">
                {item.text}
              </span>
              
              {activePage === item.label && (
                <motion.div 
                  layoutId="liquid-pill"
                  className="absolute inset-0 bg-[#E5C482]/20 rounded-full border border-[#E5C482]/40"
                  transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </nav>
  );
};

export default CrystalDock;
