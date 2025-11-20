import React, { useState } from 'react';
import { Menu, X, Wallet } from 'lucide-react';
import { NeoButton } from './NeoButton';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-neo-bg border-b-2 border-neo-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-neo-black text-white flex items-center justify-center font-bold text-xl border-2 border-transparent hover:bg-neo-pink hover:border-neo-black transition-colors">
              D
            </div>
            <span className="font-sans font-black text-2xl tracking-tighter uppercase">DoQuest</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="font-mono font-bold hover:text-neo-pink hover:underline decoration-2 underline-offset-4">QUESTS</a>
            <a href="#" className="font-mono font-bold hover:text-neo-pink hover:underline decoration-2 underline-offset-4">LEADERBOARD</a>
            <a href="#" className="font-mono font-bold hover:text-neo-pink hover:underline decoration-2 underline-offset-4">FOR BUSINESS</a>
            <NeoButton variant="primary" size="sm">
              <Wallet className="w-4 h-4 mr-2" />
              CONNECT
            </NeoButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 border-2 border-neo-black hover:bg-gray-200 active:bg-neo-black active:text-white transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t-2 border-neo-black bg-white p-4 flex flex-col gap-4 shadow-xl">
          <a href="#" className="block font-mono font-bold text-lg py-2 border-b border-gray-200">QUESTS</a>
          <a href="#" className="block font-mono font-bold text-lg py-2 border-b border-gray-200">LEADERBOARD</a>
          <a href="#" className="block font-mono font-bold text-lg py-2 border-b border-gray-200">FOR BUSINESS</a>
          <NeoButton variant="primary" className="w-full justify-center">
            CONNECT WALLET
          </NeoButton>
        </div>
      )}
    </nav>
  );
};