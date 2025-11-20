import React from 'react';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  className?: string;
  speed?: number; // Duration in seconds
}

export const Marquee: React.FC<MarqueeProps> = ({ 
  items, 
  direction = 'left', 
  className = '', 
  speed = 30 
}) => {
  const animationClass = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';
  
  // Default styles that can be overridden by className if !important is used or just appended
  const defaultStyles = "bg-neo-yellow border-y-2 border-neo-black text-neo-black";
  
  return (
    <div className={`w-full overflow-hidden py-3 ${className.includes('bg-') ? '' : defaultStyles} ${className}`}>
       <div className="marquee-container">
          {/* We render the content twice to ensure seamless looping, repeated multiple times to fill width */}
          <div 
            className={`marquee-content ${animationClass} flex gap-8 font-mono font-bold text-base md:text-xl uppercase tracking-widest`}
            style={{ animationDuration: `${speed}s` }}
          >
            {items.map((item, i) => <span key={`a-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
            {items.map((item, i) => <span key={`b-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
            {items.map((item, i) => <span key={`c-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
            {items.map((item, i) => <span key={`d-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
          </div>
          
          {/* Duplicate for the loop effect */}
          <div 
            className={`marquee-content ${animationClass} flex gap-8 font-mono font-bold text-base md:text-xl uppercase tracking-widest`}
            style={{ animationDuration: `${speed}s` }}
          >
            {items.map((item, i) => <span key={`a-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
            {items.map((item, i) => <span key={`b-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
            {items.map((item, i) => <span key={`c-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
            {items.map((item, i) => <span key={`d-${i}`} className="mx-6 flex items-center whitespace-nowrap">✦ {item}</span>)}
          </div>
       </div>
    </div>
  );
};