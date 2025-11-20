import React from 'react';
import { ECOSYSTEM_LOGOS } from '../constants';
import { Marquee } from './Marquee';
import { Reveal } from './Animators';

export const Ecosystem: React.FC = () => {
  return (
    <div className="w-full py-16 bg-white border-y-8 border-neo-black">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Simple Centered Header */}
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-neo-black mb-2">
              The Ecosystem
            </h2>
            <div className="inline-block bg-neo-black text-white px-3 py-1 font-mono font-bold text-base transform -rotate-2">
              25+ INTEGRATIONS & COUNTING
            </div>
          </div>
        </Reveal>

        {/* Clean Marquee Strips - Slowed down via speed prop */}
        <div className="space-y-0 border-4 border-neo-black shadow-neo-lg bg-neo-black">
          <Reveal delay={0.1} width="100%">
             <Marquee 
                items={ECOSYSTEM_LOGOS.slice(0, 10)} 
                direction="left" 
                className="!bg-neo-black !text-white !border-none py-5"
                speed={50} 
             />
          </Reveal>
          <div className="h-1 w-full bg-white/20"></div>
          <Reveal delay={0.2} width="100%">
             <Marquee 
                items={ECOSYSTEM_LOGOS.slice(10, 20)} 
                direction="right" 
                className="!bg-neo-black !text-neo-green !border-none py-5"
                speed={50}
             />
          </Reveal>
        </div>

      </div>
    </div>
  );
};