
import React from 'react';
import { Navbar } from './components/Navbar';
import { NeoButton } from './components/NeoButton';
import { BountyCard } from './components/cards/BountyCard';
import { FeatureSection } from './components/FeatureSection';
import { Marquee } from './components/Marquee';
import { Testimonials } from './components/Testimonials';
import { Ecosystem } from './components/Ecosystem';
import { CustomCursor } from './components/CustomCursor';
import { Reveal, CountUp, Parallax, TextGlitch } from './components/Animators';
import { ScrollProgress, JaggedDivider, JaggedDividerTop } from './components/Layout';
import { QUESTS, STATS } from './constants';
import { ArrowUpRight, Star } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-neo-bg text-neo-black font-sans selection:bg-neo-pink selection:text-white">
      <div className="noise-bg"></div>
      
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-28 pb-32 md:pt-48 md:pb-64 px-4 border-b-8 border-neo-black bg-neo-bg bg-dots [background-size:32px_32px] overflow-hidden">
        {/* Background Elements */}
        <Parallax speed={-15} className="absolute top-20 right-[10%] z-0 hidden md:block">
            <div className="w-64 h-64 bg-neo-purple border-8 border-neo-black shadow-neo-xl rotate-12 hover:rotate-45 transition-transform duration-700"></div>
        </Parallax>
        <Parallax speed={20} className="absolute bottom-40 left-[5%] z-0 hidden md:block">
            <div className="w-48 h-48 bg-neo-green border-8 border-neo-black rounded-full shadow-neo-xl hover:scale-110 transition-transform duration-500"></div>
        </Parallax>
        <Parallax speed={5} className="absolute top-1/3 left-[15%] z-0">
            <Star className="w-20 h-20 fill-neo-yellow text-neo-black stroke-[3px] animate-spin-slow" />
        </Parallax>

        {/* Hero Content */}
        <div className="max-w-screen-2xl mx-auto relative z-10 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-4 mb-8 px-6 py-3 bg-neo-black text-white border-2 border-neo-pink shadow-neo transform -rotate-2 hover:rotate-0 transition-transform duration-300 cursor-pointer">
              <span className="w-2 h-2 bg-neo-pink rounded-full animate-pulse"></span>
              <span className="font-mono font-bold text-base md:text-lg tracking-widest">PROTOCOL V2.0 LIVE</span>
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter mb-10 uppercase mix-blend-hard-light">
              Hunt.<br/>
              Earn.<br/>
              <span className="text-neo-pink">
                <TextGlitch text="Dominate." trigger="hover" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-xl md:text-3xl font-mono mb-14 max-w-4xl mx-auto leading-tight font-bold bg-white/80 backdrop-blur-sm p-4 border-2 border-neo-black shadow-neo-sm inline-block rotate-1 hover:rotate-0 transition-transform">
              Stop farming dust. Start earning real yield. <br/>
              The most <span className="bg-neo-yellow px-2">brutal</span> questing platform on-chain.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <NeoButton variant="primary" icon className="w-full md:w-auto text-xl px-10 py-5">
                START HUNTING
              </NeoButton>
              <NeoButton variant="black" className="w-full md:w-auto text-xl px-10 py-5">
                LEADERBOARD
              </NeoButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE BAR */}
      <div className="relative z-30 -mt-16 md:-mt-24 rotate-2 scale-110 border-y-8 border-neo-black bg-neo-yellow shadow-neo-lg hover:rotate-0 transition-transform duration-500">
        <Marquee items={["GET RICH OR DIE TRYING", "HIGH YIELD", "ALPHA", "WAGMI", "NO RUGS", "VERIFIED"]} direction="left" />
      </div>

      {/* STATS SECTION */}
      <section className="py-32 md:py-40 bg-white relative z-10">
        <div className="max-w-screen-2xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          {STATS.map((stat, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className="text-center p-10 border-4 border-neo-black shadow-neo-lg bg-neo-bg hover:bg-neo-green transition-all duration-300 hover:scale-105 hover:-rotate-1 cursor-crosshair">
                <h2 className="text-6xl md:text-7xl font-black mb-3 tracking-tighter">
                  <CountUp end={stat.value} />
                </h2>
                <p className="font-mono text-lg md:text-xl font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      
      <JaggedDividerTop color="#050505" />

      {/* FEATURE SECTION (Horizontal Scroll) */}
      <FeatureSection />

      <JaggedDivider inverted />

      {/* LIVE QUESTS SECTION */}
      <section className="py-28 md:py-40 px-4 border-t-8 border-neo-black bg-neo-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{backgroundImage: 'linear-gradient(#050505 1px, transparent 1px), linear-gradient(90deg, #050505 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
        </div>

        <div className="max-w-screen-2xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <Reveal>
              <div className="inline-block bg-neo-black p-6 shadow-neo border-2 border-transparent group hover:border-neo-yellow transition-all">
                <div className="flex items-center gap-3 mb-3 text-neo-green">
                  <div className="relative flex h-3 w-3">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neo-green opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-3 w-3 bg-neo-green"></span>
                  </div>
                  <span className="font-mono font-bold text-sm tracking-widest uppercase group-hover:text-neo-yellow transition-colors">System Live</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase leading-none text-white">
                  Active <br/>
                  <span className="text-neo-yellow"><TextGlitch text="Bounties" /></span>
                </h2>
              </div>
            </Reveal>
            
            <div className="hidden md:block">
               <NeoButton variant="outline" className="text-lg px-8 bg-white hover:bg-neo-black hover:text-white transition-colors">
                  VIEW ARCHIVE
               </NeoButton>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
            {QUESTS.map((quest, idx) => (
              <Reveal key={quest.id} delay={idx * 0.1} direction="up">
                <BountyCard quest={quest} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JaggedDividerTop />
      
      {/* TESTIMONIALS SECTION */}
      <section className="py-28 px-4 bg-white relative z-10">
        <div className="max-w-screen-2xl mx-auto">
             <Reveal>
                <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">
                    What The <span className="text-neo-purple line-through">Haters</span> <br/>
                    Degens Say
                </h2>
             </Reveal>
             <Testimonials />
        </div>
      </section>

      {/* ECOSYSTEM SECTION */}
      <section className="border-y-8 border-neo-black">
         <Ecosystem />
      </section>

      {/* CTA SECTION */}
      <section className="py-28 px-4 relative overflow-hidden bg-neo-blue border-b-8 border-neo-black">
        <Parallax speed={10} className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
           <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
        </Parallax>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Reveal>
            <div className="bg-white border-8 border-neo-black p-10 md:p-20 shadow-neo-xl rotate-1 hover:rotate-0 transition-all duration-500 group">
              <h2 className="text-4xl md:text-7xl font-black uppercase mb-10 leading-[0.9]">
                Don't Miss The<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neo-pink to-neo-purple group-hover:from-neo-yellow group-hover:to-neo-green transition-all duration-500">
                  Alpha Train
                </span>
              </h2>
              
              <div className="flex flex-col md:flex-row gap-5 max-w-2xl mx-auto">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDR_ESS" 
                  className="flex-grow px-6 py-5 border-4 border-neo-black font-mono text-xl focus:outline-none focus:bg-neo-yellow focus:-translate-y-2 transition-all bg-gray-100 placeholder:text-gray-500"
                />
                <NeoButton variant="black" className="w-full md:w-auto justify-center text-xl px-10">
                  SUBSCRIBE <ArrowUpRight className="w-6 h-6 ml-2"/>
                </NeoButton>
              </div>
              <p className="mt-6 text-base font-mono font-bold tracking-widest text-neo-black">JOIN 1.2M+ DEGENS</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neo-black text-white border-t-4 border-neo-yellow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-5">
               <div className="w-8 h-8 bg-white text-neo-black flex items-center justify-center font-black text-lg border-2 border-transparent">D</div>
               <span className="font-sans font-black text-2xl tracking-tighter uppercase">DoQuest</span>
            </div>
            <p className="font-mono text-gray-400 mb-5 text-sm">
              The decentralized incentive layer for the bold. Earn real yield, verified on-chain.
            </p>
            <div className="font-mono text-[10px] text-gray-600">
              © 2024 DoQuest Protocol.
            </div>
          </div>

          <div className="flex gap-12 flex-wrap">
            <div className="flex flex-col gap-3">
              <h4 className="font-mono font-bold text-neo-yellow mb-1 text-base">PLATFORM</h4>
              <a href="#" className="font-bold text-base hover:text-neo-green transition-colors">Quests</a>
              <a href="#" className="font-bold text-base hover:text-neo-green transition-colors">Leaderboard</a>
              <a href="#" className="font-bold text-base hover:text-neo-green transition-colors">Rewards</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-mono font-bold text-neo-yellow mb-1 text-base">SOCIAL</h4>
              <a href="#" className="font-bold text-base hover:text-neo-blue transition-colors">Twitter</a>
              <a href="#" className="font-bold text-base hover:text-neo-blue transition-colors">Discord</a>
              <a href="#" className="font-bold text-base hover:text-neo-blue transition-colors">Telegram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
