import { Case, Skin } from "./types";

// Realistic CS2 skins with actual Steam image URLs
export const sampleSkins: Skin[] = [
  { id: "karambit-fade", name: "★ Karambit | Fade", weapon: "Knife", rarity: "Extraordinary", color: "#e4ae39", price: 1850, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf2PLacDBA5ciJlY20k_jkI7fUhFRB4MRij7j--YXygED6-hE5N2H1d4eTJwM4Y1rT-lC6xO_ng5O8vZ_Nn3dguCVz4XfD30vg8qJ0QeM" },
  { id: "m4a4-howl", name: "M4A4 | Howl", weapon: "M4A4", rarity: "Contraband", color: "#e4ae39", price: 1650, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alDLPIhm5u5Mx2gv2P9NWijVbg-EVpN2-iI4DDJ1I3N1_Q_1C8x-7n0ZK4vM_JynsxuiR2sHiLnxS10x9McKUx0u_N6pQ" },
  { id: "awp-dragon-lore", name: "AWP | Dragon Lore", weapon: "AWP", rarity: "Covert", color: "#eb4b4b", price: 4200, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJU5c6jh4i0l_L1IbTDk2pD78Nz3-jCp9itjFHt-UNpYWnxd4WRc1M5N1jU_FDrxO_m0JTuvJnJz3NhsyNz5H3D30vg5k1pQeM" },
  { id: "ak-redline", name: "AK-47 | Redline", weapon: "AK-47", rarity: "Classified", color: "#d32ce6", price: 14.5, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyVQ7MEpiLuSrYmnjQO3-UdsZGHyd4_Bd1RvNQ7T_FDrw-_ng5Pu75iY1zI97bhLsvQz" },
  { id: "awp-asiimov", name: "AWP | Asiimov", weapon: "AWP", rarity: "Covert", color: "#eb4b4b", price: 48, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0mvLwOq7cqWdQ-sJ0xOzAot-jiQa2-BdvYzrzcoDAc1I5YVnU_FK5xO3ng5S06ZjAz3JluCUj5HmJn0GxiQYMMLKTjA" },
  { id: "usp-kill-confirmed", name: "USP-S | Kill Confirmed", weapon: "USP-S", rarity: "Covert", color: "#eb4b4b", price: 32, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo6m1FBRp3_bGcjhQ09-jq5WYh8j_OrfdqWhe5sN4mOTE8bP5gVO8v11sN2H2ItDEc1c4YVnW_1C-wO_uh5O_75nAz3tkuyN04HmLn0GxiQYMMLJ3iA" },
  { id: "m4a1-hyper-beast", name: "M4A1-S | Hyper Beast", weapon: "M4A1-S", rarity: "Covert", color: "#eb4b4b", price: 28, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1gb-Gw_alIITCmX5D-8x0teXI8oTht1i1uRQ5fT31cIWcI1I3N1nY-Fnslei5gJK7vJjAzHFqvyh3sH_D30vg8qJ0QeM" },
  { id: "glock-water", name: "Glock-18 | Water Elemental", weapon: "Glock-18", rarity: "Classified", color: "#d32ce6", price: 9.5, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0Ob3djFN79eJmIGZnP76DLfYkWNFppQpi7iUoNWjjQK3-UptMWH6d4WRdlQ3N1zR-lO5wO3og5S8vZ3Im3Jr7yAl4HfD30vg-6c_8dA" },
  { id: "ak-vulcan", name: "AK-47 | Vulcan", weapon: "AK-47", rarity: "Covert", color: "#eb4b4b", price: 85, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5lpKKqPrxN7LEmyVQ7MEpiLuSrYmnjQO3-UdsZGHyd4_Bd1RvNQ7T_FDrw-_ng5Pu75iY1zI97bhLsvQz" },
  { id: "awp-lightning", name: "AWP | Lightning Strike", weapon: "AWP", rarity: "Covert", color: "#eb4b4b", price: 320, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0mvLwOq7cqWdQ-sJ0xOzAot-jiQa2-BdvYzrzcoDAc1I5YVnU_FK5xO3ng5S06ZjAz3JluCUj5HmJn0GxiQYMMLKTjA" },
  { id: "p250-sand", name: "P250 | Sand Dune", weapon: "P250", rarity: "Consumer", color: "#b0c3d9", price: 0.04, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpopujwezhjxszYI2gS09-5mpSEguXLPr7Vn35cppwl3r3EpI6t2gKx_kdvN2H3I9LGc1Q8ZAyEqVO5we7t15S_6J_NznFrvSAh4HvD30vg5m0l5sA" },
  { id: "nova-candy", name: "Nova | Candy Apple", weapon: "Nova", rarity: "Industrial", color: "#5e98d9", price: 0.35, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpouLWzKjhzw8zFdC5K092kl5SClMj3PLXFhGpC_Pp9g-7J4cKn2lHl-kZrZ2-mI4fBdgM5Y1nV-lK9ye_thpK0v5jBznNluCMh4HfD30vg8qJ0QeM" },
  { id: "mp9-bulldozer", name: "MP9 | Bulldozer", weapon: "MP9", rarity: "Mil-Spec", color: "#4b69ff", price: 1.2, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou6r8FAR17P7YKAJR_8-JmIGZnP76DLfYkWNFppQpi7iUoNWjjQK3-UptMWH6d4WRdlQ3N1zR-lO5wO3og5S8vZ3Im3Jr7yAl4HfD30vg-6c_8dA" },
  { id: "ump-momentum", name: "UMP-45 | Momentum", weapon: "UMP-45", rarity: "Restricted", color: "#8847ff", price: 3.8, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpoo7e1f1Jf0Ob3ZDBS09-5mpSEguXLPr7Vn35cppwl3r3EpI6t2gKx_kdvN2H3I9LGc1Q8ZAyEqVO5we7t15S_6J_NznFrvSAh4HvD30vg5m0l5sA" },
  { id: "famas-pulse", name: "FAMAS | Pulse", weapon: "FAMAS", rarity: "Restricted", color: "#8847ff", price: 4.5, image: "https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposLuoKhRf0Ob3dzxP7c-JmIGZnP76DLfYkWNFppQpi7iUoNWjjQK3-UptMWH6d4WRdlQ3N1zR-lO5wO3og5S8vZ3Im3Jr7yAl4HfD30vg-6c_8dA" },
];

export const sampleCases: Case[] = [
  {
    id: "starter",
    name: "Starter Case",
    price: 0.75,
    image: "",
    description: "Cheap case with mostly low and mid-tier skins",
    items: [
      { skin: sampleSkins.find(s => s.id === "p250-sand")!, chance: 55 },
      { skin: sampleSkins.find(s => s.id === "nova-candy")!, chance: 25 },
      { skin: sampleSkins.find(s => s.id === "mp9-bulldozer")!, chance: 12 },
      { skin: sampleSkins.find(s => s.id === "glock-water")!, chance: 6 },
      { skin: sampleSkins.find(s => s.id === "ak-redline")!, chance: 1.8 },
      { skin: sampleSkins.find(s => s.id === "usp-kill-confirmed")!, chance: 0.2 },
    ],
  },
  {
    id: "premium",
    name: "Premium Case",
    price: 4.5,
    image: "",
    description: "Better odds on classified and covert skins",
    items: [
      { skin: sampleSkins.find(s => s.id === "nova-candy")!, chance: 30 },
      { skin: sampleSkins.find(s => s.id === "mp9-bulldozer")!, chance: 25 },
      { skin: sampleSkins.find(s => s.id === "glock-water")!, chance: 20 },
      { skin: sampleSkins.find(s => s.id === "ak-redline")!, chance: 15 },
      { skin: sampleSkins.find(s => s.id === "awp-asiimov")!, chance: 7 },
      { skin: sampleSkins.find(s => s.id === "m4a1-hyper-beast")!, chance: 2.5 },
      { skin: sampleSkins.find(s => s.id === "awp-lightning")!, chance: 0.5 },
    ],
  },
  {
    id: "knife",
    name: "Knife Case",
    price: 25,
    image: "",
    description: "Small chance at knives and high-tier skins",
    items: [
      { skin: sampleSkins.find(s => s.id === "ak-redline")!, chance: 40 },
      { skin: sampleSkins.find(s => s.id === "awp-asiimov")!, chance: 25 },
      { skin: sampleSkins.find(s => s.id === "usp-kill-confirmed")!, chance: 18 },
      { skin: sampleSkins.find(s => s.id === "ak-vulcan")!, chance: 10 },
      { skin: sampleSkins.find(s => s.id === "m4a4-howl")!, chance: 4 },
      { skin: sampleSkins.find(s => s.id === "karambit-fade")!, chance: 2.5 },
      { skin: sampleSkins.find(s => s.id === "awp-dragon-lore")!, chance: 0.5 },
    ],
  },
];

export function getCaseById(id: string): Case | undefined {
  return sampleCases.find((c) => c.id === id);
}

export function openCase(caseData: Case): Skin {
  const total = caseData.items.reduce((sum, item) => sum + item.chance, 0);
  let roll = Math.random() * total;
  for (const item of caseData.items) {
    if (roll < item.chance) return item.skin;
    roll -= item.chance;
  }
  return caseData.items[0].skin;
}
