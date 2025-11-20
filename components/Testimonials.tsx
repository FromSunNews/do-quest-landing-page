import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Reveal } from './Animators';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    // Increased gap from gap-8 to gap-16 (64px) on mobile to prevent "overlapping" visual effect
    // Added px-2 to ensure cards with negative margins don't touch screen edges
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-12 px-2 md:px-0">
      {TESTIMONIALS.map((t, i) => (
        <Reveal key={i} delay={i * 0.1} className={i % 2 === 0 ? "md:translate-y-12" : ""}>
          <div className={`
            group relative p-6 border-4 border-neo-black shadow-neo hover:shadow-neo-xl hover:-translate-y-2 transition-all duration-300
            ${t.style === 'metallic' 
              ? 'bg-gradient-to-br from-gray-100 via-gray-300 to-gray-400 text-neo-black' 
              : t.style === 'dark' 
                ? 'bg-neo-black text-white' 
                : 'bg-white text-neo-black border-dashed'
            }
          `}>
            {/* Decor Elements - Adjusted z-index and positioning */}
            <div className="absolute -top-4 -right-4 bg-neo-yellow border-2 border-neo-black p-2 shadow-[4px_4px_0px_0px_#000] z-30 rotate-12 group-hover:rotate-45 transition-transform">
                <Quote className="w-4 h-4 text-neo-black" />
            </div>

            {/* Metallic Shine Overlay */}
            {t.style === 'metallic' && (
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-shimmer bg-[length:200%_100%] z-20"></div>
            )}

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full min-h-[200px]">
                <div className="mb-6">
                    <p className={`
                        font-mono font-bold text-base md:text-lg leading-tight
                        group-hover:scale-x-110 group-hover:skew-x-[-10deg] origin-left transition-transform duration-300
                        ${t.style === 'dark' ? 'text-gray-200' : 'text-gray-800'}
                    `}>
                        "{t.quote}"
                    </p>
                </div>

                <div className="mt-auto flex items-center gap-3 pt-5 border-t-2 border-current opacity-80">
                    <div className={`w-10 h-10 border-2 border-current flex items-center justify-center font-black text-lg ${t.style === 'dark' ? 'bg-white text-neo-black' : 'bg-neo-black text-white'}`}>
                        {t.name.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-black uppercase text-xs tracking-wider">{t.name}</h4>
                        <p className="font-mono text-[10px] opacity-75">{t.role} @ {t.company}</p>
                    </div>
                </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
};