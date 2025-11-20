
import React from 'react';
import { NeoCard } from '../ui/card';
import { cn } from '../../lib/utils';

export interface RuleCardProps {
  index: number;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  theme?: 'blue' | 'yellow' | 'green' | 'pink' | 'white';
  className?: string;
}

export const RuleCard: React.FC<RuleCardProps> = ({ 
  index, 
  title, 
  description, 
  image, 
  icon, 
  theme = 'white',
  className
}) => {
  
  const themeStyles = {
    blue: { bg: "bg-neo-blue", text: "text-neo-black" },
    yellow: { bg: "bg-neo-yellow", text: "text-neo-black" },
    green: { bg: "bg-neo-green", text: "text-neo-black" },
    // Changed pink to text-neo-black as requested
    pink: { bg: "bg-neo-pink", text: "text-neo-black" }, 
    white: { bg: "bg-white", text: "text-neo-black" },
  }[theme];

  return (
    <NeoCard 
        shadowSize="lg" 
        hoverEffect="none"
        className={cn(
            "flex-col md:flex-row border-4 md:border-8 z-10", 
            themeStyles.bg, 
            className
        )}
    >
        {/* Image Half */}
        <div className="relative w-full md:w-1/2 h-2/5 md:h-full overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-neo-black group-hover:border-r-8 transition-all">
            <img 
                src={image} 
                alt={title} 
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-neo-black/30 group-hover:bg-transparent transition-colors mix-blend-multiply"></div>
            
            {/* Glitch Overlay on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none bg-[url('https://media.giphy.com/media/oEiCX7F3cM9QA/giphy.gif')] bg-cover mix-blend-overlay transition-opacity"></div>

            {/* Number Badge */}
            <div className="absolute top-0 left-0 bg-neo-black text-white px-4 py-3 font-mono font-bold text-xl z-10 border-b-4 border-r-4 border-white">
                0{index + 1}
            </div>
        </div>

        {/* Text Half */}
        <div className={cn("w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center relative", themeStyles.text)}>
            {/* Icon */}
            <div className="mb-4 md:mb-8 w-16 h-16 md:w-20 md:h-20 border-4 border-neo-black bg-white text-neo-black flex items-center justify-center shadow-neo group-hover:shadow-neo-lg group-hover:-translate-y-1 transition-all duration-300">
                {icon}
            </div>
            
            <h3 className="text-3xl md:text-5xl font-black uppercase leading-[0.9] mb-4 break-words drop-shadow-sm">
                {title}
            </h3>
            
            <p className="text-base md:text-xl font-mono font-bold opacity-90 leading-snug max-w-md">
                {description}
            </p>

            {/* Decoration Dots */}
            <div className="absolute bottom-4 right-4 opacity-50">
               <div className="flex gap-1">
                  {[...Array(3)].map((_, idx) => (
                     <div key={idx} className="w-2 h-2 bg-current rounded-full"></div>
                  ))}
               </div>
            </div>
        </div>
    </NeoCard>
  );
};
