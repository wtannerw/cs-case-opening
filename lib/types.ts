// Core types for the CS case opening site

export interface Skin {
  id: string;
  name: string;
  weapon: string;
  rarity: "Consumer" | "Industrial" | "Mil-Spec" | "Restricted" | "Classified" | "Covert" | "Extraordinary" | "Contraband";
  color: string; // hex or tailwind color class
  price: number; // in USD
  image: string; // URL to skin image
  float?: number;
}

export interface CaseItem {
  skin: Skin;
  chance: number; // percentage (0-100)
}

export interface Case {
  id: string;
  name: string;
  price: number;
  image: string;
  items: CaseItem[];
  description?: string;
}

export interface User {
  steamId: string;
  username: string;
  avatar: string;
  balance: number; // site balance in USD
  inventory: Skin[];
}

export interface Battle {
  id: string;
  cases: Case[];
  players: { steamId: string; username: string; totalValue: number }[];
  status: "waiting" | "opening" | "finished";
  winner?: string;
}

export interface Coinflip {
  id: string;
  creator: string;
  joiner?: string;
  amount: number; // skin value or fixed
  status: "open" | "flipping" | "finished";
  winner?: string;
}

export interface JackpotRound {
  id: string;
  players: { steamId: string; amount: number }[];
  totalPot: number;
  status: "open" | "spinning" | "finished";
  winner?: string;
}
