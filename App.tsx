import React, { useState, useEffect, Suspense, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Briefcase,
  Info,
  Phone,
  Compass,
  MessageSquare,
} from "lucide-react";

import CrystalDock from "./components/CrystalDock";
import LiquidCurtain from "./components/LiquidCurtain";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import CustomCursor from "./components/CustomCursor";
import { geminiService } from "./services/geminiService";

export type PageType = "home" | "projects" | "about" | "contact";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigate = (page: PageType) => {
    if (page === currentPage) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
    }, 800);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1600);
  };

  return (
    <div className="relative min-h-screen bg-[#FBFBFB] selection:bg-[#E5C482] selection:text-[#001F3F]">
      <CustomCursor />
      <LiquidCurtain isVisible={isTransitioning} />

      <CrystalDock activePage={currentPage} onNavigate={navigate} />

      <main className="pt-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomePage />
            </motion.div>
          )}
          {currentPage === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProjectsPage />
            </motion.div>
          )}
          {currentPage === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AboutPage />
            </motion.div>
          )}
          {currentPage === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContactPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.open("https://wa.me/8906322222", "_blank")}
        className="fixed bottom-8 right-8 z-[100] w-14 h-14 bg-[#001F3F] text-[#E5C482] rounded-full shadow-2xl flex items-center justify-center border border-[#E5C482]/20"
      >
        <MessageSquare size={24} />
      </motion.button>
    </div>
  );
};

export default App;
