
import React, { useRef, useState, useEffect } from 'react';
import { Wallet, Target, Zap, Gift, BarChart3, ArrowDown } from 'lucide-react';
import { TextGlitch } from './Animators';
import { RuleCard, RuleCardProps } from './cards/RuleCard';

// Data Definitions
const FEATURES: Omit<RuleCardProps, 'index' | 'className'>[] = [
  {
    icon: <Target className="w-8 h-8 md:w-12 md:h-12" />,
    title: "Precision Targeting",
    description: "We analyze your on-chain DNA to serve quests you'll actually crush. No noise.",
    theme: "blue",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Zap className="w-8 h-8 md:w-12 md:h-12" />,
    title: "Instant Payouts",
    description: "Smart contracts trigger rewards the second you verify. No claiming delays.",
    theme: "yellow",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Wallet className="w-8 h-8 md:w-12 md:h-12" />,
    title: "Multi-Chain",
    description: "ETH, SOL, L2s. One profile to rule them all.",
    theme: "green",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Gift className="w-8 h-8 md:w-12 md:h-12" />,
    title: "Alpha Access",
    description: "Get whitelisted for the hottest mints before the public hears about them.",
    theme: "pink",
    image: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <BarChart3 className="w-8 h-8 md:w-12 md:h-12" />,
    title: "Live Analytics",
    description: "Track your wallet performance in real-time with pro-grade tools.",
    theme: "white",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
  }
];

export const FeatureSection: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(300);

  // Calculate the total width of the horizontal content to determine max translation
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      // Card sizing: Mobile 85vw + 5vw gap, Desktop 60vw + 4vw gap
      const cardWidth = isMobile ? 85 : 60;
      const gap = isMobile ? 5 : 4;
      const paddingLeft = 10; // Matches pl-[10vw]
      
      // Total width of all cards + gaps + initial padding
      const totalContentWidth = (FEATURES.length * (cardWidth + gap)) + paddingLeft;
      
      // We only need to scroll until the last card is visible in the viewport.
      // Max Translate = Total Width - 1 Viewport Width + Buffer
      const calculatedMax = totalContentWidth - 100 + 5;
      
      setMaxTranslate(Math.max(0, calculatedMax));
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Run immediately
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Track vertical scroll relative to the section's height to drive horizontal animation
  useEffect(() => {
    const handleScroll = () => {
      if (!targetRef.current || !stickyRef.current) return;

      const target = targetRef.current;
      const sticky = stickyRef.current;
      
      const targetRect = target.getBoundingClientRect();
      const stickyRect = sticky.getBoundingClientRect();
      
      // The "scrollable distance" is the difference between the total tall container and the sticky view
      const scrollDistance = targetRect.height - stickyRect.height;
      
      // Normalize scrollTop: 0 when section starts sticking, increases as we scroll down
      const scrollTop = -targetRect.top;
      
      let progress = scrollTop / scrollDistance;
      progress = Math.min(Math.max(progress, 0), 1); // Clamp between 0 and 1
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const translateX = -(scrollProgress * maxTranslate);

  return (
    // Section height (400vh) defines how long the scroll interaction lasts
    <section ref={targetRef} className="relative h-[400vh] bg-neo-black">
      
      {/* Sticky viewport container */}
      <div ref={stickyRef} className="sticky top-0 h-[100vh] h-[100dvh] flex flex-col overflow-hidden">
        
        {/* Fixed Header: High z-index and solid gradient ensures visibility over scrolling cards */}
        <div className="absolute top-0 left-0 w-full z-40 px-6 pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-neo-black from-30% via-neo-black/90 to-transparent pointer-events-none flex items-start">
            <div className="max-w-screen-2xl mx-auto w-full flex flex-col md:flex-row items-start justify-between gap-4">
                <h2 className="text-5xl md:text-7xl font-black uppercase leading-none text-white drop-shadow-[4px_4px_0px_#000]">
                  Why <span className="text-neo-green"><TextGlitch text="We Rule" /></span>
                </h2>
                
                {/* Scroll Indicator - Visible on Mobile now */}
                <div className="flex items-center gap-2 md:gap-3 bg-neo-pink border-2 md:border-4 border-neo-black p-2 md:p-3 rotate-2 shadow-neo animate-pulse pointer-events-auto">
                    <p className="text-xs md:text-lg font-mono font-bold text-neo-black">
                      SCROLL DOWN
                    </p>
                    <ArrowDown className="w-4 h-4 md:w-6 md:h-6 text-neo-black" />
                </div>
            </div>
        </div>

        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
             style={{
               backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
               backgroundSize: '40px 40px'
             }}>
        </div>

        {/* Horizontal Scroll Track */}
        <div className="flex items-center h-full pl-[10vw] pt-20 md:pt-24 will-change-transform" 
             style={{ transform: `translateX(${translateX}vw)` }}>
            <div className="flex gap-[5vw] md:gap-[4vw]">
                {FEATURES.map((feature, i) => (
                    <RuleCard 
                      key={i}
                      index={i}
                      {...feature}
                      className="w-[85vw] md:w-[60vw] h-[60vh] md:h-[65vh] flex-shrink-0"
                    />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};
