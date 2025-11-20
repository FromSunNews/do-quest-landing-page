import React from 'react';
import { ArrowRight } from 'lucide-react';

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'black' | 'retro';
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
  className?: string;
}

export const NeoButton: React.FC<NeoButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'lg',
  icon = false, 
  className = '',
  ...props 
}) => {
  const sizeStyles = {
    // sm kept as is for Navbar
    sm: "text-sm px-4 py-2 border-2 gap-2",
    // Reduced sizes for others
    md: "text-sm px-6 py-3 border-2 md:border-4 gap-2",
    lg: "text-lg md:text-xl px-8 py-5 border-4 gap-3"
  };

  const baseStyles = `hover-shake relative font-mono font-bold ${sizeStyles[size]} border-neo-black transition-all duration-100 flex items-center justify-center active:shadow-none active:translate-x-[4px] active:translate-y-[4px] overflow-hidden group`;
  
  const variants = {
    primary: "bg-neo-yellow hover:bg-yellow-300 shadow-neo hover:shadow-neo-lg text-neo-black",
    secondary: "bg-neo-green hover:bg-green-300 shadow-neo hover:shadow-neo-lg text-neo-black",
    danger: "bg-neo-pink text-white hover:bg-red-400 shadow-neo hover:shadow-neo-lg",
    outline: "bg-white hover:bg-gray-50 shadow-neo hover:shadow-neo-lg text-neo-black",
    black: "bg-neo-black text-white hover:bg-gray-800 shadow-neo hover:shadow-neo-lg",
    retro: "bg-gray-200 hover:bg-gray-300 shadow-neo hover:shadow-neo-lg text-neo-black"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className={`relative z-10 flex items-center whitespace-nowrap ${sizeStyles[size].split(' ').pop()}`}>
        {children}
        {icon && <ArrowRight className={`group-hover:translate-x-2 transition-transform ${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'}`} />}
      </span>
      
      {/* Hover Glitch Effect Overlay */}
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-75 mix-blend-difference pointer-events-none"></div>
    </button>
  );
};