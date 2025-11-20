import { Quest, QuestDifficulty, Stat } from './types';

export const QUESTS: Quest[] = [
  {
    id: '1',
    title: 'Swap & Provide Liquidity',
    project: 'UniSwap X',
    projectLogo: 'https://picsum.photos/64/64?random=1',
    description: 'Swap at least $50 worth of ETH/USDC and add to the V3 pool to earn exclusive badges.',
    difficulty: QuestDifficulty.MEDIUM,
    rewards: [
      { type: 'TOKEN', amount: '50', symbol: 'USDC' },
      { type: 'XP', amount: '500' }
    ],
    participants: 1234,
    timeLeft: '2 Days',
    tags: ['DeFi', 'Swap'],
    bgPattern: 'radial-gradient(circle, #ffeb3b 10%, transparent 11%)',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Alpha Hunter Onboarding',
    project: 'DoQuest',
    projectLogo: 'https://picsum.photos/64/64?random=2',
    description: 'Follow our socials, join Discord, and verify your wallet to start your journey.',
    difficulty: QuestDifficulty.EASY,
    rewards: [
      { type: 'NFT', symbol: 'Genesis Pass' },
      { type: 'XP', amount: '100' }
    ],
    participants: 8500,
    timeLeft: 'Forever',
    tags: ['Social', 'Onboarding'],
    bgPattern: 'repeating-linear-gradient(45deg, #4ade80 0, #4ade80 2px, transparent 0, transparent 50%)',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Mint "The Glitch" Collection',
    project: 'PixelArt DAO',
    projectLogo: 'https://picsum.photos/64/64?random=3',
    description: 'Mint one NFT from the new collection and hold it for 24 hours.',
    difficulty: QuestDifficulty.HARD,
    rewards: [
      { type: 'WL', symbol: 'Phase 2' },
      { type: 'TOKEN', amount: '1000', symbol: '$PIXEL' }
    ],
    participants: 420,
    timeLeft: '12 Hours',
    tags: ['NFT', 'Mint'],
    bgPattern: 'conic-gradient(at 0% 30%, #60a5fa 10%, transparent 30%, transparent 70%)',
    image: 'https://images.unsplash.com/photo-1614728853911-880554a27973?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Leverage Trade Challenge',
    project: 'GMX Clone',
    projectLogo: 'https://picsum.photos/64/64?random=4',
    description: 'Open a long/short position with >5x leverage on Arbitrum.',
    difficulty: QuestDifficulty.DEGEN,
    rewards: [
      { type: 'TOKEN', amount: '200', symbol: 'ARB' },
      { type: 'XP', amount: '2000' }
    ],
    participants: 89,
    timeLeft: '5 Days',
    tags: ['DeFi', 'Trading'],
    bgPattern: 'linear-gradient(to right, #ff6b6b 2px, transparent 2px), linear-gradient(to bottom, #ff6b6b 2px, transparent 2px)',
    image: 'https://images.unsplash.com/photo-1642790551116-18e150f248e3?q=80&w=800&auto=format&fit=crop'
  }
];

export const STATS: Stat[] = [
  { label: 'Total Hunters', value: '1.2M+', trend: '+12%' },
  { label: 'Quests Completed', value: '54M', trend: '+8%' },
  { label: 'Rewards Distributed', value: '$15M+', trend: '+25%' },
];

export const PARTNERS = [
  'Polygon', 'Arbitrum', 'Optimism', 'Base', 'Solana', 'Avalanche'
];

export const TESTIMONIALS = [
  {
    name: "Jonathan",
    role: "Growth Lead",
    company: "ZetaChain",
    quote: "The engagement metrics are actually broken. I've never seen a user base this hungry for yields.",
    style: "metallic"
  },
  {
    name: "Blue Clarity",
    role: "Community Mgr",
    company: "Trader Joe",
    quote: "DoQuest turned our liquidity mining program into a competitive sport. Absolute chaos in the best way.",
    style: "dark"
  },
  {
    name: "0xViper",
    role: "Founder",
    company: "Venom Protocol",
    quote: "We shipped the quest on Friday. By Sunday, our TVL had tripled. The bot protection is legit.",
    style: "metallic"
  },
  {
    name: "Sarah_Eth",
    role: "DevRel",
    company: "Scroll",
    quote: "Finally, a platform that doesn't feel like a spreadsheet. The aesthetic matches the crypto ethos perfectly.",
    style: "dark"
  },
  {
    name: "Anon42",
    role: "Core Contributor",
    company: "Berachain",
    quote: "Ooga Booga. The sticky factor on these quests is insane. Real users, real volume.",
    style: "metallic"
  },
  {
    name: "CryptoWitch",
    role: "Marketing",
    company: "MagicEden",
    quote: "The conversion rates from 'Quest Completed' to 'Active User' are unlike anything else in Web3.",
    style: "outline"
  }
];

export const ECOSYSTEM_LOGOS = [
  "BNB Chain", "ZetaChain", "Polygon", "Arbitrum", "Optimism", "Base", 
  "Solana", "Avalanche", "Near", "Aptos", "Sui", "Scroll", "Linea", 
  "Mantle", "Blast", "ZkSync", "Starknet", "Celestia", "Cosmos", "Polkadot"
];