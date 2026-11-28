"use client";

import { useState } from "react";
import { Case, Skin } from "@/lib/types";
import { openCase } from "@/lib/cases";

export default function CaseOpener({ caseData }: { caseData: Case }) {
  const [result, setResult] = useState<Skin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [spinItems, setSpinItems] = useState<Skin[]>([]);

  const handleOpen = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    // Generate a strip of items for roulette animation
    const strip: Skin[] = [];
    for (let i = 0; i < 40; i++) {
      const randomItem = caseData.items[Math.floor(Math.random() * caseData.items.length)].skin;
      strip.push(randomItem);
    }
    const winner = openCase(caseData);
    strip[35] = winner; // land near the end
    setSpinItems(strip);

    setTimeout(() => {
      setResult(winner);
      setSpinning(false);
      // Save to inventory (localStorage demo)
      const saved = JSON.parse(localStorage.getItem("cs-inventory") || "[]");
      saved.unshift(winner);
      localStorage.setItem("cs-inventory", JSON.stringify(saved.slice(0, 50)));
    }, 3500);
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center">
      <div className="relative h-32 overflow-hidden bg-black/60 rounded-lg mb-6 border border-white/10">
        {spinning ? (
          <div className="flex absolute left-1/2 -translate-x-1/2 animate-roulette">
            {spinItems.map((skin, i) => (
              <div key={i} className="w-32 h-32 flex-shrink-0 flex flex-col items-center justify-center px-2">
                <div className="text-xs font-medium truncate w-full text-center" style={{ color: skin.color }}>
                  {skin.name.split("|")[1]?.trim() || skin.name}
                </div>
                <div className="text-cs-accent text-sm">${skin.price}</div>
              </div>
            ))}
          </div>
        ) : result ? (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="text-4xl mb-1">🎉</div>
            <div className="text-xl font-bold" style={{ color: result.color }}>{result.name}</div>
            <div className="text-cs-accent text-lg">${result.price.toFixed(2)}</div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-6xl">📦</div>
        )}
        {/* Center indicator */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-cs-accent -translate-x-1/2 z-10" />
      </div>

      <button
        onClick={handleOpen}
        disabled={spinning}
        className="px-8 py-4 bg-cs-accent text-cs-darker font-bold rounded-lg hover:bg-white transition disabled:opacity-50 text-lg"
      >
        {spinning ? "Opening..." : `Open Case ($${caseData.price.toFixed(2)})`}
      </button>
    </div>
  );
}
