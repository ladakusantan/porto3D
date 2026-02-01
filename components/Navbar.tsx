
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Navbar: React.FC = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 80);
  });

  const navLinks = [
    { name: 'INDEX', href: '#home' },
    { name: 'VAULT', href: '#projects' },
    { name: 'ENTITY', href: '#about' },
    { name: 'CONTACT', href: '#' }
  ];

  return (
    <motion.nav 
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-1000 ${
        isScrolled ? 'py-8' : 'py-16'
      }`}
    >
      <div className={`mx-auto max-w-[95%] md:max-w-[1300px] flex items-center justify-between px-12 transition-all duration-1000 rounded-full border border-white/5 ${
        isScrolled 
        ? 'bg-black/60 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.5)] py-5' 
        : 'bg-transparent py-8'
      }`}>
        <div className="flex items-center space-x-12">
          <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center mono text-[12px] font-black bg-white/5 group hover:border-theme/50 transition-all duration-1000 cursor-pointer">
            <span className="group-hover:scale-110 transition-transform">DV</span>
          </div>
          <span className="text-[10px] font-black tracking-[1em] uppercase opacity-20 select-none hidden lg:block border-l border-white/10 pl-12">SECURE_ID: 0x4F2A</span>
        </div>

        <div className="flex items-center space-x-20 tech-mono text-[10px] font-bold tracking-[0.5em] uppercase">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="relative text-white/20 hover:text-white transition-all duration-700 group"
            >
              {link.name}
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-theme transition-all duration-1000 group-hover:w-full rounded-full shadow-theme"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center">
          <motion.button 
            whileHover={{ scale: 1.05, letterSpacing: "0.7em", backgroundColor: "white", color: "black" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-transparent border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.5em] transition-all duration-1000 rounded-full hover:shadow-[0_0_60px_rgba(255,255,255,0.15)]"
          >
            INIT_CONN
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
