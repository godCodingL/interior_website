
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, Float } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroSculpture from '../components/HeroSculpture';
import { Award, ShieldCheck, MapPin, Sparkles, MoveRight, Layers } from 'lucide-react';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="bg-[#FBFBFB] overflow-x-hidden">
      
      {/* SECTION 1: THE IMPERIAL ENTRY (HERO) */}
      <section className="h-screen w-full relative flex items-center overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0 opacity-40 lg:opacity-100"
        >
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#E5C482" />
            <Suspense fallback={null}>
              <HeroSculpture />
              <Environment preset="studio" />
            </Suspense>
            <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#001F3F" />
          </Canvas>
        </motion.div>

        <div className="container mx-auto px-6 lg:px-24 z-10">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-[#E5C482]" />
              <span className="text-sm uppercase tracking-[0.5em] text-[#E5C482] font-semibold">
                Since MMVIII • NCR Region
              </span>
            </div>
            <h1 className="text-7xl md:text-9xl font-cinzel font-black text-[#001F3F] leading-[0.9] mb-8">
              The Art <br />
              <span className="italic font-light text-[#E5C482]">Ethereal</span> <br />
              Living.
            </h1>
            <p className="text-[#001F3F]/60 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-lg">
              Ameva Infra redefines architectural boundaries, merging the timeless elegance of marble with the cutting-edge requirements of modern dynasties.
            </p>
            
            <div className="flex flex-wrap items-center gap-8">
              <button className="px-12 py-5 bg-[#001F3F] text-[#FBFBFB] font-cinzel text-xs tracking-[0.3em] rounded-full hover:bg-[#E5C482] hover:text-[#001F3F] transition-all shadow-2xl flex items-center gap-4 group">
                ENTER THE REALM
                <MoveRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <div className="flex items-center gap-3 text-[#001F3F]/40">
                <ShieldCheck size={20} className="text-[#E5C482]" />
                <span className="text-[10px] uppercase font-bold tracking-[0.3em]">RERA Registered Luxury</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Background Text */}
        <div className="absolute -bottom-10 -left-10 text-[15rem] font-cinzel font-black text-[#001F3F]/5 select-none pointer-events-none">
          AMEVA
        </div>
      </section>

      {/* SECTION 2: THE PHILOSOPHY OF SPACE */}
      <section className="py-32 lg:py-48 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 space-y-12"
          >
            <h2 className="font-cinzel text-5xl md:text-7xl text-[#001F3F] font-bold leading-tight">
              Sacred <br /> <span className="text-[#E5C482]">Geometry</span> <br /> of Design.
            </h2>
            <div className="h-px w-24 bg-[#E5C482]" />
            <p className="text-xl text-[#001F3F]/70 font-light leading-relaxed">
              At Ameva, we believe a home is not just a structure of brick and mortar. It is a canvas where light, shadow, and stone converge to create a sanctuary for the royal spirit. Every project under the guidance of **Ajay Dahiya** is treated as a bespoke masterpiece.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-2">
                <Layers className="text-[#E5C482]" size={32} />
                <h4 className="font-cinzel font-bold text-[#001F3F]">Structural Integrity</h4>
                <p className="text-sm text-[#001F3F]/50">Earthquake-resistant monolithic structures designed to last centuries.</p>
              </div>
              <div className="space-y-2">
                <Sparkles className="text-[#E5C482]" size={32} />
                <h4 className="font-cinzel font-bold text-[#001F3F]">Artisan Finishes</h4>
                <p className="text-sm text-[#001F3F]/50">Hand-picked Italian marble and gold-leaf details by master craftsmen.</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-square bg-[#001F3F] rounded-[4rem] overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury Interior" 
                className="w-full h-full object-cover opacity-70 grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F] via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12">
                <p className="font-cinzel text-white text-3xl">The Ivory Pavilion</p>
                <p className="text-[#E5C482] uppercase tracking-widest text-xs">Gurugram • Completed 2023</p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-12 -right-12 w-48 h-48 border border-[#E5C482]/20 rounded-full animate-pulse" />
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: THE CREATOR (AJAY DAHIYA SPOTLIGHT) */}
      <section className="py-32 bg-[#FBFBFB]">
        <div className="container mx-auto px-6">
          <div className="bg-[#001F3F] rounded-[5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_50px_100px_rgba(0,0,0,0.2)]">
            <div className="w-full lg:w-1/2 p-16 lg:p-24 space-y-8 flex flex-col justify-center">
              <span className="text-[#E5C482] font-cinzel text-sm tracking-[0.5em] uppercase">Master of Aesthetics</span>
              <h2 className="font-cinzel text-4xl md:text-6xl text-white font-black leading-tight">
                Ajay <br /> <span className="text-[#E5C482]">Dahiya</span>
              </h2>
              <p className="text-white/60 text-lg font-light leading-relaxed">
                With a decade of specialized expertise in high-end interior architecture, Ajay Dahiya doesn't just design rooms; he curates emotions. His philosophy of "Ethereal Minimalism" has made Ameva Homes the benchmark for luxury in Sonipat and Delhi.
              </p>
              <div className="flex gap-4">
                 <div className="px-6 py-3 rounded-full border border-[#E5C482]/20 text-[#E5C482] text-xs font-bold tracking-widest uppercase">
                   RERA Registered 🧿
                 </div>
                 <div className="px-6 py-3 rounded-full border border-white/10 text-white/50 text-xs font-bold tracking-widest uppercase">
                   Interior Visionary
                 </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative min-h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                alt="Ajay Dahiya" 
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F] to-transparent lg:opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: IMPERIAL METRICS */}
      <section className="py-32 border-b border-[#001F3F]/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Award />, val: "500+", label: "Architectural Monuments" },
              { icon: <MapPin />, val: "15+", label: "Years of Royal Legacy" },
              { icon: <ShieldCheck />, val: "100%", label: "RERA Registered Trust" },
              { icon: <Sparkles />, val: "2k+", label: "Happy Imperial Families" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-4 group"
              >
                <div className="w-16 h-16 rounded-full bg-[#E5C482]/10 flex items-center justify-center mx-auto text-[#E5C482] group-hover:bg-[#E5C482] group-hover:text-[#001F3F] transition-all duration-500">
                  {stat.icon}
                </div>
                <h3 className="font-cinzel text-4xl text-[#001F3F] font-black">{stat.val}</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#001F3F]/40 font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CALL (THE REVEAL) */}
      <section className="py-48 bg-[#001F3F] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-4xl mx-auto px-6"
        >
          <h2 className="font-cinzel text-5xl md:text-7xl text-[#E5C482] font-black mb-12 uppercase leading-tight">
            Your Sanctuary <br /> Is Ready.
          </h2>
          <p className="text-white/40 text-xl font-light mb-16 max-w-2xl mx-auto">
            Step into the Rotunda to browse our Imperial Portfolio selection. Each residence is a gateway to a new dimension of luxury.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <button className="w-full md:w-auto px-12 py-5 bg-[#E5C482] text-[#001F3F] font-cinzel text-sm tracking-[0.4em] rounded-full hover:bg-white transition-all shadow-2xl">
              EXPLORE PORTFOLIO
            </button>
            <button className="w-full md:w-auto px-12 py-5 border border-white/20 text-white font-cinzel text-sm tracking-[0.4em] rounded-full hover:bg-white/10 transition-all">
              DOWNLOAD BROCHURE
            </button>
          </div>
        </motion.div>
      </section>

      {/* FOOTER INFO (MINIMAL) */}
      <footer className="py-12 bg-[#FBFBFB] border-t border-[#001F3F]/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-[#001F3F]/40">
          <div className="font-cinzel font-black tracking-[0.5em] text-[#001F3F]">AMEVA</div>
          <div className="text-[10px] uppercase tracking-widest font-bold">
            Sonipat • Gurugram • Delhi | Office: Sonipat 131001
          </div>
          <div className="text-[10px] uppercase tracking-widest font-bold">
            © MMXXIV Ameva Infra India • RERA Registered 🧿
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
