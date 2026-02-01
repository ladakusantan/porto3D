
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';

const TestimonialCard: React.FC<{ testimonial: any }> = ({ testimonial }) => {
  return (
    <div className="flex-shrink-0 w-[300px] md:w-[400px] p-8 mx-6 rounded-none glass-panel border border-white/5 flex flex-col gap-6 group hover:border-theme/30 transition-all duration-700 whitespace-normal shadow-2xl">
      <div className="flex items-center gap-5">
        <div className="relative flex-shrink-0">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name} 
            className="w-12 h-12 rounded-none grayscale group-hover:grayscale-0 transition-all duration-1000 border border-white/10 object-cover" 
          />
          <div className="absolute inset-0 bg-theme/5 mix-blend-overlay"></div>
        </div>
        <div className="min-w-0">
          <h4 className="font-black tracking-tight text-sm text-white/90 group-hover:text-white transition-colors uppercase">
            {testimonial.name}
          </h4>
          <p className="text-[9px] mono uppercase tracking-widest text-theme/40">
            {testimonial.role}
          </p>
        </div>
      </div>
      
      <div className="relative">
        <p className="text-white/40 text-sm md:text-base font-light leading-relaxed italic group-hover:text-white/70 transition-all duration-700 whitespace-normal break-words">
          "{testimonial.content}"
        </p>
      </div>
      
      <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/5">
        <div className="flex gap-1.5">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-theme/10 group-hover:bg-theme transition-colors"></div>
          ))}
        </div>
        <span className="text-[8px] mono text-white/5 tracking-[0.4em] uppercase">Auth_Validated</span>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 md:py-48 bg-[#030303] border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <span className="mono text-[10px] text-theme/40 tracking-[0.8em] uppercase font-bold theme-transition">
            Human Verification
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.85] uppercase">
            TRUSTED <br /> <span className="text-white/10 italic">INTELLIGENCE</span>
          </h2>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay: 0.5 }}
        className="relative flex flex-col gap-10"
      >
        <div className="flex animate-marquee whitespace-nowrap py-4">
          {[...Array(3)].map((_, setIdx) => (
            <div key={setIdx} className="flex">
              {TESTIMONIALS.map((testimonial) => (
                <TestimonialCard key={`${setIdx}-${testimonial.id}`} testimonial={testimonial} />
              ))}
            </div>
          ))}
        </div>

        <div className="flex animate-marquee whitespace-nowrap py-4" style={{ animationDirection: 'reverse', animationDuration: '65s' }}>
          {[...Array(3)].map((_, setIdx) => (
            <div key={setIdx} className="flex">
              {[...TESTIMONIALS].reverse().map((testimonial) => (
                <TestimonialCard key={`rev-${setIdx}-${testimonial.id}`} testimonial={testimonial} />
              ))}
            </div>
          ))}
        </div>
        
        {/* Editorial-style overlays */}
        <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none"></div>
      </motion.div>

      <div className="mt-32 container mx-auto px-6 flex justify-center">
        <motion.button 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.2 }}
          whileHover={{ opacity: 1, color: "var(--theme-color)", borderColor: "var(--theme-color)" }}
          transition={{ duration: 1 }}
          className="text-[10px] font-bold uppercase tracking-[0.5em] border border-white/10 px-12 py-5 rounded-none transition-all duration-700 bg-white/2"
        >
          Request Encrypted References
        </motion.button>
      </div>
    </section>
  );
};

export default Testimonials;
