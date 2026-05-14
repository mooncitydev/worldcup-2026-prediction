export type Confederation = 'AFC' | 'CAF' | 'CONCACAF' | 'CONMEBOL' | 'OFC' | 'UEFA';

export interface Team {
  id: string;
  name: string;
  flag: string;
  confederation: Confederation;
  odds: number;        // decimal odds (e.g. 6.5 = 5.5/1)
  impliedProb: number; // percentage
  isHost?: boolean;
  isFavorite?: boolean;
  group?: string;
}

export interface Prediction {
  marketId: string;
  teamId: string;
  amount: number;
  placedAt: string;
}

export interface Market {
  id: string;
  title: string;
  description: string;
  closesAt: string;
  volume: number;
}
