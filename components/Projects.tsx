
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { PROJECTS } from '../constants';
import AnggelicScene from './AnggelicScene';

const TypingText: React.FC<{ text: string; active: boolean }> = ({ text, active }) => {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    if (!active) {
      setDisplayedText("");
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayedText(text.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 10);
    return () => clearInterval(interval);
  }, [active, text]);

  return (
    <p className="tech-mono text-[9px] md:text-[11px] text-white/50 leading-relaxed font-light min-h-[4.5em] border-l border-white/10 pl-6 transition-colors duration-1000 group-hover:text-white/80">
      {displayedText}
      {active && <span className="inline-block w-1 h-3 bg-theme ml-2 animate-pulse shadow-theme"></span>}
    </p>
  );
};

const MonolithProjectCard: React.FC<{ 
  project: any; 
  index: number; 
  progress: any; 
  total: number;
  mouseX: any;
  mouseY: any;
}> = ({ project, index, progress, total, mouseX, mouseY }) => {
  const step = 1 / total;
  const start = index * step;
  const end = (index + 1) * step;

  const localInput = [
    start - step * 0.5,
    start, 
    start + step * 0.5,
    end,
    end + step * 0.5
  ];

  const yBase = useTransform(progress, localInput, [1600, 800, 0, -800, -1600]);
  const opacity = useTransform(progress, localInput, [0, 0.1, 1, 0.1, 0]);
  const scale = useTransform(progress, localInput, [0.7, 0.85, 1.0, 0.85, 0.7]);
  const rotateX = useTransform(progress, localInput, [20, 10, 0, -10, -20]);

  const sY = useSpring(yBase, { stiffness: 60, damping: 30 });
  const sScale = useSpring(scale, { stiffness: 60, damping: 30 });

  const [isFocused, setIsFocused] = useState(false);
  const tX = useMotionValue(0);
  const tY = useMotionValue(0);
  const springTX = useSpring(tX, { stiffness: 100, damping: 50 });
  const springTY = useSpring(tY, { stiffness: 100, damping: 50 });

  const mouseRotateX = useTransform(springTY, [-0.5, 0.5], [12, -12]);
  const mouseRotateY = useTransform(springTX, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    const unsub = progress.on("change", (latest: number) => {
      const active = latest >= start + step * 0.1 && latest <= start + step * 0.9;
      if (active !== isFocused) setIsFocused(active);
    });
    const unsubX = mouseX.on("change", (v: number) => { if (isFocused) tX.set(v); });
    const unsubY = mouseY.on("change", (v: number) => { if (isFocused) tY.set(v); });
    return () => { unsub(); unsubX(); unsubY(); };
  }, [progress, isFocused, start, step]);

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        x: '-50%',
        y: sY,
        rotateY: mouseRotateY,
        rotateX: useTransform(rotateX, (v) => v + mouseRotateX.get()),
        scale: sScale,
        opacity,
        zIndex: isFocused ? 50 : 10
      }}
      className="w-[300px] md:w-[500px] h-[550px] md:h-[720px] preserve-3d group/card"
    >
      <div className={`relative w-full h-full preserve-3d transition-all duration-1000 ${isFocused ? 'scale-105' : 'scale-90 grayscale opacity-40 blur-[4px]'}`}>
        
        {/* Border Beam Effect */}
        <div className={`absolute inset-0 rounded-[40px] md:rounded-[50px] p-[1px] overflow-hidden transition-opacity duration-1000 ${isFocused ? 'opacity-100' : 'opacity-0'}`}>
           <div className="border-beam-path" />
        </div>

        {/* Soft XL Shadow & Glow */}
        <div className={`absolute inset-0 bg-theme/10 rounded-[40px] md:rounded-[50px] blur-[100px] transition-all duration-1000 ${isFocused ? 'opacity-30 scale-110 translate-y-20' : 'opacity-0 scale-90'}`} />

        {/* Card Body - Glass Panel */}
        <div className={`absolute inset-0 glass-panel rounded-[40px] md:rounded-[50px] p-10 md:p-14 flex flex-col transition-all duration-1000 relative overflow-hidden ${
          isFocused 
          ? 'border-white/10 bg-black/85 shadow-[0_120px_200px_-60px_rgba(0,0,0,1)] translate-z-[120px]' 
          : 'border-white/5 shadow-none'
        }`} style={{ transform: 'translateZ(100px)' }}>
          
          <div className="relative z-30 flex flex-col h-full">
            <div className="space-y-4 md:space-y-6">
              <div className="tech-mono text-[9px] uppercase tracking-[1.2em] text-theme/60 font-black flex items-center gap-4">
                <motion.span 
                  animate={isFocused ? { scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] } : {}}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-theme shadow-theme"
                ></motion.span>
                OBJECT_{index + 1}
              </div>
              <h3 className="tech-mono text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.7] text-white">
                {project.title.split(' ')[0]}<br/>
                <span className="text-white/10 group-hover/card:text-white/40 transition-all duration-1000">{project.title.split(' ').slice(1).join(' ')}</span>
              </h3>
            </div>

            <div className="mt-8 md:mt-10">
              <TypingText text={project.description} active={isFocused} />
            </div>

            <div className="mt-auto space-y-10 md:space-y-12">
              <div className="aspect-video rounded-3xl border border-white/5 relative bg-black/60 overflow-hidden group-hover/card:border-theme/20 transition-all duration-1000">
                 <img src={project.image} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover/card:opacity-40 transition-opacity duration-1000 grayscale group-hover/card:grayscale-0" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[85%] h-[85%] border-[0.5px] border-white/10 relative">
                       <motion.div 
                         animate={{ top: ["0%", "100%", "0%"] }}
                         transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                         className="absolute inset-x-0 h-[1px] bg-theme/30 shadow-theme"
                       />
                    </div>
                 </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="flex flex-wrap gap-2.5 max-w-[60%]">
                  {project.tags.map((tag: string) => (
                    <span key={tag} className="tech-mono text-[7px] md:text-[8px] text-white/30 border border-white/10 px-4 py-2 rounded-full uppercase bg-white/5 hover:text-white hover:border-theme/30 transition-all cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px var(--theme-glow)" }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 md:px-12 md:py-6 bg-theme text-black tech-mono text-[10px] md:text-[11px] font-black uppercase tracking-[0.6em] transition-all duration-1000 rounded-full ${isFocused ? 'opacity-100 shadow-theme' : 'opacity-0 pointer-events-none'}`}
                >
                  DECRYPT
                </motion.button>
              </div>
            </div>
          </div>
          
          {/* Subtle Scanline Overlay on Card */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px]" />
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [sProgress, setSProgress] = useState(0);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", setSProgress);
    return () => unsub();
  }, [scrollYProgress]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set((e.clientX / window.innerWidth) - 0.5);
    mouseY.set((e.clientY / window.innerHeight) - 0.5);
  };

  return (
    <section 
      ref={targetRef} 
      id="projects" 
      onMouseMove={handleMouseMove}
      className="relative bg-[#010101] h-[900vh] w-full"
    >
      <AnggelicScene scrollProgress={sProgress} />

      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        <motion.div 
          style={{ 
            opacity: useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0.06, 0.06, 0]),
            scale: useTransform(scrollYProgress, [0, 0.5], [0.98, 1.15])
          }}
          className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none"
        >
          <h1 className="tech-mono text-[24vw] font-black tracking-tighter uppercase text-white leading-none opacity-[0.02]">
            PROTOCOLS
          </h1>
        </motion.div>

        <motion.div 
          style={{ 
            opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [1, 0.1, 0.1, 1]),
            y: useTransform(scrollYProgress, [0, 0.1], [0, -50])
          }}
          className="relative z-10 text-center pointer-events-none mb-[15vh] transition-all duration-1000"
        >
          <div className="flex items-center justify-center gap-12 mb-10">
            <div className="h-[1px] w-32 bg-white/10"></div>
            <span className="tech-mono text-[10px] tracking-[1.5em] uppercase text-theme/60 font-black">ENCRYPTED_VAULT_STREAM</span>
            <div className="h-[1px] w-32 bg-white/10"></div>
          </div>
          <h2 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-[0.7] uppercase tech-mono text-white">
            ELITE<br />
            <span className="text-white/5">DEPLOYMENTS</span>
          </h2>
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center preserve-3d z-20">
          {PROJECTS.map((project, idx) => (
            <MonolithProjectCard 
              key={project.id} 
              project={project} 
              index={idx} 
              progress={scrollYProgress}
              total={PROJECTS.length}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
        </div>

        {/* Dynamic Scroll Indicator */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 h-[40vh] w-[1px] bg-white/5 flex flex-col items-center">
           <div className="absolute top-0 -left-6 text-[8px] mono text-white/20 uppercase -rotate-90 origin-bottom-left tracking-[1.5em] whitespace-nowrap font-black">UPLINK_SYNC</div>
           <motion.div 
             style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
             className="w-full bg-theme shadow-theme relative"
           >
              <div className="absolute bottom-0 -right-6 w-12 h-[1px] bg-theme shadow-theme"></div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
