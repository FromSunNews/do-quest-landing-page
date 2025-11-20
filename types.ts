export enum QuestDifficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD',
  DEGEN = 'DEGEN'
}

export interface Reward {
  type: 'TOKEN' | 'NFT' | 'WL' | 'XP';
  amount?: string;
  symbol?: string;
  icon?: string;
}

export interface Quest {
  id: string;
  title: string;
  project: string;
  projectLogo: string;
  description: string;
  difficulty: QuestDifficulty;
  rewards: Reward[];
  participants: number;
  timeLeft: string;
  tags: string[];
  bgPattern?: string;
  image: string;
}

export interface Stat {
  label: string;
  value: string;
  trend?: string;
}