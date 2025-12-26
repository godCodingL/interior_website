import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import CircularRotunda from '../components/CircularRotunda';
import { ROYAL_TEMPLATES } from '../constants';
import { Phone, MapPin, ShieldCheck, Award } from 'lucide-react';

const ProjectsPage: React.FC = () => {
  return (
    <section className="min-h-screen w-full relative bg-[#FBFBFB] overflow-x-hidden">
      
      {/* 3D Rotunda Background - Fixed to stay in view while scrolling */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <Canvas camera={{ position: [0, 0, 15], fov: 40 }} dpr={[1, 2]}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#E5C482" />
          <Suspense fallback={null}>
            <CircularRotunda projects={ROYAL_TEMPLATES.map(t => ({
              id: t.id,
              name: t.name,
              location: t.location,
              image: t.image,
              description: '',
              status: t.status,
              category: 'Residential'
            }))} />
            <Environment preset="studio" />
          </Suspense>
          <ContactShadows position={[0, -4.5, 0]} opacity={0.4} scale={20} blur={2} far={4.5} color="#001F3F" />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10">
        
        {/* Section 1: The Visionary Header */}
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <span className="text-[#E5C482] font-cinzel text-sm tracking-[1em] uppercase block">Ameva Homes</span>
            <h1 className="text-7xl md:text-9xl font-cinzel font-black text-[#001F3F] leading-tight">
              AJAY <br /> DAHIYA
            </h1>
            <div className="flex items-center justify-center gap-6">
              <div className="h-px w-16 bg-[#E5C482]" />
              <p className="font-cinzel text-lg md:text-xl text-[#001F3F]/60 tracking-[0.3em]">Visionary Interior Design</p>
              <div className="h-px w-16 bg-[#E5C482]" />
            </div>
          </motion.div>

          {/* Quick Info Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20 flex flex-wrap justify-center gap-12"
          >
            <div className="flex items-center gap-3 text-[#001F3F]/80">
              <ShieldCheck className="text-[#E5C482]" size={20} />
              <span className="text-xs font-bold tracking-widest uppercase">RERA REGISTERED 🧿</span>
            </div>
            <div className="flex items-center gap-3 text-[#001F3F]/80">
              <MapPin className="text-[#E5C482]" size={20} />
              <span className="text-xs font-bold tracking-widest uppercase">SONIPAT | GURUGRAM | DELHI</span>
            </div>
            <div className="flex items-center gap-3 text-[#001F3F]/80">
              <Phone className="text-[#E5C482]" size={20} />
              <span className="text-xs font-bold tracking-widest uppercase">8906322222</span>
            </div>
          </motion.div>
        </div>

        {/* Section 2: The 5 Templates Detail */}
        <div className="max-w-7xl mx-auto px-6 py-32 space-y-40">
          {ROYAL_TEMPLATES.map((template, i) => (
            <motion.div 
              key={template.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              {/* Image with Decorative Border */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-4 border border-[#E5C482]/20 rounded-[3rem] -z-10 group-hover:inset-0 transition-all duration-700" />
                <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img 
                    src={template.image} 
                    alt={template.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                  />
                </div>
                <div className="absolute top-8 left-8 bg-[#001F3F] text-[#E5C482] font-cinzel px-6 py-2 rounded-full text-xs tracking-widest">
                  TEMPLATE {template.id}
                </div>
              </div>

              {/* Template Details */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <span className="text-[#E5C482] font-bold text-xs tracking-[0.5em] uppercase block mb-4">{template.location}</span>
                  <h2 className="text-5xl font-cinzel font-black text-[#001F3F] leading-tight">{template.name}</h2>
                </div>
                
                <div className="space-y-6">
                  <h4 className="font-cinzel text-[#001F3F] font-bold text-sm tracking-widest border-b border-[#E5C482]/30 pb-2">EXCLUSIVE FEATURES</h4>
                  <ul className="grid grid-cols-1 gap-4">
                    {template.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-4 text-[#001F3F]/70 group">
                        <div className="w-2 h-2 rounded-full bg-[#E5C482] group-hover:scale-150 transition-transform" />
                        <span className="text-lg font-light tracking-wide">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <button className="px-10 py-4 bg-[#001F3F] text-[#FBFBFB] font-cinzel text-xs tracking-[0.3em] rounded-full hover:bg-[#E5C482] hover:text-[#001F3F] transition-all shadow-xl">
                    REQUEST SPECIFICATIONS
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section 3: Designer Profile / Footer Info */}
        <section className="py-40 bg-[#001F3F] relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
          <motion.div 
            whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
            className="max-w-4xl mx-auto px-6 relative z-10 space-y-12"
          >
            <Award className="text-[#E5C482] mx-auto" size={48} strokeWidth={1} />
            <h2 className="font-cinzel text-5xl text-[#E5C482] font-bold leading-tight">
              MASTERING THE ART <br /> OF INTERIOR ELEGANCE
            </h2>
            <p className="text-white/60 font-light text-xl leading-relaxed">
              Ajay Dahiya brings a decade of expertise in transforming raw spaces into royal sanctuaries. 
              Based in Sonipat, our reach spans across the most prestigious sectors of Gurugram and Delhi.
            </p>
            
            <div className="grid md:grid-cols-2 gap-12 pt-12">
              <div className="p-8 border border-white/10 rounded-3xl backdrop-blur-sm">
                <p className="text-[#E5C482] font-cinzel text-sm tracking-widest mb-4">HEADQUARTERS</p>
                <p className="text-white font-light">sonipat, Sonipat 131001, <br /> Haryana, India</p>
              </div>
              <div className="p-8 border border-white/10 rounded-3xl backdrop-blur-sm">
                <p className="text-[#E5C482] font-cinzel text-sm tracking-widest mb-4">ROYAL HOTLINE</p>
                <p className="text-white text-2xl font-cinzel tracking-widest">89063 22222</p>
              </div>
            </div>
          </motion.div>
        </section>

      </div>

      {/* Persistent Scroll Hint for Rotunda Background */}
      <div className="fixed bottom-12 right-12 z-20 pointer-events-none opacity-20 hidden lg:block">
        <p className="text-[10px] uppercase tracking-[0.5em] text-[#001F3F] -rotate-90 origin-right">
          Interactive Vault Background Active
        </p>
      </div>
    </section>
  );
};

export default ProjectsPage;
