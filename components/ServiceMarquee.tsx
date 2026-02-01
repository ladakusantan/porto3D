
import React from 'react';
import { SERVICES } from '../constants';
import * as LucideIcons from 'lucide-react';

const ServiceMarquee: React.FC = () => {
  return (
    <div className="w-full py-16 md:py-24 bg-[#050505] border-y border-white/5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            {SERVICES.map((service, index) => {
              const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Shield;
              return (
                <div key={index} className="flex items-center mx-12 md:mx-20 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-none border border-white/5 bg-white/2 mr-8 group-hover:border-theme/30 transition-all duration-500">
                    <IconComponent className="w-5 h-5 text-theme/40 group-hover:text-theme transition-colors duration-500" />
                  </div>
                  <span className="text-2xl md:text-3xl font-black tracking-tight text-white/80 group-hover:text-white uppercase tech-mono transition-all duration-500">
                    {service.label}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceMarquee;
