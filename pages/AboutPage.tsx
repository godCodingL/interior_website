
import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, Text, Points, PointMaterial } from '@react-three/drei';
import HeroSculpture from '../components/HeroSculpture';

const AboutPage: React.FC = () => {
  const sections = [
    {
      year: "MMVIII",
      title: "The Genesis",
      content: "Ameva Infra India was born from a singular vision: to treat every blueprint as a masterpiece. Ajay Dahiya founded this legacy on the pillars of marble and precision. Our first project set a new standard for luxury in the NCR region."
    },
    {
      year: "MMXIV",
      title: "Architectural Shift",
      content: "Redefining the NCR skyline with projects that blend Ethereal Luxury with sustainable engineering. Our homes became monuments of comfort, winning numerous international design accolades and transforming Gurugram's horizon."
    },
    {
      year: "MMXXIV",
      title: "The Future",
      content: "We continue to transcend boundaries, utilizing cutting-edge AI and timeless materials to craft sanctuaries for the royal soul. The next generation of Ameva projects will integrate biomechanical architecture with marble elegance."
    }
  ];

  return (
    <div className="bg-[#FBFBFB] min-h-screen">
      {/* Cinematic Header */}
      <div className="h-[70vh] relative flex flex-col items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="text-center z-10 space-y-4"
        >
          <p className="text-[#E5C482] uppercase tracking-[1em] text-xs">Architectural Chronicles</p>
          <h1 className="font-cinzel text-7xl md:text-9xl text-[#001F3F] font-black tracking-tighter">
            LEGACY
          </h1>
          <div className="w-24 h-px bg-[#E5C482] mx-auto opacity-50" />
        </motion.div>

        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Canvas camera={{ position: [0, 0, 10] }}>
             <Suspense fallback={null}>
                <Float speed={2} rotationIntensity={0.5}>
                  <HeroSculpture />
                </Float>
                <Environment preset="city" />
             </Suspense>
          </Canvas>
        </div>
      </div>

      {/* Narrative Section */}
      <div className="max-w-6xl mx-auto px-6 py-24">
        {sections.map((sec, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`flex flex-col md:flex-row gap-20 mb-48 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Visual Column */}
            <div className="w-full md:w-1/2 relative">
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="relative aspect-[4/5] bg-white rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.1)] border border-[#E5C482]/20"
               >
                  <img 
                    src={`https://picsum.photos/seed/legacy${i}/1200/1500`} 
                    alt={sec.title} 
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/60 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-10 left-10">
                    <span className="font-cinzel text-white/50 text-sm tracking-widest block mb-2">ERA</span>
                    <span className="font-cinzel text-white text-5xl tracking-[0.2em]">{sec.year}</span>
                  </div>
               </motion.div>
               {/* Background Decorative Text */}
               <div className={`absolute top-0 ${i % 2 === 0 ? '-left-12' : '-right-12'} text-[#001F3F]/5 font-cinzel text-[10rem] select-none pointer-events-none -z-10`}>
                 {sec.year}
               </div>
            </div>

            {/* Content Column */}
            <div className="w-full md:w-1/2 space-y-8">
               <motion.div
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 transition={{ delay: 0.5 }}
               >
                 <span className="text-[#E5C482] font-bold text-sm tracking-[0.5em] uppercase">Chapter {i + 1}</span>
                 <h3 className="font-cinzel text-5xl text-[#001F3F] font-black mt-4 leading-tight">
                   {sec.title}
                 </h3>
                 <div className="h-1 w-20 bg-[#E5C482] mt-6" />
               </motion.div>
               
               <p className="text-[#001F3F]/70 text-xl font-light leading-relaxed first-letter:text-4xl first-letter:font-cinzel first-letter:text-[#E5C482]">
                 {sec.content}
               </p>
               
               <button className="flex items-center gap-4 text-[#001F3F] font-cinzel text-sm tracking-widest group border-b border-transparent hover:border-[#E5C482] transition-all pb-2">
                 EXPLORE THIS ERA 
                 <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
               </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <section className="py-48 bg-[#001F3F] relative overflow-hidden text-center">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
         <motion.div 
           whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
           className="max-w-4xl mx-auto px-6 relative z-10"
         >
            <h2 className="font-cinzel text-4xl md:text-6xl text-[#E5C482] mb-12 font-bold leading-tight uppercase">Your sanctuary <br />awaits in our legacy.</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <button className="w-full md:w-auto px-12 py-5 bg-[#E5C482] text-[#001F3F] font-cinzel text-sm tracking-[0.3em] rounded-full hover:bg-white transition-all shadow-2xl">
                BOOK SITE VISITATION
              </button>
              <button className="w-full md:w-auto px-12 py-5 border border-white/20 text-white font-cinzel text-sm tracking-[0.3em] rounded-full hover:bg-white/10 transition-all">
                DOWNLOAD BROCHURE
              </button>
            </div>
         </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
