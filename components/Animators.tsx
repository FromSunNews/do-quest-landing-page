import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Reveal: React.FC<RevealProps> = ({ 
  children, 
  width = "100%", 
  delay = 0, 
  className = "",
  direction = 'up'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up': return 'translateY(75px)';
        case 'down': return 'translateY(-75px)';
        case 'left': return 'translateX(75px)';
        case 'right': return 'translateX(-75px)';
        default: return 'translateY(75px)';
      }
    }
    return 'translate(0)';
  };

  return (
    <div ref={ref} style={{ width }} className={`relative ${className}`}>
      <div
        style={{
          transform: getTransform(),
          opacity: isVisible ? 1 : 0,
          transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${delay}s`
        }}
      >
        {children}
      </div>
    </div>
  );
};

interface CountUpProps {
  end: string;
  duration?: number;
}

export const CountUp: React.FC<CountUpProps> = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const numericValue = parseFloat(end.replace(/[^0-9.]/g, ''));
  const suffix = end.replace(/[0-9.]/g, '');
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const ease = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(numericValue * ease);

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, numericValue, duration]);

  const formattedCount = end.includes('.') 
    ? count.toFixed(1) 
    : Math.floor(count).toString();

  return <span ref={ref}>{formattedCount}{suffix}</span>;
};

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number; // Negative for reverse direction
  className?: string;
}

export const Parallax: React.FC<ParallaxProps> = ({ children, speed = 10, className = '' }) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      // Calculate based on window position, simple parallax
      const scrollProgress = window.pageYOffset;
      setOffset(scrollProgress * (speed * 0.05));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ transform: `translateY(${offset}px)` }}>
      {children}
    </div>
  );
};

interface TextGlitchProps {
  text: string;
  className?: string;
  trigger?: 'hover' | 'mount';
}

export const TextGlitch: React.FC<TextGlitchProps> = ({ text, className = '', trigger = 'hover' }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+<>[]{}';
  const timeoutRef = useRef<any>(null);

  const scramble = () => {
    let iterations = 0;
    if (timeoutRef.current) clearInterval(timeoutRef.current);

    timeoutRef.current = setInterval(() => {
      setDisplayText(
        text.split('')
          .map((letter, index) => {
            if (index < iterations) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iterations >= text.length) {
        clearInterval(timeoutRef.current);
      }
      iterations += 1 / 2; // Speed of deciphering
    }, 30);
  };

  useEffect(() => {
    if (trigger === 'mount') {
      scramble();
    }
  }, []);

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      scramble();
    }
    setIsHovering(true);
  };

  return (
    <span 
      className={`inline-block ${className}`} 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovering(false)}
    >
      {displayText}
    </span>
  );
};