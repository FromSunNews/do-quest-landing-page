import React from 'react';
import { Quest } from '../types';
import { Clock, Trophy, ArrowUpRight } from 'lucide-react';

interface QuestCardProps {
  quest: Quest;
}

export const QuestCard: React.FC<QuestCardProps> = ({ quest }) => {
  // Generate stable avatar seeds based on quest id
  const avatarSeeds = [
    `hunter-${quest.id}-1`,
    `hunter-${quest.id}-2`,
    `hunter-${quest.id}-3`
  ];

  return (
    <div className="group relative flex flex-col h-full bg-white border-4 border-neo-black shadow-neo hover:shadow-neo-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden">
      
      {/* Top Image Section */}
      <div className="relative w-full h-48 shrink-0 border-b-4 border-neo-black overflow-hidden">
        <div className="absolute inset-0 bg-neo-purple opacity-20 group-hover:opacity-0 transition-opacity z-10 mix-blend-multiply pointer-events-none"></div>
        <img 
          src={quest.image} 
          alt={quest.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        {/* Difficulty Tag Overlay */}
        <div className="absolute top-3 right-3 z-20">
             <span className="px-3 py-1 text-[10px] font-black border-2 border-neo-black bg-white text-neo-black uppercase shadow-[2px_2px_0px_0px_#000]">
                {quest.difficulty}
              </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col flex-grow p-5 overflow-hidden">
        
        {/* Hover Background Animation Layer (Only for content part) */}
        <div className="absolute inset-0 bg-neo-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] z-0"></div>

        {/* Header */}
        <div className="relative z-10 flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <img 
              src={quest.projectLogo} 
              alt={quest.project} 
              className="w-8 h-8 border-2 border-neo-black bg-white object-cover shrink-0" 
            />
            <span className="font-mono text-[10px] md:text-xs font-black uppercase tracking-widest text-gray-600 group-hover:text-neo-black transition-colors">
                {quest.project}
            </span>
          </div>
          
          {/* Arrow Icon Box */}
          <div className="w-8 h-8 flex items-center justify-center border-2 border-neo-black bg-white group-hover:bg-black group-hover:text-white transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Title */}
        <div className="relative z-10 mb-6 flex-grow">
           <h3 className="text-xl md:text-2xl font-black leading-[0.95] uppercase group-hover:translate-x-1 transition-transform duration-300 line-clamp-3">
             {quest.title}
           </h3>
        </div>

        {/* Rewards & Footer */}
        <div className="relative z-10 mt-auto space-y-4">
           {/* Rewards Tags */}
           <div className="flex flex-wrap gap-2">
              {quest.rewards.map((r, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs font-bold border-2 border-neo-black px-2.5 py-1 bg-white whitespace-nowrap shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-[1px] group-hover:translate-y-[1px] transition-all">
                   <Trophy className="w-3 h-3 flex-shrink-0" />
                   <span>{r.amount} {r.symbol || r.type}</span>
                </div>
              ))}
           </div>
           
           {/* Divider Line */}
           <div className="w-full h-1 bg-neo-black opacity-10 group-hover:opacity-100 transition-opacity"></div>

           {/* Meta Stats */}
           <div className="flex items-center justify-between text-xs font-mono font-bold text-gray-500 group-hover:text-neo-black transition-colors">
              
              {/* Avatar Stack for Participants */}
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {avatarSeeds.map((seed, i) => (
                    <img 
                      key={seed}
                      src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`}
                      alt="Hunter"
                      className="w-6 h-6 rounded-full border-2 border-neo-black bg-white z-0 hover:z-10 hover:scale-110 transition-transform"
                      style={{ zIndex: 3 - i }}
                    />
                  ))}
                </div>
                <span className="text-[10px] font-black bg-neo-black text-white px-1.5 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]">
                  +{quest.participants > 3 ? (quest.participants - 3).toLocaleString() : 0}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" /> 
                <span>{quest.timeLeft}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};