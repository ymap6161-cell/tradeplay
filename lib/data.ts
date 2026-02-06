export type Game = {
  id: string;
  name: string;
  slug: string;
  icon: string;
};

export type Offer = {
  id: string;
  gameSlug: string;
  title: string;
  price: number;
  seller: string;
};

export const games: Game[] = [
  { id: "1", name: "Counter Strike 2", slug: "cs2", icon: "🎯" },
  { id: "2", name: "Dota 2", slug: "dota2", icon: "🛡️" },
  { id: "3", name: "PUBG", slug: "pubg", icon: "🔫" },
  { id: "4", name: "Fortnite", slug: "fortnite", icon: "🏗️" },
];

export const offers: Offer[] = [
  {
    id: "o1",
    gameSlug: "cs2",
    title: "1000 CS2 Points",
    price: 10,
    seller: "ProSeller",
  },
  {
    id: "o2",
    gameSlug: "dota2",
    title: "Rank Boost",
    price: 25,
    seller: "BoostTeam",
  },
];
