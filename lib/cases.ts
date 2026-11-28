import { Case, Skin } from "./types";

// Sample skins (replace with real Steam market data later)
export const sampleSkins: Skin[] = [
  {
    id: "ak-redline",
    name: "AK-47 | Redline",
    weapon: "AK-47",
    rarity: "Classified",
    color: "#eb4b4b",
    price: 12.5,
    image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyVQ7MEpiLuSrYmnjQO3-UdsZGHyd4_Bd1RvNQ7T_FDrw-_ng5Pu75iY1zI97bhLsvQz",
  },
  {
    id: "awp-asiimov",
    name: "AWP | Asiimov",
    weapon: "AWP",
    rarity: "Covert",
    color: "#eb4b4b",
    price: 45.0,
    image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0mvLwOq7cqWdQ-sJ0xOzAot-jiQa2-BdvYzrzcoDAc1I5YVnU_FK5xO3ng5S06ZjAz3JluCUj5HmJn0GxiQYMMLKTjA",
  },
  {
    id: "m4-howl",
    name: "M4A4 | Howl",
    weapon: "M4A4",
    rarity: "Contraband",
    color: "#e4ae39",
    price: 1800.0,
    image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alDLPIhm5u5Mx2gv2P9NWijVbg-EVpN2-iI4DDJ1I3N1_Q_1C8x-7n0ZK4vM_JynsxuiR2sHiLnxS10x9McKUx0u_N6pQ",
  },
  {
    id: "glock-water",
    name: "Glock-18 | Water Elemental",
    weapon: "Glock-18",
    rarity: "Classified",
    color: "#d32ce6",
    price: 8.75,
    image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0Ob3djFN79eJmIGZnP76DLfYkWNFppQpi7iUoNWjjQK3-UptMWH6d4WRdlQ3N1zR-lO5wO3og5S8vZ3Im3Jr7yAl4HfD30vg-6c_8dA",
  },
  {
    id: "usp-kill",
    name: "USP-S | Kill Confirmed",
    weapon: "USP-S",
    rarity: "Covert",
    color: "#eb4b4b",
    price: 28.0,
    image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8j_OrfdqWhe5sN4mOTE8bP5gVO8v11sN2H2ItDEc1c4YVnW_1C-wO_uh5O_75nAz3tkuyN04HmLn0GxiQYMMLJ3iA",
  },
  {
    id: "p250-sand",
    name: "P250 | Sand Dune",
    weapon: "P250",
    rarity: "Consumer",
    color: "#b0c3d9",
    price: 0.05,
    image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpopujwezhjxszYI2gS09-5mpSEguXLPr7Vn35cppwl3r3EpI6t2gKx_kdvN2H3I9LGc1Q8ZAyEqVO5we7t15S_6J_NznFrvSAh4HvD30vg5m0l5sA",
  },
];

// Sample cases
export const sampleCases: Case[] = [
  {
    id: "starter",
    name: "Starter Case",
    price: 0.5,
    image: "/cases/starter.png",
    description: "Budget case with mostly low-tier skins",
    items: [
      { skin: sampleSkins[5], chance: 60 },
      { skin: sampleSkins[3], chance: 25 },
      { skin: sampleSkins[0], chance: 12 },
      { skin: sampleSkins[4], chance: 2.5 },
      { skin: sampleSkins[1], chance: 0.5 },
    ],
  },
  {
    id: "premium",
    name: "Premium Case",
    price: 5.0,
    image: "/cases/premium.png",
    description: "Higher chance at classified and covert skins",
    items: [
      { skin: sampleSkins[5], chance: 30 },
      { skin: sampleSkins[3], chance: 30 },
      { skin: sampleSkins[0], chance: 25 },
      { skin: sampleSkins[4], chance: 12 },
      { skin: sampleSkins[1], chance: 2.5 },
      { skin: sampleSkins[2], chance: 0.5 },
    ],
  },
];

export function getCaseById(id: string): Case | undefined {
  return sampleCases.find((c) => c.id === id);
}

// Simple weighted random for case opening (provably fair later)
export function openCase(caseData: Case): Skin {
  const total = caseData.items.reduce((sum, item) => sum + item.chance, 0);
  let roll = Math.random() * total;
  for (const item of caseData.items) {
    if (roll < item.chance) return item.skin;
    roll -= item.chance;
  }
  return caseData.items[0].skin; // fallback
}
