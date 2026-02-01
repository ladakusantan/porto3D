
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#030303]">
      {/* Background Animated Gradient - Slow & Calm */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.03, 0.06, 0.03],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-theme/10 via-transparent to-theme/5 blur-[160px]"
        />
      </div>

      {/* Insane but Calm Grid Shimmer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.2]">
        <motion.div 
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:100px_100px]"
        />
        <motion.div 
          animate={{ 
            x: ["-2%", "2%", "-2%"],
            y: ["-2%", "2%", "-2%"]
          }}
          transition={{ 
            duration: 60, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute inset-0 bg-[linear-gradient(to_right,var(--theme-color)03_1px,transparent_1px),linear-gradient(to_bottom,var(--theme-color)03_1px,transparent_1px)] bg-[size:200px_200px] opacity-10"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-11 flex flex-col items-start z-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <div className="flex items-center gap-6 text-theme mono text-[10px] tracking-[0.8em] uppercase font-black opacity-60">
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="h-[1px] bg-theme inline-block"
              ></motion.span>
              AUTHORIZED_OPERATOR_ACCESS_ONLY
            </div>
            
            <h1 className="text-[16vw] md:text-[15rem] font-black tight-heading uppercase tracking-tighter text-white leading-[0.65] md:leading-[0.68] drop-shadow-2xl">
              SHADOW<br />
              <span className="text-white/5 hover:text-theme/20 transition-all duration-1000 cursor-default select-none block md:inline-block">OPERATIONS</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1.5 }}
            className="max-w-4xl mt-12 md:mt-16 space-y-16"
          >
            <p className="text-xl md:text-3xl text-white/30 leading-[1.2] font-light border-l border-white/10 pl-10 tracking-tight max-w-3xl">
              Engineering <span className="text-white/80 font-medium">immutable defense protocols</span> and zero-trust architectures for the next generation of global digital sovereignty.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-20 pt-4">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 80px var(--theme-glow)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-20 py-10 bg-white text-black font-black text-[12px] uppercase tracking-[0.6em] transition-all duration-700 rounded-full shadow-2xl"
              >
                INITIATE_HANDSHAKE
              </motion.button>
              
              {/* Secondary CTA: Lower priority, delayed */}
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.2 }}
                transition={{ delay: 3.5, duration: 2.5 }}
                whileHover={{ opacity: 1, color: "var(--theme-color)", x: 8 }}
                className="text-[10px] font-bold uppercase tracking-[0.7em] transition-all duration-700 theme-transition flex items-center gap-6"
              >
                VIEW_INTEL_ARCHIVE
                <span className="w-8 h-[1px] bg-current opacity-20"></span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Editorial Status Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-24 border-t border-white/5 flex items-center justify-between px-16 mono text-[9px] text-white/20 tracking-[1em] uppercase bg-black/60 backdrop-blur-3xl overflow-hidden select-none">
        <div className="flex items-center gap-20">
          <span className="flex items-center gap-5 text-theme/60 font-black">
            <span className="w-2.5 h-2.5 rounded-full bg-theme animate-pulse shadow-theme"></span>
            LATENCY: 12ms
          </span>
          <span className="hidden xl:inline opacity-30 border-l border-white/10 pl-20">SYSTEM: STABLE</span>
        </div>
        <div className="flex items-center gap-20">
          <span className="hidden md:inline opacity-10">RSA_4096_VALIDATED</span>
          <span className="text-theme/40 font-black">GLOBAL_THREAT_LVL: LOW</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
