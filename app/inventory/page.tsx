"use client";

import { useEffect, useState } from "react";
import { sampleSkins } from "@/lib/cases";
import type { Skin } from "@/lib/types";

type Item = Skin & { uid: string };

const SEED: Item[] = ["ak-redline", "glock-water", "usp-kill-confirmed"].map((id, i) => {
  const skin = sampleSkins.find((s) => s.id === id)!;
  return { ...skin, uid: `seed-${id}-${i}` };
});

function loadInventory(): Item[] {
  const raw = localStorage.getItem("cs-inventory");
  if (!raw) {
    localStorage.setItem("cs-inventory", JSON.stringify(SEED));
    return SEED;
  }
  const parsed = JSON.parse(raw) as Item[];
  return parsed.map((item, i) => ({ ...item, uid: item.uid || `${item.id}-${i}` }));
}

export default function InventoryPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [balance, setBalance] = useState(0);
  const [note, setNote] = useState("");

  useEffect(() => {
    setItems(loadInventory());
    setBalance(parseFloat(localStorage.getItem("cs-balance") || "0") || 0);
  }, []);

  const worth = items.reduce((sum, item) => sum + item.price, 0);

  const sell = (item: Item) => {
    const next = items.filter((i) => i.uid !== item.uid);
    const newBal = Math.round((balance + item.price) * 100) / 100;
    setItems(next);
    setBalance(newBal);
    localStorage.setItem("cs-inventory", JSON.stringify(next));
    localStorage.setItem("cs-balance", String(newBal));
    setNote(`Sold ${item.name} for $${item.price.toFixed(2)}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-black">INVENTORY</h1>
          <p className="text-white/50 mt-1">Sell a skin for site credits, or stake it in the jackpot.</p>
        </div>
        <div className="flex gap-8 text-right">
          <div>
            <div className="text-xs text-white/40">SKIN VALUE</div>
            <div className="text-2xl font-black text-[#00ff9d]">${worth.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-white/40">CREDITS</div>
            <div className="text-2xl font-black">${balance.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {note && <p className="mb-4 text-sm text-[#00ff9d]">{note}</p>}

      {items.length === 0 ? (
        <div className="text-center text-white/40 py-20">No skins yet. Open a case.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <article key={item.uid} className="bg-[#141820] border border-white/10 rounded-xl p-3">
              <div className="h-1 rounded-full mb-2" style={{ background: item.color }} />
              <img src={item.image} alt="" className="w-full h-28 object-contain" />
              <div className="text-xs font-medium truncate mt-2" style={{ color: item.color }}>{item.name}</div>
              <div className="text-[11px] text-white/40">{item.rarity}</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[#00ff9d] font-bold">${item.price.toFixed(2)}</span>
                <button
                  onClick={() => sell(item)}
                  className="px-3 py-1.5 bg-yellow-500 text-black text-xs font-bold rounded hover:bg-yellow-400"
                >
                  SELL
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
