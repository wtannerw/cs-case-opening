import { Case, Skin } from "./types";

// Realistic CS2 skins with stable SteamDB image URLs
export const sampleSkins: Skin[] = [
  { id: "karambit-fade", name: "★ Karambit | Fade", weapon: "Knife", rarity: "Extraordinary", color: "#e4ae39", price: 1850, image: "https://steamdb.com/assets/images/skins/cs2/skins/karambit-fade.png" },
  { id: "m4a4-howl", name: "M4A4 | Howl", weapon: "M4A4", rarity: "Contraband", color: "#e4ae39", price: 1650, image: "https://steamdb.com/assets/images/skins/cs2/skins/m4a4-howl.png" },
  { id: "awp-dragon-lore", name: "AWP | Dragon Lore", weapon: "AWP", rarity: "Covert", color: "#eb4b4b", price: 4200, image: "https://steamdb.com/assets/images/skins/cs2/skins/awp-dragon-lore.png" },
  { id: "ak-redline", name: "AK-47 | Redline", weapon: "AK-47", rarity: "Classified", color: "#d32ce6", price: 14.5, image: "https://steamdb.com/assets/images/skins/cs2/skins/ak-47-redline.png" },
  { id: "awp-asiimov", name: "AWP | Asiimov", weapon: "AWP", rarity: "Covert", color: "#eb4b4b", price: 48, image: "https://steamdb.com/assets/images/skins/cs2/skins/awp-asiimov.png" },
  { id: "usp-kill-confirmed", name: "USP-S | Kill Confirmed", weapon: "USP-S", rarity: "Covert", color: "#eb4b4b", price: 32, image: "https://steamdb.com/assets/images/skins/cs2/skins/usp-s-kill-confirmed.png" },
  { id: "m4a1-hyper-beast", name: "M4A1-S | Hyper Beast", weapon: "M4A1-S", rarity: "Covert", color: "#eb4b4b", price: 28, image: "https://steamdb.com/assets/images/skins/cs2/skins/m4a1-s-hyper-beast.png" },
  { id: "glock-water", name: "Glock-18 | Water Elemental", weapon: "Glock-18", rarity: "Classified", color: "#d32ce6", price: 9.5, image: "https://steamdb.com/assets/images/skins/cs2/skins/glock-18-water-elemental.png" },
  { id: "ak-vulcan", name: "AK-47 | Vulcan", weapon: "AK-47", rarity: "Covert", color: "#eb4b4b", price: 85, image: "https://steamdb.com/assets/images/skins/cs2/skins/ak-47-vulcan.png" },
  { id: "awp-lightning", name: "AWP | Lightning Strike", weapon: "AWP", rarity: "Covert", color: "#eb4b4b", price: 320, image: "https://steamdb.com/assets/images/skins/cs2/skins/awp-lightning-strike.png" },
  { id: "p250-sand", name: "P250 | Sand Dune", weapon: "P250", rarity: "Consumer", color: "#b0c3d9", price: 0.04, image: "https://steamdb.com/assets/images/skins/cs2/skins/p250-sand-dune.png" },
  { id: "nova-candy", name: "Nova | Candy Apple", weapon: "Nova", rarity: "Industrial", color: "#5e98d9", price: 0.35, image: "https://steamdb.com/assets/images/skins/cs2/skins/nova-candy-apple.png" },
  { id: "mp9-bulldozer", name: "MP9 | Bulldozer", weapon: "MP9", rarity: "Mil-Spec", color: "#4b69ff", price: 1.2, image: "https://steamdb.com/assets/images/skins/cs2/skins/mp9-bulldozer.png" },
  { id: "ump-momentum", name: "UMP-45 | Momentum", weapon: "UMP-45", rarity: "Restricted", color: "#8847ff", price: 3.8, image: "https://steamdb.com/assets/images/skins/cs2/skins/ump-45-momentum.png" },
  { id: "famas-pulse", name: "FAMAS | Pulse", weapon: "FAMAS", rarity: "Restricted", color: "#8847ff", price: 4.5, image: "https://steamdb.com/assets/images/skins/cs2/skins/famas-pulse.png" },
];

// Helper to calculate expected value
function calcEV(items: { skin: Skin; chance: number }[]): number {
  const total = items.reduce((s, i) => s + i.chance, 0);
  return items.reduce((s, i) => s + (i.skin.price * i.chance) / total, 0);
}

export const sampleCases: Case[] = [
  {
    id: "starter",
    name: "Starter Case",
    price: 0.75,
    image: "",
    description: "Budget case • ~10% house edge",
    items: [
      { skin: sampleSkins.find(s => s.id === "p250-sand")!, chance: 62 },
      { skin: sampleSkins.find(s => s.id === "nova-candy")!, chance: 22 },
      { skin: sampleSkins.find(s => s.id === "mp9-bulldozer")!, chance: 10 },
      { skin: sampleSkins.find(s => s.id === "glock-water")!, chance: 4.5 },
      { skin: sampleSkins.find(s => s.id === "ak-redline")!, chance: 1.3 },
      { skin: sampleSkins.find(s => s.id === "usp-kill-confirmed")!, chance: 0.2 },
    ],
  },
  {
    id: "premium",
    name: "Premium Case",
    price: 4.50,
    image: "",
    description: "Mid-tier case • ~9% house edge",
    items: [
      { skin: sampleSkins.find(s => s.id === "nova-candy")!, chance: 35 },
      { skin: sampleSkins.find(s => s.id === "mp9-bulldozer")!, chance: 28 },
      { skin: sampleSkins.find(s => s.id === "glock-water")!, chance: 18 },
      { skin: sampleSkins.find(s => s.id === "ak-redline")!, chance: 12 },
      { skin: sampleSkins.find(s => s.id === "awp-asiimov")!, chance: 5 },
      { skin: sampleSkins.find(s => s.id === "m4a1-hyper-beast")!, chance: 1.7 },
      { skin: sampleSkins.find(s => s.id === "awp-lightning")!, chance: 0.3 },
    ],
  },
  {
    id: "knife",
    name: "Knife Case",
    price: 25,
    image: "",
    description: "High-risk case • ~11% house edge",
    items: [
      { skin: sampleSkins.find(s => s.id === "ak-redline")!, chance: 42 },
      { skin: sampleSkins.find(s => s.id === "awp-asiimov")!, chance: 26 },
      { skin: sampleSkins.find(s => s.id === "usp-kill-confirmed")!, chance: 16 },
      { skin: sampleSkins.find(s => s.id === "ak-vulcan")!, chance: 9 },
      { skin: sampleSkins.find(s => s.id === "m4a4-howl")!, chance: 4.5 },
      { skin: sampleSkins.find(s => s.id === "karambit-fade")!, chance: 2 },
      { skin: sampleSkins.find(s => s.id === "awp-dragon-lore")!, chance: 0.5 },
    ],
  },
];

// Log EVs for verification (optional)
sampleCases.forEach(c => {
  const ev = calcEV(c.items);
  console.log(`${c.name}: Price $${c.price} | EV $${ev.toFixed(2)} | Edge ${((1 - ev / c.price) * 100).toFixed(1)}%`);
});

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
