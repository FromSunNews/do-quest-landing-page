
import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline' | 'black' | 'danger';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  className, 
  ...props 
}) => {
  const variants = {
    default: "bg-white text-neo-black",
    outline: "bg-transparent border-current text-neo-black",
    black: "bg-neo-black text-white",
    danger: "bg-neo-pink text-white"
  };

  return (
    <span 
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold border-2 border-neo-black whitespace-nowrap transition-all",
        "shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-[1px] group-hover:translate-y-[1px]",
        variants[variant],
        className
      )} 
      {...props}
    >
      {children}
    </span>
  );
};
