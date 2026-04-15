export type HeroType = 'water' | 'air' | 'earth' | 'light';

export interface Hero {
  id: HeroType;
  name: string;
  audience: string;
  concept: string;
  primaryColor: string;
  secondaryColor: string;
  tone: string;
  uiInfluence: string;
}

export interface Exhibit {
  id: string;
  title: string;
  description: string;
  floor: number;
  category: 'energy' | 'mobility' | 'nature' | 'tech';
  heroContent: Record<HeroType, string>;
  challenge: Record<HeroType, Challenge>;
}

export interface Challenge {
  type: 'game' | 'quiz' | 'action' | 'insight';
  title: string;
  description: string;
  points: number;
}

export interface SustainabilityMessage {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
}

export interface UserState {
  selectedHero: HeroType | null;
  name?: string;
  email?: string;
  progress: number;
  visitedExhibits: string[];
  completedChallenges: string[];
  currentFloor: number;
  isFinished: boolean;
  messages: SustainabilityMessage[];
  hasGivenFeedback: boolean;
  rewardClaimed: boolean;
  language: 'de' | 'fr' | 'it' | 'en';
}
