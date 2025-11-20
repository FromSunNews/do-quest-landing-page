import React, { useEffect, useState } from 'react';

/**
 * A progress bar attached to the top of the viewport indicating scroll percentage.
 */
export const ScrollProgress: React.FC = () => {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    const update = () => {
      const scroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setWidth((scroll / height) * 100);
    }
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 h-3 bg-neo-pink z-[100] transition-all duration-75 ease-out border-b-4 border-neo-black" 
      style={{ width: `${width}%` }} 
    />
  );
};

/**
 * Decorative jagged divider for section transitions.
 */
export const JaggedDivider: React.FC<{ inverted?: boolean, color?: string }> = ({ 
  inverted = false, 
  color = "#FFFDF5" 
}) => (
  <div className="w-full h-12 md:h-16 bg-transparent relative z-20 -mt-1">
    <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 10">
      <polygon 
        points="0,0 5,10 10,0 15,10 20,0 25,10 30,0 35,10 40,0 45,10 50,0 55,10 60,0 65,10 70,0 75,10 80,0 85,10 90,0 95,10 100,0 100,10 0,10" 
        fill={inverted ? "#050505" : color} 
      />
    </svg>
  </div>
);

/**
 * Inverted jagged divider for top of sections.
 */
export const JaggedDividerTop: React.FC<{ color?: string }> = ({ color = "#050505" }) => (
   <div className="w-full h-12 md:h-16 relative z-20 -mb-1 rotate-180">
     <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 10">
       <polygon 
         points="0,0 5,10 10,0 15,10 20,0 25,10 30,0 35,10 40,0 45,10 50,0 55,10 60,0 65,10 70,0 75,10 80,0 85,10 90,0 95,10 100,0 100,10 0,10" 
         fill={color} 
       />
     </svg>
   </div>
);