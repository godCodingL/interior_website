
import React, { Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Text, PerspectiveCamera } from '@react-three/drei';
import { Phone, Mail, MapPin, Send, Instagram, Linkedin, Twitter, Crown, CheckCircle } from 'lucide-react';

const ContactScene = ({ isSubmitting }: { isSubmitting: boolean }) => (
  <Canvas dpr={[1, 2]}>
    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
    <Suspense fallback={null}>
      <Float speed={isSubmitting ? 10 : 3} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[2, 1, 0]} rotation={[0.5, 0.5, 0.5]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#E5C482" wireframe />
        </mesh>
      </Float>
      
      {/* Animated Bird Figure (Simulated via liquid sphere) */}
      <Float speed={4} floatIntensity={2}>
        <mesh position={[-3, -1, -2]}>
          <sphereGeometry args={[2, 64, 64]} />
          <MeshDistortMaterial 
            color="#001F3F" 
            distort={0.4} 
            speed={isSubmitting ? 5 : 2} 
            roughness={0}
            metalness={1}
          />
        </mesh>
      </Float>

      <Environment preset="night" />
    </Suspense>
    <ambientLight intensity={0.5} />
  </Canvas>
);

const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate Royal Dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFB] pt-40 pb-20 relative overflow-hidden">
      {/* Background 3D Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <ContactScene isSubmitting={isSubmitting} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          
          <div className="w-full lg:w-1/3 space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#E5C482] uppercase tracking-[0.8em] text-[10px] block mb-4">The Royal Connect</span>
              <h1 className="font-cinzel text-7xl md:text-8xl text-[#001F3F] font-black leading-tight tracking-tighter">
                SAY <br /> <span className="italic font-light">Hello</span>
              </h1>
              <div className="w-20 h-px bg-[#E5C482] mt-8" />
            </motion.div>

            <div className="space-y-10">
              {[
                { icon: <Phone size={22} />, label: "Call the Palace", value: "+91 123 456 7890" },
                { icon: <Mail size={22} />, label: "Imperial Email", value: "concierge@amevainfra.com" },
                { icon: <MapPin size={22} />, label: "The Kingdom", value: "Level 42, Sky Tower, Gurugram" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-8 group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full border border-[#E5C482]/30 flex items-center justify-center text-[#E5C482] group-hover:bg-[#E5C482] group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-[#E5C482]/30">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#001F3F]/40 font-bold mb-1">{item.label}</p>
                    <p className="text-[#001F3F] font-medium text-lg">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-8 pt-4">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#"
                  whileHover={{ y: -5, scale: 1.2 }}
                  className="text-[#001F3F]/30 hover:text-[#E5C482] transition-all"
                >
                  <Icon size={28} />
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full lg:w-2/3"
          >
            <div className="glass-card p-12 md:p-16 rounded-[4rem] shadow-[0_100px_150px_rgba(0,0,0,0.05)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#E5C482] to-transparent" />
              
              <AnimatePresence mode="wait">
                {!isSent ? (
                  <motion.form 
                    key="form"
                    exit={{ opacity: 0, y: -20 }}
                    className="grid md:grid-cols-2 gap-12" 
                    onSubmit={handleSubmit}
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.4em] text-[#E5C482] font-bold">Imperial Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-transparent border-b-2 border-[#001F3F]/10 py-5 outline-none focus:border-[#E5C482] transition-all font-light text-xl text-[#001F3F]"
                        placeholder="Ex. Majesty Alexander"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.4em] text-[#E5C482] font-bold">Contact Channel</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-transparent border-b-2 border-[#001F3F]/10 py-5 outline-none focus:border-[#E5C482] transition-all font-light text-xl text-[#001F3F]"
                        placeholder="royal@crown.com"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.4em] text-[#E5C482] font-bold">The Royal Scroll (Message)</label>
                      <textarea 
                        required
                        rows={4}
                        className="w-full bg-transparent border-b-2 border-[#001F3F]/10 py-5 outline-none focus:border-[#E5C482] transition-all font-light text-xl text-[#001F3F] resize-none"
                        placeholder="Share your architectural dreams with us..."
                      />
                    </div>

                    <div className="md:col-span-2 flex justify-center pt-8">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={isSubmitting}
                        className={`px-16 py-6 bg-[#001F3F] text-white font-cinzel rounded-full flex items-center justify-center gap-6 group overflow-hidden relative shadow-2xl transition-all ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
                      >
                        <span className="relative z-10 tracking-[0.5em] text-sm uppercase">
                          {isSubmitting ? 'Dispatching Message...' : 'Dispatch Royal Message'}
                        </span>
                        {!isSubmitting && <Send size={20} className="relative z-10 group-hover:translate-x-3 group-hover:-translate-y-3 transition-transform duration-500" />}
                        
                        {/* Liquid Background Fill */}
                        <motion.div 
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "0%" }}
                          className="absolute inset-0 bg-[#E5C482]/20"
                        />
                      </motion.button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center space-y-8"
                  >
                    <div className="w-24 h-24 rounded-full bg-[#E5C482]/10 flex items-center justify-center text-[#E5C482]">
                      <CheckCircle size={64} strokeWidth={1} />
                    </div>
                    <h2 className="font-cinzel text-4xl text-[#001F3F] font-bold">Message Dispatched</h2>
                    <p className="text-[#001F3F]/60 font-light max-w-md">
                      Your royal inquiry has been carried to our advisors. <br /> Expect a response within one lunar cycle.
                    </p>
                    <button 
                      onClick={() => setIsSent(false)}
                      className="text-[#E5C482] font-cinzel text-sm tracking-widest border-b border-[#E5C482]"
                    >
                      SEND ANOTHER SCROLL
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Background Ornaments */}
      <div className="absolute top-20 right-20 opacity-5 pointer-events-none">
        <Crown size={400} className="text-[#001F3F]" />
      </div>
    </div>
  );
};

export default ContactPage;
