"use client";

import { useState, useEffect } from "react";
import { Skin } from "@/lib/types";

export default function InventoryPage() {
  const [inventory, setInventory] = useState<Skin[]>([]);

  useEffect(() => {
    // Load from localStorage for now (replace with real backend later)
    const saved = localStorage.getItem("cs-inventory");
    if (saved) setInventory(JSON.parse(saved));
  }, []);

  const clearInventory = () => {
    setInventory([]);
    localStorage.removeItem("cs-inventory");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Inventory</h1>
          <p className="text-gray-400">Your skins. Withdraw to Steam or use them in battles.</p>
        </div>
        {inventory.length > 0 && (
          <button onClick={clearInventory} className="text-sm text-gray-500 hover:text-red-400">
            Clear (demo)
          </button>
        )}
      </div>

      {inventory.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-xl p-12 text-center text-gray-400">
          No skins yet. Open some cases!
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {inventory.map((skin, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
              <div className="aspect-square bg-black/40 rounded-lg mb-2 flex items-center justify-center text-3xl">
                🔫
              </div>
              <div className="text-sm font-medium truncate" style={{ color: skin.color }}>
                {skin.name}
              </div>
              <div className="text-cs-accent text-xs">${skin.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
