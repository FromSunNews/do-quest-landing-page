
import React from 'react';
import { Quest } from '../../types';
import { NeoCard, NeoCardContent, NeoCardImage, NeoCardFooter } from '../ui/card';
import { Badge } from '../ui/badge';
import { Clock, Trophy, ArrowUpRight } from 'lucide-react';

interface BountyCardProps {
  quest: Quest;
}

export const BountyCard: React.FC<BountyCardProps> = ({ quest }) => {
  // Generate stable avatar seeds
  const avatarSeeds = [`hunter-${quest.id}-1`, `hunter-${quest.id}-2`, `hunter-${quest.id}-3`];

  return (
    <NeoCard className="h-full cursor-pointer flex-col">
      
      {/* Image Section */}
      <div className="relative h-48 shrink-0">
        <NeoCardImage src={quest.image} alt={quest.title} className="h-full border-b-0" />
        
        {/* Difficulty Badge Overlay */}
        <div className="absolute top-3 right-3 z-20">
           <span className="px-3 py-1 text-[10px] font-black border-2 border-neo-black bg-white text-neo-black uppercase shadow-[2px_2px_0px_0px_#000]">
              {quest.difficulty}
            </span>
        </div>
      </div>
      
      {/* Border between image and content */}
      <div className="h-1 w-full bg-neo-black"></div>

      {/* Content */}
      <div className="relative flex flex-col flex-grow overflow-hidden">
        {/* Hover Background Animation */}
        <div className="absolute inset-0 bg-neo-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] z-0"></div>

        <NeoCardContent className="pt-5 pb-0 flex flex-col h-full">
            {/* Header: Project Info */}
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                    {/* Increased Logo Size */}
                    <img 
                    src={quest.projectLogo} 
                    alt={quest.project} 
                    className="w-10 h-10 md:w-12 md:h-12 border-2 border-neo-black bg-white object-cover shrink-0" 
                    />
                    <span className="font-mono text-xs md:text-sm font-black uppercase tracking-widest text-gray-600 group-hover:text-neo-black transition-colors">
                        {quest.project}
                    </span>
                </div>
                <div className="w-8 h-8 flex items-center justify-center border-2 border-neo-black bg-white group-hover:bg-black group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                </div>
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-black leading-[0.95] uppercase group-hover:translate-x-1 transition-transform duration-300 line-clamp-3 mb-6">
                {quest.title}
            </h3>
        </NeoCardContent>

        <NeoCardFooter className="relative z-10 mt-auto flex-col items-stretch gap-4 pt-0 pb-5">
           {/* Rewards */}
           <div className="flex flex-wrap gap-2">
              {quest.rewards.map((r, i) => (
                <Badge key={i} variant="default">
                   <Trophy className="w-3 h-3 flex-shrink-0" />
                   <span>{r.amount} {r.symbol || r.type}</span>
                </Badge>
              ))}
           </div>
           
           {/* Divider */}
           <div className="w-full h-1 bg-neo-black opacity-10 group-hover:opacity-100 transition-opacity"></div>

           {/* Stats Footer */}
           <div className="flex items-center justify-between text-xs font-mono font-bold text-gray-500 group-hover:text-neo-black transition-colors">
              <div className="flex items-center gap-2">
                {/* Increased Avatar Size and spacing */}
                <div className="flex -space-x-3">
                  {avatarSeeds.map((seed, i) => (
                    <img 
                      key={seed}
                      src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`}
                      alt="Hunter"
                      className="w-8 h-8 rounded-full border-2 border-neo-black bg-white z-0 hover:z-10 hover:scale-110 transition-transform"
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
        </NeoCardFooter>
      </div>
    </NeoCard>
  );
};
