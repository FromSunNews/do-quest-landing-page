
import React from 'react';
import { cn } from '../../lib/utils';

/**
 * NeoCard Primitives
 * A composable set of components to build Neo-Brutalist cards.
 */

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: 'lift' | 'none';
  borderColor?: string;
  shadowSize?: 'sm' | 'md' | 'lg';
}

export const NeoCard = React.forwardRef<HTMLDivElement, NeoCardProps>(({ 
  className, 
  hoverEffect = 'lift',
  shadowSize = 'md',
  children,
  ...props 
}, ref) => {
  const shadowClass = {
    sm: 'shadow-neo-sm',
    md: 'shadow-neo',
    lg: 'shadow-[12px_12px_0px_0px_#111]'
  }[shadowSize];

  const hoverClass = hoverEffect === 'lift' 
    ? `hover:${shadowSize === 'lg' ? 'shadow-neo' : 'shadow-neo-lg'} hover:-translate-y-1` 
    : '';

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex bg-white border-4 border-neo-black overflow-hidden transition-all duration-300 group",
        shadowClass,
        hoverClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
NeoCard.displayName = "NeoCard";

export const NeoCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 p-5", className)} {...props}>
    {children}
  </div>
));
NeoCardHeader.displayName = "NeoCardHeader";

export const NeoCardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, children, ...props }, ref) => (
  <h3 ref={ref} className={cn("font-black leading-none tracking-tight", className)} {...props}>
    {children}
  </h3>
));
NeoCardTitle.displayName = "NeoCardTitle";

export const NeoCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("p-5 pt-0 flex-grow relative z-10", className)} {...props}>
    {children}
  </div>
));
NeoCardContent.displayName = "NeoCardContent";

export const NeoCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("p-5 pt-0 flex items-center mt-auto", className)} {...props}>
    {children}
  </div>
));
NeoCardFooter.displayName = "NeoCardFooter";

export const NeoCardImage = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { src: string, alt: string }>(({ className, src, alt, ...props }, ref) => (
  <div ref={ref} className={cn("relative w-full overflow-hidden border-b-4 border-neo-black", className)} {...props}>
     <div className="absolute inset-0 bg-neo-purple opacity-20 group-hover:opacity-0 transition-opacity z-10 mix-blend-multiply pointer-events-none"></div>
     <img 
       src={src} 
       alt={alt} 
       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
     />
  </div>
));
NeoCardImage.displayName = "NeoCardImage";
